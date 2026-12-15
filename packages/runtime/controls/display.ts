// The display side of controls-v1: a session opened and kept, the seats the rules publish, every seat's input read a
// frame at a time, and what controllers show (layouts, pictures, theme) sent once and sent again to a new session.
import { Emitter } from '../spaces/emitter.ts';
import { utf8Length } from '../spaces/checks.ts';
import type { StorageLike } from '../spaces/env.ts';
import type { Closed, Json, Space } from '../spaces/types.ts';
import { focus, keyboard, type Frames } from './adapters.ts';
import { padState, standardPad, type SeatGamepad } from './gamepad.ts';
import { Inputs } from './input.ts';
import {
  ASSET_KEY,
  CHANNEL,
  cleanState,
  LIMITS,
  linkForSeat,
  pictureUrl,
  readState,
  whole,
  type InputState,
  type Layout,
  type Pairing,
  type Seat,
  type Waiting,
} from './protocol.ts';
import { enter, keep, RENEW_MS, type Session, type SpacesLike } from './session.ts';

import type { DevicePad, Display, DisplayEnv, DisplayEvents, OpenOptions } from './display-types.ts';

/** Wait before opening a new session after one ended, doubling while opening fails, up to a minute. */
const REOPEN_MS = 3000;
const REOPEN_MAX_MS = 60_000;
/** The default seats: the host's default of 8 participants a space, less the display. */
const SEATS = 7;
const GRACE_SECONDS = 60;
const DISPLAY = 'Display'; // a display's name when its app gives none
/** A local gamepad's id when the display reads it itself: pad-<its index in navigator.getGamepads()>. */
const PAD = /^pad-(\d{1,2})$/;

function storage(kind: 'sessionStorage' | 'localStorage'): StorageLike | null {
  try {
    return globalThis[kind] ?? null;
  } catch {
    return null;
  }
}

function pageEnv(): DisplayEnv {
  return {
    session: storage('sessionStorage'),
    local: storage('localStorage'),
    now: () => Date.now(),
    clock: () => performance.now(),
    gamepads: () => (typeof navigator !== 'undefined' && navigator.getGamepads ? navigator.getGamepads() : []),
  };
}

export async function openDisplay(spaces: SpacesLike, o: OpenOptions, env: DisplayEnv = pageEnv()): Promise<Display> {
  if (!o || typeof o.listener !== 'string' || !o.listener)
    throw new TypeError('Controls: open() needs the listener controllers come by.');
  const seats = o.seats ?? SEATS;
  if (whole(seats, 1, LIMITS.seats) === null) throw new RangeError('Controls: seats is 1 to ' + LIMITS.seats + '.');
  const assign = o.assign ?? 'auto';
  if (assign !== 'auto' && assign !== 'display') throw new RangeError("Controls: assign is 'auto' or 'display'.");
  const display = new ControlsDisplay(spaces, env, {
    listener: o.listener,
    seats,
    assign,
    name: (o.name ?? DISPLAY).slice(0, 24) || DISPLAY,
    graceSeconds: o.graceSeconds ?? GRACE_SECONDS,
  });
  await display.start();
  return display;
}

class ControlsDisplay implements Display {
  pairing: Pairing | null = null;
  seats: readonly Seat[] = [];
  waiting: readonly Waiting[] = [];

  readonly #spaces: SpacesLike;
  readonly #env: DisplayEnv;
  readonly #o: Parameters<typeof enter>[1];
  readonly #events = new Emitter<DisplayEvents>();
  readonly #inputs = new Inputs();
  readonly #frames = new Set<(now: number) => void>();
  #space: Space | null = null;
  #session: Session | null = null;
  #closed = false;
  #retry: ReturnType<typeof setTimeout> | null = null;
  #wait = REOPEN_MS;
  #renewing = false;
  /** What controllers show, as last sent: sent again to a new session. */
  #layout: string | null = null;
  readonly #seatLayouts = new Map<number, string>();
  readonly #assets = new Map<string, string>();
  #theme: string | null = null;
  /** Gamepads on this device that hold seats, by id, and the state each sent last. */
  readonly #locals = new Map<string, { name: string; sent: string }>();

  constructor(spaces: SpacesLike, env: DisplayEnv, o: Parameters<typeof enter>[1]) {
    this.#spaces = spaces;
    this.#env = env;
    this.#o = o;
  }

  async start(): Promise<void> {
    const { space, session } = await enter(this.#spaces, this.#o, this.#env);
    this.#attach(space, session);
  }

  #attach(space: Space, session: Session): void {
    if (this.#closed) {
      void space.leave().catch(() => undefined);
      return;
    }
    this.#space = space;
    this.#session = session;
    this.#wait = REOPEN_MS;
    space.on('state', (state) => this.#space === space && this.#read(state));
    space.on('message', (from, channel, data) => {
      if (this.#space === space && from === 'rules' && channel === CHANNEL) this.#receive(data);
    });
    space.on('closed', (closed) => {
      if (this.#space === space) this.#lost(closed);
    });
    space.on('status', (status) => {
      if (this.#space === space && status === 'connected') this.#relearn();
    });
    space.act({ t: 'role', role: 'display' });
    // What controllers show goes to every session the display has.
    if (this.#layout !== null) space.act({ t: 'layout', layout: JSON.parse(this.#layout) as Json });
    for (const [key, url] of this.#assets) space.act({ t: 'asset', key, url });
    if (this.#theme !== null) space.act({ t: 'theme', ...(JSON.parse(this.#theme) as Record<string, Json>) });
    for (const [id, l] of this.#locals) {
      l.sent = '';
      space.act({ t: 'local', id, name: l.name, on: true });
    }
    this.#seatLayouts.clear();
    keep(this.#env, this.#o.listener, session);
    this.#read(space.state);
    this.pairing = Object.freeze({ link: session.link, code: session.code });
    this.#events.emit('pairing', this.pairing);
  }

  /** The session is gone: no pairing, no seats, and a new session a moment later. */
  #lost(closed: Closed): void {
    this.#space = null;
    this.#session = null;
    keep(this.#env, this.#o.listener, null);
    this.#read(null);
    this.pairing = null;
    this.#events.emit('pairing', null);
    this.#events.emit('closed', closed);
    if (!this.#closed) this.#reopen();
  }

  #reopen(): void {
    if (this.#retry) return;
    this.#retry = setTimeout(() => {
      this.#retry = null;
      if (this.#closed || this.#space) return;
      enter(this.#spaces, this.#o, this.#env).then(
        ({ space, session }) => this.#attach(space, session),
        () => {
          this.#wait = Math.min(REOPEN_MAX_MS, this.#wait * 2);
          if (!this.#closed) this.#reopen();
        },
      );
    }, this.#wait);
  }

  #read(state: Json | null): void {
    const { seats, waiting } = readState(state ?? null);
    // A seat that is gone, or whose holder is away, holds nothing: the state always comes, so a release the kernel's
    // per-call bound on messages from rules dropped can't leave a control held.
    for (const seat of this.#inputs.seats())
      if (!seats.some((s) => s.seat === seat && s.connected)) this.#inputs.drop(seat);
    if (JSON.stringify([seats, waiting]) === JSON.stringify([this.seats, this.waiting])) return;
    this.seats = Object.freeze(seats);
    this.waiting = Object.freeze(waiting);
    this.#events.emit('seats', this.seats, this.waiting);
  }

  /**
   * The link came back: a release the rules sent while it was down never came, so what the controllers' seats held is
   * forgotten, and the rules send what each holds now, as to every display that comes back. This device's own gamepads
   * it reads itself.
   */
  #relearn(): void {
    for (const seat of this.#inputs.seats()) {
      if (!this.#own(this.seats.find((s) => s.seat === seat))) this.#inputs.drop(seat);
    }
  }

  #receive(data: Json): void {
    const m = data as { t?: unknown; seat?: unknown; s?: unknown } | null;
    if (m?.t !== 'input') return;
    const seat = whole(m.seat, 1, LIMITS.seats);
    if (seat !== null) this.#inputs.set(seat, cleanState(m.s), this.#env.clock());
  }

  #act(action: Record<string, Json>): void {
    this.#space?.act(action);
  }

  on<K extends keyof DisplayEvents>(event: K, fn: DisplayEvents[K]): () => void {
    return this.#events.on(event, fn);
  }

  update(): void {
    this.#pollLocals();
    this.#inputs.update();
    const now = this.#env.clock();
    for (const fn of Array.from(this.#frames)) fn(now);
    this.#renew();
  }

  /** This display's own local seat: a gamepad it attached (another display's gamepads are that display's to read). */
  #own(s: Seat | undefined): { name: string; sent: string } | undefined {
    if (!s || s.kind !== 'local' || s.local === undefined || s.display !== this.#space?.member.n) return undefined;
    return this.#locals.get(s.local);
  }

  /** The gamepad of the device a local id names (pad-<index>), if it is there. */
  #pad(id: string | undefined): DevicePad | null {
    const index = id !== undefined ? PAD.exec(id)?.[1] : undefined;
    return index !== undefined ? (this.#env.gamepads()[Number(index)] ?? null) : null;
  }

  /** Gamepads on this device, read into their seats. */
  #pollLocals(): void {
    if (!this.#locals.size) return;
    for (const s of this.seats) {
      const l = this.#own(s);
      if (!l) continue;
      const pad = this.#pad(s.local);
      const state = pad ? padState(pad) : {};
      const text = JSON.stringify(state);
      if (text === l.sent) continue;
      l.sent = text;
      this.#inputs.set(s.seat, state, this.#env.clock());
    }
  }

  /** A space's invite admits newcomers for hours, not days: an old session nobody uses is renewed. */
  #renew(): void {
    const space = this.#space,
      session = this.#session;
    if (!space || !session || this.#renewing || this.#env.now() - session.at < RENEW_MS) return;
    if (this.seats.some((s) => s.kind === 'phone')) return;
    this.#renewing = true;
    this.#space = null;
    keep(this.#env, this.#o.listener, null);
    void space
      .leave()
      .catch(() => undefined)
      .then(() => enter(this.#spaces, this.#o, this.#env))
      .then(
        ({ space: renewed, session: fresh }) => this.#attach(renewed, fresh),
        () => this.#lost({ reason: 'expired', message: 'Controls: the session could not be renewed.', code: 0 }),
      )
      .finally(() => (this.#renewing = false));
  }

  pressed(id: string, seat?: number): boolean {
    return this.#inputs.pressed(id, seat);
  }
  active(id: string, seat?: number): boolean {
    return this.#inputs.active(id, seat);
  }
  value(id: string, seat?: number): number | null {
    return this.#inputs.value(id, seat);
  }
  axis(id: string, seat?: number): number {
    return this.#inputs.axis(id, seat);
  }
  pressValue(id: string, seat?: number): number | null {
    return this.#inputs.pressValue(id, seat);
  }
  consume(id: string): void {
    this.#inputs.consume(id);
  }
  state(seat: number): Readonly<InputState> {
    return this.#inputs.state(seat);
  }

  layout(layout: Layout, seat?: number): void {
    const text = JSON.stringify(layout);
    if (seat !== undefined) {
      if (whole(seat, 1, LIMITS.seats) === null) throw new RangeError('Controls: a seat is 1 to ' + LIMITS.seats + '.');
      if (this.#seatLayouts.get(seat) === text) return;
      this.#seatLayouts.set(seat, text);
      this.#act({ t: 'layout', layout: JSON.parse(text) as Json, seat });
      return;
    }
    if (text === this.#layout) return;
    // A layout for all replaces every seat's own.
    this.#layout = text;
    this.#seatLayouts.clear();
    this.#act({ t: 'layout', layout: JSON.parse(text) as Json });
  }

  pairingFor(seat: number): Pairing | null {
    if (!this.pairing || whole(seat, 1, this.#o.seats) === null) return null;
    return Object.freeze({ link: linkForSeat(this.pairing.link, seat), code: null });
  }

  assets(map: Record<string, string>): void {
    const max = this.#space?.limits.jsonBytes ?? 16_384;
    for (const [key, url] of Object.entries(map)) {
      if (this.#assets.get(key) === url) continue;
      // The rules take a data URL of an image, or a path on the app's own origin, under a short key.
      if (!ASSET_KEY.test(key) || !pictureUrl(url)) {
        console.warn(
          'Controls: the picture "' +
            key +
            '" is not a data:image URL or a path on this origin, under a key of [A-Za-z0-9_.-].',
        );
        continue;
      }
      // Each picture is one action, which fits the space's message size with its envelope, measured as it is sent:
      // in UTF-8, escaped.
      const size = utf8Length(JSON.stringify(url)) + key.length + 200;
      if (size > max) {
        console.warn(
          'Controls: the picture "' + key + '" is too big for one message (' + size + ' > ' + max + ' bytes).',
        );
        continue;
      }
      this.#assets.set(key, url);
      this.#act({ t: 'asset', key, url });
    }
  }

  theme(theme: Record<string, string>, texts?: Record<string, string>): void {
    const text = JSON.stringify({ theme, ...(texts ? { texts } : {}) });
    if (text === this.#theme) return;
    this.#theme = text;
    this.#act({ t: 'theme', ...(JSON.parse(text) as Record<string, Json>) });
  }

  rumble(seat: number, e: { ms: number; strong?: number; weak?: number }): void {
    const ms = Math.round(Math.max(0, Math.min(5000, Number(e?.ms) || 0)));
    if (whole(seat, 1, LIMITS.seats) === null) return;
    const level = (v: unknown): number => Math.max(0, Math.min(1, Number(v) || 0));
    const s = this.seats.find((x) => x.seat === seat);
    if (s?.kind === 'local') {
      // The rules reach phones; a gamepad on this device is this display's to rumble (another display's, its own).
      if (!this.#own(s)) return;
      const strong = e.strong !== undefined ? level(e.strong) : 1,
        weak = e.weak !== undefined ? level(e.weak) : 1;
      void this.#pad(s.local)
        ?.vibrationActuator?.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: weak })
        .catch(() => undefined);
      return;
    }
    this.#act({
      t: 'rumble',
      seat,
      ms,
      ...(e.strong !== undefined ? { strong: level(e.strong) } : {}),
      ...(e.weak !== undefined ? { weak: level(e.weak) } : {}),
    });
  }

  local(id: string, name: string, on: boolean): void {
    if (typeof id !== 'string' || !id || id.length > 40)
      throw new RangeError('Controls: a local controller has an id of 1 to 40 characters.');
    // A gamepad's name is the app's own, which every member sees: a label such as 'Pad 1', not the Gamepad API's id,
    // which names its make. The rules take 40 characters, none a control.
    const n =
      String(name ?? '')
        // oxlint-disable-next-line no-control-regex -- a device's name loses its control characters
        .replace(/[\x00-\x1f\x7f]/g, '')
        .slice(0, 40) || id;
    if (on) this.#locals.set(id, { name: n, sent: '' });
    else this.#locals.delete(id);
    this.#act({ t: 'local', id, name: n, on: !!on });
  }

  seat(n: number, seat: number): void {
    if (whole(n, 1, 253) === null || whole(seat, 1, LIMITS.seats) === null) {
      throw new RangeError('Controls: a member is 1 to 253, and a seat 1 to ' + LIMITS.seats + '.');
    }
    this.#act({ t: 'seat', n, seat });
  }

  gamepads(): (SeatGamepad | null)[] {
    const count = Math.max(this.#o.seats, ...this.seats.map((s) => s.seat));
    const list: (SeatGamepad | null)[] = Array.from({ length: count }, () => null);
    for (const s of this.seats) {
      const pad = standardPad(this.#inputs.state(s.seat));
      const seat = s.seat;
      const rumble = (params: { duration?: number; strongMagnitude?: number; weakMagnitude?: number } = {}) => {
        this.rumble(seat, {
          ms: params.duration ?? 0,
          strong: params.strongMagnitude ?? 1,
          weak: params.weakMagnitude ?? 1,
        });
        return Promise.resolve('complete');
      };
      list[seat - 1] = Object.freeze({
        ...pad,
        index: seat - 1,
        id: s.name + ' (STANDARD GAMEPAD)',
        connected: s.connected,
        timestamp: this.#inputs.time(seat),
        vibrationActuator: {
          type: 'dual-rumble' as const,
          playEffect: (_type: string, p?: Parameters<typeof rumble>[0]) => rumble(p),
          reset: () => Promise.resolve('complete'),
        },
      });
    }
    return list;
  }

  #hook: Frames = (fn) => {
    this.#frames.add(fn);
    return () => this.#frames.delete(fn);
  };

  keyboard(target: EventTarget, map?: Record<string, string>): () => void {
    return keyboard(this.#hook, this, target, map);
  }

  focus(root: Element): () => void {
    return focus(this.#hook, this, root);
  }

  async close(): Promise<void> {
    this.#closed = true;
    if (this.#retry) clearTimeout(this.#retry);
    this.#retry = null;
    const space = this.#space;
    this.#space = null;
    this.#session = null;
    keep(this.#env, this.#o.listener, null);
    this.#frames.clear();
    if (this.pairing) {
      this.pairing = null;
      this.#events.emit('pairing', null);
    }
    await space?.leave().catch(() => undefined);
    this.#events.clear();
  }
}
