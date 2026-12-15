// controls-v1 as the browser speaks it: the layouts a display sets and a controller draws, the input a controller
// sends, the actions members take and the messages the rules send back (from "rules", on CHANNEL), and the state the
// rules publish. The host's rules check every action; this side reads what comes back
// defensively all the same, as it comes from other devices.
import { fragmentOf } from '../spaces/link.ts';
import { record } from '../spaces/rpc.ts';
import type { Json } from '../spaces/types.ts';

/** The built-in rules' id. */
export const RULES = 'controls-v1';
/** The channel the rules' messages come on. */
export const CHANNEL = 1;

/** The rules' bounds on input and seats, kept here for reading what comes back. */
export const LIMITS = {
  /** Keys in one input state. */
  inputKeys: 64,
  /** Length of a control's id, with its ".x" or ".y". */
  idLength: 40,
  /** Seats in one session. */
  seats: 16,
} as const;

/** The controller page's own icons. */
export type IconName = 'left' | 'right' | 'up' | 'down' | 'pause' | 'play' | 'home';

/**
 * A control on the controller page. Each reports values under its id (see InputState); a control nobody touches
 * reports nothing.
 */
export type Control =
  /** Reports id: 1 while held. color is 'accent', 'plain' or a CSS colour. */
  | { type: 'button'; id: string; label?: string; icon?: IconName; size?: 's' | 'm' | 'l'; color?: string }
  /** Arrow buttons. Reports id.x (-1 left, 1 right) and id.y (-1 up, 1 down), as its axes allow. */
  | { type: 'dpad'; id: string; axes: 'x' | 'y' | 'xy' }
  /** A strip the finger drags along. Reports id from 0 (top or left) to 1 while touched. knob: an asset or URL. */
  | { type: 'slider'; id: string; axis?: 'x' | 'y'; label?: string; start?: string; end?: string; knob?: string }
  /** An analog stick. Reports id.x and id.y from -1 to 1 (-1 is up), away from its centre. */
  | { type: 'stick'; id: string; label?: string }
  /**
   * The phone's motion, off until a tap turns it on (asking the browser's permission where it asks); a tap turns it
   * off again, and the page remembers each id's choice while it is open. While on it reports id: 1, and id.x and id.y
   * from -1 to 1, as a marble on the drawn page would roll: id.x 1 with the right edge lowered, id.y 1 with the bottom
   * edge lowered from where the phone was held as it turned on; 1 is 30°, however the phone is turned. Sent at most 30
   * times a second, as a value moves by 0.01. A page that can't read the motion (no secure context, no sensor, or
   * permission refused) doesn't draw it. Sized and coloured as a button.
   */
  | { type: 'tilt'; id: string; label?: string; size?: 's' | 'm' | 'l'; color?: string };

/** What the controller page shows. Every field is optional. */
export interface Layout {
  /** Small controls in the top bar. */
  top?: Control[];
  left?: Control[];
  center?: Control[];
  right?: Control[];
  /** Big text in the middle. */
  title?: string;
  titleColor?: string;
  /** Smaller text under the title. */
  text?: string;
  /** A picture in the middle: an asset's key, or a URL. */
  image?: string;
  /**
   * A page of the app's own on its origin that draws this layout, as the app designs it: the controller page goes
   * there (the same member, in its seat), and the app's page, with controls.controller(), comes back when a layout
   * names none. A path of plain segments, none starting with a dot.
   */
  page?: string;
}

/** Control values by id (and id.x, id.y for axes). Absent is untouched. */
export type InputState = Record<string, number>;

/** A seat and who holds it: a phone (a member of the space, n) or a gamepad on a display's device (local, by the id
 *  that display gave it, and display, that display's n). */
export interface Seat {
  readonly seat: number;
  readonly n?: number;
  readonly local?: string;
  readonly display?: number;
  /** A phone's seat is named by its number, 'P1' …, never by its member's name; a gamepad by the name its display gave. */
  readonly name: string;
  readonly kind: 'phone' | 'local';
  /** False while its phone is away; the seat stays its own within the space's grace. */
  readonly connected: boolean;
}

/** A display in the session, by its member number. */
export interface DisplayMember {
  readonly n: number;
  readonly name: string;
}

/** A controller without a seat: every seat is taken, or a display seats controllers itself. */
export interface Waiting {
  readonly n: number;
  /** '': a controller is known by its seat alone. */
  readonly name: string;
  readonly connected: boolean;
}

/** What the rules publish to everyone (schemas/controls-state.schema.json). */
export interface ControlsState {
  readonly displays: readonly DisplayMember[];
  readonly seats: readonly Seat[];
  readonly waiting: readonly Waiting[];
}

/** How a controller reaches a display's session: the link for a QR code, and the code to type at the door. */
export interface Pairing {
  readonly link: string;
  readonly code: string | null;
}

/** A seat a link asks for: seat=k in its fragment, by the keys of the space's own there (space=…&invite=…&seat=k on
 *  the controller page, join.seat=k after join.space=… on an app's page). */
const SEAT_PARAM = 'seat';

/** A pairing's link that asks for one seat, which the controller page that opens it asks the rules for. */
export function linkForSeat(link: string, seat: number): string {
  const keys = fragmentOf(link)?.keys ?? '';
  return link + (link.includes('#') ? '&' : '#') + keys + SEAT_PARAM + '=' + seat;
}

/** The seat a link asks for, by its space's keys, 1 to LIMITS.seats, or null. */
export function seatOf(link: string): number | null {
  const found = fragmentOf(link);
  const asked = found ? found.params.get(found.keys + SEAT_PARAM) : null;
  return asked === null || !/^[0-9]{1,2}$/.test(asked) ? null : whole(Number(asked), 1, LIMITS.seats);
}

/** The controller page's colours a theme sets (CSS colours, as the rules take them). Keys it doesn't know are ignored. */
export const THEME_KEYS = [
  'ink',
  'accent',
  'accentText',
  'surface',
  'pressed',
  'background',
  'good',
  'wait',
  'bad',
] as const;

/** An asset's key, as the rules take it. */
export const ASSET_KEY = /^[A-Za-z0-9_.-]{1,40}$/;

/** A picture's address the rules take, and the controller page shows: a data URL of an image, or a path on the app's
 *  own origin (never another origin, nor a protocol-relative //host). */
export function pictureUrl(url: unknown): url is string {
  return typeof url === 'string' && (/^data:image\/[a-z0-9.+-]{1,40}[;,]/.test(url) || /^\/[^/\\]/.test(url));
}

/** A whole number from lo to hi, or null. */
export function whole(v: unknown, lo: number, hi: number): number | null {
  return typeof v === 'number' && Number.isInteger(v) && v >= lo && v <= hi ? v : null;
}

/** Only finite numbers under short keys, and not too many. */
export function cleanState(s: unknown): InputState {
  const out: InputState = {};
  const r = record(s);
  if (!r) return out;
  let n = 0;
  for (const [key, value] of Object.entries(r)) {
    if (typeof value !== 'number' || !Number.isFinite(value) || !key || key.length > LIMITS.idLength) continue;
    if (++n > LIMITS.inputKeys) break;
    out[key] = value;
  }
  return out;
}

const text = (v: unknown, max = 64): string => (typeof v === 'string' ? v.slice(0, max) : '');

/** The rules' state, read: what isn't a display or a seat is left out. */
export function readState(state: Json | undefined): ControlsState {
  const r = record(state);
  const displays: DisplayMember[] = [];
  for (const d of Array.isArray(r?.displays) ? r.displays : []) {
    const n = whole(record(d)?.n, 1, 253);
    if (n !== null) displays.push({ n, name: text(record(d)?.name) });
  }
  const seats: Seat[] = [];
  for (const s of Array.isArray(r?.seats) ? r.seats : []) {
    const o = record(s);
    const seat = whole(o?.seat, 1, LIMITS.seats);
    if (!o || seat === null || seats.some((x) => x.seat === seat)) continue;
    const n = whole(o.n, 1, 253);
    const local = typeof o.local === 'string' && o.local ? text(o.local) : undefined;
    seats.push({
      seat,
      ...(n !== null ? { n } : {}),
      ...(local !== undefined ? { local } : {}),
      ...(local !== undefined && whole(o.display, 1, 253) !== null ? { display: o.display as number } : {}),
      name: text(o.name),
      kind: o.kind === 'local' || (local !== undefined && n === null) ? 'local' : 'phone',
      connected: o.connected !== false,
    });
  }
  seats.sort((a, b) => a.seat - b.seat);
  const waiting: Waiting[] = [];
  for (const w of Array.isArray(r?.waiting) ? r.waiting : []) {
    const n = whole(record(w)?.n, 1, 253);
    if (n !== null) waiting.push({ n, name: text(record(w)?.name), connected: record(w)?.connected !== false });
  }
  return { displays, seats, waiting };
}
