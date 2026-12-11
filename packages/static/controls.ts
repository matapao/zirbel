// The host's controls, as the static player uses them: its display client, /.skalet/controls.js, which opens a session
// (a space with the built-in rules controls-v1) that phones join by its QR code or its code, running the host's own
// controller page (/.skalet/controller, the manifest's join page), and the device's own gamepads by local(). A seat is a
// place: seat 1 is P1, and that is all a player is called. Whatever name the host gives a controller (a phone's kind,
// from its browser) goes no further than checkedSeats: no screen, toast or game ever shows it. The module is loaded at run time, never bundled; where the host has none (a plain web server),
// the player plays with the keyboard and the device's own gamepads alone.
import type { InputState } from '../web/standard-pad.ts';
import { linkKeys } from './space-link.ts';

export type Seat = {
  seat: number;
  n?: number;
  local?: string;
  /** Its place, P1 to P8: never a name the host gave. */
  name: string;
  kind: 'phone' | 'local';
  connected: boolean;
};
export type Pairing = { link: string; code: string | null };
type Rumble = { ms: number; strong: number; weak: number };

/** The display client's session, as much of it as the static player uses. */
export type Display = {
  readonly pairing: Pairing | null | undefined;
  /** The pairing for one seat, whose link asks for that seat: where the host's controls have it (seatPairing). */
  pairingFor?(seat: number): Pairing | null;
  readonly seats: readonly Seat[];
  on(event: 'seats', listener: (seats: readonly Seat[]) => void): unknown;
  /** null while the display has no session: the host ended one, and the display opens another a moment later. */
  on(event: 'pairing', listener: (pairing: Pairing | null) => void): unknown;
  update(): void;
  pressed(id: string, seat?: number): boolean;
  pressValue(id: string, seat?: number): number | null;
  state(seat: number): Readonly<InputState>;
  layout(layout: object, seat?: number): void;
  assets(assets: Record<string, string>): void;
  theme(theme: unknown, texts?: unknown): void;
  rumble(seat: number, effect: Rumble): void;
  local(id: string, name: string, on: boolean): void;
  /** Moves the phone that is member n to seat: the one sitting there takes its seat (Skalet's controls since seat links). */
  seat?(n: number, seat: number): void;
  close(): void;
};

/** The places the static player shows and games read: P1 to P8. */
export const SEATS = 8;
/** The controller page's words that name its seat: its place, P1, as the screen says it, and nothing else. */
export const CONTROLLER_TEXTS = { playing: 'P{seat}' };
/** A layout's zones of controls. */
export const ZONES = ['top', 'left', 'center', 'right'] as const;
/** The listener phones come by: the manifest's lan listener. */
const LISTENER = 'play';

// A module of the host's, loaded at run time rather than bundled into the page.
const load = (path: string) => import(path) as Promise<Record<string, unknown>>;
/** Where the host's modules are, as the build says: the app's own runtime folder where they are built over WebApps'
 *  rooms (scripts/package-webapps.mjs), else a host's own, at /.skalet/. */
declare const ZIRBEL_HOST_MODULES: string | undefined;
/** A host's module's address: spaces.js, controls.js or net.js. */
export const hostModuleUrl = (file: string) =>
  new URL((typeof ZIRBEL_HOST_MODULES === 'string' ? ZIRBEL_HOST_MODULES : '/.skalet/') + file, location.href).href;
export const hostModule = (file: string) => load(hostModuleUrl(file));

/** The seats as the display lists them, checked: P1 to P8 alone, each called by its place, whatever the host named it. */
export function checkedSeats(value: unknown): Seat[] {
  if (!Array.isArray(value)) return [];
  const seats: Seat[] = [];
  for (const item of value as unknown[]) {
    if (typeof item !== 'object' || item === null) continue;
    const { seat, n, local, kind, connected } = item as Record<string, unknown>;
    if (typeof seat !== 'number' || !Number.isInteger(seat) || seat < 1 || seat > SEATS) continue;
    if (kind !== 'phone' && kind !== 'local') continue;
    if (seats.some((other) => other.seat === seat)) continue;
    seats.push({
      seat,
      ...(typeof n === 'number' ? { n } : {}),
      ...(typeof local === 'string' ? { local } : {}),
      name: 'P' + seat,
      kind,
      connected: connected !== false,
    });
  }
  return seats.sort((a, b) => a.seat - b.seat);
}

/** The pairing for one seat (a pane's of a split screen): a phone that scans its link asks for that seat, and takes
 *  it where it is free. The host's own where its controls have one (pairingFor); else the pairing's link with the seat
 *  in its hash, in the form of the link's own keys (seat=<seat> after space=…, skalet.seat=<seat> after skalet.space=…,
 *  as a controller page reads one form per link; skalet.seat where it has none), which a controller page that knows it
 *  asks for, and one that doesn't leaves alone, taking the next free seat as from the pairing's own. */
export function seatPairing(display: Pick<Display, 'pairing' | 'pairingFor'>, seat: number): Pairing | null {
  if (typeof display.pairingFor === 'function') return display.pairingFor(seat);
  const { pairing } = display;
  if (!pairing) return null;
  const keys = linkKeys(pairing.link)?.keys ?? 'skalet.';
  return { link: pairing.link + (pairing.link.includes('#') ? '&' : '#') + keys + 'seat=' + seat, code: pairing.code };
}

/** Opens a controls session as a display named name: 'none' where the host has no controls (a plain web server), and
 *  undefined where it has them but opens none now. */
export async function openControls(name: string): Promise<Display | 'none' | undefined> {
  let controls: { open?: (options: object) => Promise<Display> } | undefined;
  try {
    controls = (await hostModule('controls.js')).controls as typeof controls;
  } catch {
    return 'none';
  }
  if (typeof controls?.open !== 'function') return 'none';
  try {
    const display = await controls.open({ listener: LISTENER, seats: SEATS, assign: 'auto', name });
    // A phone says its place, P1, as the screen does; the display keeps its texts for the sessions it opens after.
    display.theme({}, CONTROLLER_TEXTS);
    return display;
  } catch (reason) {
    console.warn('Zirbel: the controls opened no session', reason);
    return undefined;
  }
}
