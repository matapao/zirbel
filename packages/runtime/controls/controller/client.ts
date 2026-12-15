// The controller page's side of controls-v1, without its drawing: it joins the space in the page's link as a
// controller, keeps what the rules send it (layout, pictures, theme, rumble) and the seat and displays they publish,
// and sends its input, at most once a frame, within a pace of the space's messages a second, and only when it changed.
// A press that starts and ends between two frames still goes: down at the next frame, up at the one after. It joins
// with no name of its own, so Spaces' neutral one: nothing of the device it runs on leaves it, and a display knows it
// by its seat.
import { fragmentOf } from '../../spaces/link.ts';
import { record } from '../../spaces/rpc.ts';
import type { JoinOptions, Json, Member, Space } from '../../spaces/types.ts';
import {
  CHANNEL,
  pictureUrl,
  readState,
  RULES,
  seatOf,
  whole,
  type DisplayMember,
  type InputState,
  type Layout,
} from '../protocol.ts';
import { readTexts, readTheme } from './texts.ts';

/**
 * no-link: opened without a space's link; connecting, connected, reconnecting: in a session; ended: the session is
 * over (the display left, the space closed, or the link no longer admits).
 */
export type ControllerStatus = 'no-link' | 'connecting' | 'connected' | 'reconnecting' | 'ended';

/** Runs fn before the next frame; returns the function that cancels it. */
export type Scheduler = (fn: () => void) => () => void;

export const nextFrame: Scheduler = (fn) => {
  const id = requestAnimationFrame(fn);
  return () => cancelAnimationFrame(id);
};

/** A monotonic clock, in ms. */
export type Clock = () => number;

/**
 * The input a page sends at once, and each second after, as shares of the space's messages a second: the host closes a
 * connection that sends more than those in a second, and a network that holds messages back and delivers them together
 * makes a steady pace look faster. A stick moved every frame, 60 or 120 times a second, would pass them; a quarter at
 * once and a half each second leave room for that and for taps. A state held back goes at the next frame with room.
 */
const INPUT_BURST = 1 / 4;
const INPUT_PACE = 1 / 2;

export interface Rumble {
  readonly ms: number;
  readonly strong: number;
  readonly weak: number;
}

export class ControllerLink {
  status: ControllerStatus = 'connecting';
  /** This page's member number in the space. */
  me: { readonly n: number } | null = null;
  /** This controller's seat; null while it waits for one (every seat taken, or the display seats controllers). */
  seat: number | null = null;
  displays: readonly DisplayMember[] = [];
  /** Every display dropped: the host holds their places for a while. */
  away = false;
  layout: Layout | null = null;
  /** Whether a layout came (one for all, this seat's, or none, {}), so layout is what the display set. */
  laid = false;
  assets: Readonly<Record<string, string>> = {};
  theme: Readonly<Record<string, string>> = {};
  texts: Readonly<Record<string, string>> = {};
  /** Why the session ended, when it did. */
  ended: string | null = null;
  onChange: (() => void) | null = null;
  onRumble: ((rumble: Rumble) => void) | null = null;

  readonly #frame: Scheduler;
  readonly #clock: Clock;
  #space: Space | null = null;
  #state: InputState = {};
  /** What the rules last had from this page; null when the page can't know (its link came back), so it goes again. */
  #sent: InputState | null = {};
  /** The input the pace has room for now, and when it was counted. */
  #room = Infinity;
  #counted = 0;
  /** Keys the state gained since the last send, with their first value: sent down at the next frame, held or not. */
  readonly #latched = new Map<string, number>();
  #cancel: (() => void) | null = null;
  #hadDisplay = false;

  constructor(frame: Scheduler = nextFrame, clock: Clock = () => performance.now()) {
    this.#frame = frame;
    this.#clock = clock;
  }

  /** Joins the space the link names. */
  async connect(spaces: { join(o: JoinOptions): Promise<Space> }, link: string): Promise<void> {
    // The controller page's own fragment is the host's: a link in any form (spaces.join reads the one given).
    if (!fragmentOf(link)) return this.#set('no-link');
    this.#set('connecting');
    let space: Space;
    try {
      // Only the display leads controls-v1, even while its participant slot is empty.
      space = await spaces.join({ link, role: 'observer', expect: { rules: RULES } });
    } catch (error) {
      this.ended = error instanceof Error ? error.message : String(error);
      return this.#set('ended');
    }
    this.#space = space;
    this.me = { n: space.member.n };
    space.on('state', (state) => this.#read(state));
    space.on('members', (members) => this.#presence(members));
    space.on('message', (from, channel, data) => {
      if (from === 'rules' && channel === CHANNEL) this.#receive(data);
    });
    space.on('status', (status) => {
      if (status === 'reconnecting') return this.#set('reconnecting');
      if (status !== 'connected') return;
      // The rules let go of this seat when the link dropped, and input the page sent before it knew may reach them
      // after: the state goes again, whatever the page last sent.
      this.#sent = null;
      this.#set('connected');
      this.#flush();
    });
    space.on('closed', (closed) => {
      if (this.#space === space) this.#end(closed.message || closed.reason);
    });
    // A display's link for one seat asks for it (seat=k, by the link's keys); the rules give it while it is free.
    const seat = seatOf(link);
    space.act(seat === null ? { t: 'role', role: 'controller' } : { t: 'role', role: 'controller', seat });
    this.status = 'connected';
    this.#read(space.state);
    this.#presence(space.members);
  }

  #read(state: Json): void {
    const { displays, seats } = readState(state);
    const me = this.me?.n;
    const seat = seats.find((s) => s.n === me && s.kind === 'phone')?.seat ?? null;
    if (seat !== this.seat) this.#sent = {};
    this.seat = seat;
    this.displays = displays;
    if (displays.length) this.#hadDisplay = true;
    else if (this.#hadDisplay) {
      // Every display left for good (one that reloads stays, away): this session is over.
      const space = this.#space;
      this.#end('The display left.');
      void space?.leave().catch(() => undefined);
      return;
    }
    if (this.#space) this.#presence(this.#space.members);
    this.#flush();
    this.#changed();
  }

  #presence(members: readonly Member[]): void {
    const away =
      this.displays.length > 0 &&
      this.displays.every((d) => {
        const m = members.find((x) => x.n === d.n);
        return !m || m.away || !m.connected;
      });
    if (away === this.away) return;
    this.away = away;
    this.#changed();
  }

  #receive(data: Json): void {
    const m = record(data);
    switch (m?.t) {
      case 'layout': {
        // A seat with no layout of its own, nor one for all, gets {}: nothing to draw.
        const layout = record(m.layout);
        this.layout = layout && Object.keys(layout).length ? layout : null;
        this.laid = true;
        break;
      }
      case 'asset':
        if (typeof m.key !== 'string' || typeof m.url !== 'string') return;
        this.assets = { ...this.assets, [m.key]: m.url };
        break;
      case 'theme':
        this.theme = readTheme(m.theme);
        this.texts = readTexts(m.texts);
        break;
      case 'rumble': {
        // 0 stops it.
        const ms = whole(m.ms, 0, 5000);
        const level = (v: unknown, fallback: number) => (typeof v === 'number' && v >= 0 && v <= 1 ? v : fallback);
        if (ms !== null) this.onRumble?.({ ms, strong: level(m.strong, 1), weak: level(m.weak, 1) });
        return;
      }
      default:
        return;
    }
    this.#changed();
  }

  /** The full input state: sent when it changed, at most once a frame (Spaces limits messages per second). */
  input(state: InputState): void {
    const sent = this.#sent ?? {};
    for (const [key, value] of Object.entries(state)) {
      if (!(key in sent) && !this.#latched.has(key)) this.#latched.set(key, value);
    }
    this.#state = state;
    this.#later();
  }

  #later(): void {
    if (this.#cancel) return;
    this.#cancel = this.#frame(() => {
      this.#cancel = null;
      this.#flush();
    });
  }

  /** Lets go of everything now: the page is hidden or closing, and no frame will come to send a tap's release. */
  release(): void {
    this.#state = {};
    this.#latched.clear();
    this.#cancel?.();
    this.#cancel = null;
    this.#flush(true);
  }

  /** A picture by its asset key, or a path on this origin: a data URL of an image, or that path. */
  asset(ref: string | undefined): string | undefined {
    if (!ref) return undefined;
    const url = Object.hasOwn(this.assets, ref) ? this.assets[ref] : ref;
    return pictureUrl(url) ? url : undefined;
  }

  /** Sends the state if it changed, within the pace unless now (the page is going). */
  #flush(now = false): void {
    const space = this.#space;
    if (!space || this.status !== 'connected' || this.seat === null) {
      this.#latched.clear();
      return;
    }
    const state = { ...this.#state };
    let lifted = false;
    for (const [key, value] of this.#latched) {
      if (key in state) continue;
      state[key] = value;
      lifted = true;
    }
    if (this.#sent === null || JSON.stringify(state) !== JSON.stringify(this.#sent)) {
      // Past the pace, the state waits for a frame with room, its taps with it, the latest by then.
      if (!now && !this.#paced(space.limits.messagesPerSecond)) return this.#later();
      this.#sent = state;
      space.act({ t: 'input', s: state });
    }
    this.#latched.clear();
    // A key let go before this frame goes up at the next.
    if (lifted) this.#later();
  }

  /** Whether the pace has room for one more input now, which it then counts. */
  #paced(perSecond: number): boolean {
    const now = this.#clock();
    const burst = Math.max(1, perSecond * INPUT_BURST);
    this.#room = Math.min(burst, this.#room + ((now - this.#counted) / 1000) * perSecond * INPUT_PACE);
    this.#counted = now;
    if (this.#room < 1) return false;
    this.#room -= 1;
    return true;
  }

  #end(why: string): void {
    if (this.status === 'ended') return;
    this.#space = null;
    this.#cancel?.();
    this.#cancel = null;
    this.layout = null;
    this.ended = why;
    this.#set('ended');
  }

  #set(status: ControllerStatus): void {
    this.status = status;
    this.#changed();
  }

  #changed(): void {
    this.onChange?.();
  }
}
