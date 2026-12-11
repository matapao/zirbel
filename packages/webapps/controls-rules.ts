// controls-v1, run by the display that opened its room: phones (controllers) take numbered seats, P1 to P16, and keep
// them across drops until they leave; a controller's input goes to the display, cleaned, and one that drops or leaves
// lets go at once. The display sets what controllers draw (layouts, pictures, a theme), which the rules keep and give a
// controller again whenever it comes; it seats controllers, rumbles them, and seats its own device's gamepads. The
// state is small: the display, the seats and who waits for one, a phone known by its seat alone (P1 …), never by its
// device's name. Only the room's opener displays; everyone else is a controller. What the display itself does is
// trusted, as its page runs these rules; what a controller sends is checked.
import { cleanState, LIMITS } from '../../deps/skalet/web/controls/protocol.ts';
import type { Json } from '../../deps/skalet/web/spaces/types.ts';

/** The channel the rules' messages go on, as controls-v1's. */
export const CHANNEL = 1;
const DISPLAY = 'display';
const CONTROLLER = 'controller';
/** How often the state goes out while input flows, which changes no state. */
const ACK_MS = 1000;
/** The most a layout, the pictures together and a theme may be, as the controller page draws them. */
const BOUNDS = { layout: 8 << 10, assets: 32, assetBytes: 128 << 10, theme: 8 << 10 } as const;

interface Rejection {
  readonly code: 'invalid-action' | 'forbidden' | 'unavailable';
  readonly message: string;
}
export interface Outcome {
  readonly reject?: Rejection;
  /** The state goes out now. */
  readonly publish?: boolean;
}
export interface Out {
  readonly to: number;
  readonly data: Json;
}

interface Member {
  id: string;
  n: number;
  name: string;
  role: '' | typeof DISPLAY | typeof CONTROLLER;
  seat: number;
  away: boolean;
}
interface Pad {
  display: string;
  id: string;
  name: string;
  seat: number;
}
type Asset = { key: string; url: string };

/** What the rules keep, for the display's page to take back after a reload. */
export interface Saved {
  seats: number;
  auto: boolean;
  members: Member[];
  order: string[];
  pads: Pad[];
  layout: Json;
  layouts: [number, Json][];
  assets: Asset[];
  theme: Json;
}

const refuse = (code: Rejection['code'], message: string): Outcome => ({ reject: { code, message } });
const size = (value: unknown) => JSON.stringify(value).length;
const record = (v: unknown): Record<string, unknown> | null =>
  typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : null;
const whole = (v: unknown, lo: number, hi: number) =>
  typeof v === 'number' && Number.isInteger(v) && v >= lo && v <= hi ? v : null;

export class ControlsRules {
  readonly #opener: string;
  #seats = 8;
  #auto = true;
  #members = new Map<string, Member>();
  #order: string[] = [];
  #pads: Pad[] = [];
  #layout: Json = null;
  #layouts = new Map<number, Json>();
  #assets: Asset[] = [];
  #theme: Json = null;
  #held = new Map<number, Json>();
  #out: Out[] = [];
  #changed = false;
  #inputs = false;
  #since = 0;

  /** The rules for a room the member opener opened, from {seats, assign} or what they kept. */
  constructor(opener: string, config: unknown, saved?: Saved) {
    this.#opener = opener;
    const c = record(config);
    this.#seats = whole(c?.seats, 1, LIMITS.seats) ?? 8;
    this.#auto = c?.assign !== 'display';
    if (!saved) return;
    this.#seats = saved.seats;
    this.#auto = saved.auto;
    for (const m of saved.members) this.#members.set(m.id, { ...m, away: true });
    this.#order = saved.order;
    this.#pads = saved.pads;
    this.#layout = saved.layout;
    this.#layouts = new Map(saved.layouts);
    this.#assets = saved.assets;
    this.#theme = saved.theme;
  }

  save(): Saved {
    return {
      seats: this.#seats,
      auto: this.#auto,
      members: [...this.#members.values()],
      order: this.#order,
      pads: this.#pads,
      layout: this.#layout,
      layouts: [...this.#layouts],
      assets: this.#assets,
      theme: this.#theme,
    };
  }

  /** The members the rules know, by id. */
  known(id: string): boolean {
    return this.#members.has(id);
  }

  join(id: string, n: number, name: string): void {
    const m = this.#members.get(id);
    if (!m) this.#members.set(id, { id, n, name, role: '', seat: 0, away: false });
    else if (m.away) this.back(id);
  }

  /** A member left for good: its seat, or its gamepads', go. */
  leave(id: string): void {
    const m = this.#members.get(id);
    if (!m) return;
    this.#members.delete(id);
    this.#order = this.#order.filter((other) => other !== id);
    if (!m.role) return;
    this.#changed = true;
    this.#letGo(m);
    this.#pads = this.#pads.filter((p) => p.display !== id);
    this.#fill();
  }

  /** A member dropped: it keeps its seat, and lets go of what it held. */
  away(id: string): void {
    const m = this.#members.get(id);
    if (!m || m.away) return;
    m.away = true;
    if (!m.role) return;
    this.#changed = true;
    this.#letGo(m);
  }

  /** A member came back: it is owed what it had, as a page that came back has nothing. */
  back(id: string): void {
    const m = this.#members.get(id);
    if (!m || !m.away) return;
    m.away = false;
    if (!m.role) return;
    this.#changed = true;
    this.#owe(m);
    this.#fill();
  }

  /** Whether the state goes out: what changed, and every second while input flows, for the controllers' acks. */
  tick(ms: number): boolean {
    this.#since += ms;
    if (this.#inputs && this.#since >= ACK_MS) this.#changed = true;
    return this.#publish();
  }

  /** What the rules sent since last asked. */
  messages(): Out[] {
    return this.#out.splice(0);
  }

  snapshot(): Json {
    const displays: Json[] = [];
    const seats: { seat: number; [key: string]: Json }[] = [];
    const waiting: Json[] = [];
    for (const m of this.#ordered()) {
      if (m.role === DISPLAY) displays.push({ n: m.n, name: m.name });
      else if (m.seat) seats.push({ seat: m.seat, n: m.n, name: 'P' + m.seat, kind: 'phone', connected: !m.away });
      else waiting.push({ n: m.n, name: '', connected: !m.away });
    }
    for (const p of this.#pads) {
      const d = this.#members.get(p.display);
      if (d) seats.push({ seat: p.seat, local: p.id, display: d.n, name: p.name, kind: 'local', connected: !d.away });
    }
    seats.sort((a, b) => a.seat - b.seat);
    return { displays, seats, waiting };
  }

  /** One action: a role first, then a controller's input or the display's settings. */
  act(id: string, action: unknown): Outcome {
    const m = this.#members.get(id);
    const a = record(action);
    if (!m) return refuse('forbidden', 'Join the room first.');
    if (!a || typeof a.t !== 'string') return refuse('invalid-action', 'Not a controls-v1 action.');
    if (a.t === 'role') return this.#role(m, a.role, whole(a.seat, 1, LIMITS.seats) ?? 0);
    if (!m.role) return refuse('forbidden', 'Take a role first.');
    if (a.t === 'input') {
      if (m.role !== CONTROLLER || !record(a.s)) return refuse('invalid-action', 'Only a controller sends its input.');
      if (m.seat) this.#input(m.seat, cleanState(a.s));
      this.#inputs = true;
      return {};
    }
    if (m.role !== DISPLAY) return refuse('forbidden', 'Only a display sends ' + a.t + '.');
    const seat = a.seat === undefined ? 0 : whole(a.seat, 1, this.#seats);
    if (seat === null) return refuse('invalid-action', 'This session has seats 1 to ' + this.#seats + '.');
    switch (a.t) {
      case 'layout':
        return this.#setLayout(seat, a.layout as Json);
      case 'asset':
        return this.#setAsset({ key: String(a.key), url: String(a.url) });
      case 'theme':
        return this.#setTheme(a.theme as Json | undefined, a.texts as Json | undefined);
      case 'seat':
        return this.#move(Number(a.n), seat);
      case 'rumble': {
        const c = this.#holder(seat).member;
        const motor = (v: unknown) => (typeof v === 'number' ? Math.min(1, Math.max(0, v)) : undefined);
        const [strong, weak] = [motor(a.strong), motor(a.weak)];
        const ms = whole(a.ms, 0, 5000) ?? 0;
        const rumble: Json = {
          t: 'rumble',
          ms,
          ...(strong === undefined ? {} : { strong }),
          ...(weak === undefined ? {} : { weak }),
        };
        if (c && !c.away) this.#send(c, rumble);
        return {};
      }
      case 'local':
        return this.#attach(m, String(a.id), typeof a.name === 'string' ? a.name : '', a.on === true);
    }
    return refuse('invalid-action', 'Not a controls-v1 action.');
  }

  #publish(): boolean {
    const changed = this.#changed;
    if (changed) [this.#changed, this.#inputs, this.#since] = [false, false, 0];
    return changed;
  }

  #role(m: Member, role: unknown, asked: number): Outcome {
    const want = m.id === this.#opener ? DISPLAY : CONTROLLER;
    if (role !== want) return refuse('forbidden', 'This member is a ' + want + '.');
    if (!m.role) {
      m.role = want;
      this.#order.push(m.id);
      if (want === CONTROLLER) m.seat = this.#seatFor(asked);
      this.#changed = true;
    }
    this.#owe(m);
    return { publish: this.#publish() };
  }

  #seatFor(asked: number): number {
    if (asked >= 1 && asked <= this.#seats && this.#free(asked)) return asked;
    return this.#auto ? this.#lowestFree(0) : 0;
  }

  #input(seat: number, state: Json): void {
    if (JSON.stringify(state) === '{}') this.#held.delete(seat);
    else this.#held.set(seat, state);
    this.#toDisplays({ t: 'input', seat, s: state });
  }

  #setLayout(seat: number, layout: Json): Outcome {
    if (!record(layout) || size(layout) > BOUNDS.layout) return refuse('invalid-action', 'A layout is at most 8 KiB.');
    if (!seat) {
      this.#layout = layout;
      this.#layouts.clear();
      this.#toControllers({ t: 'layout', layout });
      return {};
    }
    this.#layouts.set(seat, layout);
    const c = this.#holder(seat).member;
    if (c && !c.away) this.#send(c, { t: 'layout', layout });
    return {};
  }

  #setAsset(a: Asset): Outcome {
    const list = [...this.#assets.filter((other) => other.key !== a.key), a];
    if (list.length > BOUNDS.assets || size(list) > BOUNDS.assetBytes)
      return refuse('unavailable', 'A session keeps at most 32 pictures, 128 KiB in all.');
    this.#assets = list;
    this.#toControllers({ t: 'asset', ...a });
    return {};
  }

  #setTheme(theme: Json | undefined, texts: Json | undefined): Outcome {
    const message: Json = {
      t: 'theme',
      ...(theme === undefined ? {} : { theme }),
      ...(texts === undefined ? {} : { texts }),
    };
    if (size(message) > BOUNDS.theme) return refuse('invalid-action', 'A theme is at most 8 KiB.');
    this.#theme = message;
    this.#toControllers(message);
    return {};
  }

  /** Seats the controller that is member n in seat, swapping with what sits there. */
  #move(n: number, seat: number): Outcome {
    const c = [...this.#members.values()].find((m) => m.n === n && m.role === CONTROLLER);
    if (!c || !seat) return refuse('unavailable', 'No controller is member ' + n + '.');
    if (c.seat === seat) return {};
    const from = c.seat;
    const { member: other, pad } = this.#holder(seat);
    if (pad) {
      const to = from || this.#lowestFree(seat);
      if (!to) return refuse('unavailable', 'A gamepad sits in seat ' + seat + ', and no other seat is free.');
      pad.seat = to;
    }
    c.seat = seat;
    if (other) {
      other.seat = from;
      this.#moved(other, seat);
    }
    this.#moved(c, from);
    this.#release(seat);
    this.#release(from);
    this.#fill();
    this.#changed = true;
    return { publish: this.#publish() };
  }

  /** Seats a gamepad of the display's own device, or frees its seat. */
  #attach(display: Member, id: string, name: string, on: boolean): Outcome {
    const p = this.#pads.find((other) => other.display === display.id && other.id === id);
    if (!on) {
      if (!p) return {};
      this.#pads = this.#pads.filter((other) => other !== p);
      this.#release(p.seat);
      this.#fill();
    } else if (!name) {
      return refuse('invalid-action', 'A gamepad that takes a seat has a name.');
    } else if (p) {
      if (p.name === name) return {};
      p.name = name;
    } else {
      const seat = this.#lowestFree(0);
      if (!seat) return refuse('unavailable', 'Every seat is taken.');
      this.#pads.push({ display: display.id, id, name, seat });
    }
    this.#changed = true;
    return { publish: this.#publish() };
  }

  #ordered(): Member[] {
    return this.#order.flatMap((id) => this.#members.get(id) ?? []);
  }

  #holder(seat: number): { member?: Member; pad?: Pad } {
    const member = [...this.#members.values()].find((m) => m.role === CONTROLLER && m.seat === seat);
    if (member) return { member };
    const pad = this.#pads.find((p) => p.seat === seat);
    return pad ? { pad } : {};
  }

  #free(seat: number): boolean {
    const h = this.#holder(seat);
    return !h.member && !h.pad;
  }

  #lowestFree(except: number): number {
    for (let seat = 1; seat <= this.#seats; seat++) if (seat !== except && this.#free(seat)) return seat;
    return 0;
  }

  /** Seats those waiting, in the order they came, while seats are free, where the rules seat them. */
  #fill(): void {
    if (!this.#auto) return;
    for (const m of this.#ordered()) {
      if (m.role !== CONTROLLER || m.seat || m.away) continue;
      const seat = this.#lowestFree(0);
      if (!seat) return;
      m.seat = seat;
      this.#changed = true;
      this.#moved(m, 0);
    }
  }

  #letGo(m: Member): void {
    this.#release(m.seat);
    for (const p of this.#pads) if (p.display === m.id) this.#release(p.seat);
  }

  /** Every display hears a seat holds nothing. */
  #release(seat: number): void {
    if (!seat) return;
    this.#held.delete(seat);
    this.#toDisplays({ t: 'input', seat, s: {} });
  }

  /** What a member is owed as it comes: a display each seat's input held now; a controller its theme, the pictures
   *  and its layout. */
  #owe(m: Member): void {
    if (m.away) return;
    if (m.role === DISPLAY) {
      for (const [seat, s] of this.#held) this.#send(m, { t: 'input', seat, s });
      return;
    }
    if (this.#theme !== null) this.#send(m, this.#theme);
    for (const a of this.#assets) this.#send(m, { t: 'asset', ...a });
    const layout = this.#layoutOf(m.seat);
    if (layout !== null) this.#send(m, { t: 'layout', layout });
  }

  #layoutOf(seat: number): Json {
    return this.#layouts.get(seat) ?? this.#layout;
  }

  /** A controller that changed seats draws its new seat's layout: an empty one where that seat has none. */
  #moved(m: Member, from: number): void {
    const layout = this.#layoutOf(m.seat);
    if (m.away || JSON.stringify(layout) === JSON.stringify(this.#layoutOf(from))) return;
    this.#send(m, { t: 'layout', layout: layout ?? {} });
  }

  #send(m: Member, data: Json): void {
    this.#out.push({ to: m.n, data });
  }

  #toDisplays(data: Json): void {
    for (const m of this.#ordered()) if (m.role === DISPLAY && !m.away) this.#send(m, data);
  }

  #toControllers(data: Json): void {
    for (const m of this.#ordered()) if (m.role === CONTROLLER && !m.away) this.#send(m, data);
  }
}
