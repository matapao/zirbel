// What a display of controls-v1 is to the page that opens it: its options, events and methods, and what it reads of
// the page (display.ts opens one).
import type { Closed } from '../spaces/types.ts';
import type { SeatGamepad } from './gamepad.ts';
import type { InputState, Layout, Pairing, Seat, Waiting } from './protocol.ts';
import type { Stores } from './session.ts';

export interface OpenOptions {
  /** The listener controllers come by. */
  readonly listener: string;
  /**
   * Seats, 1 to 16. Default 7: a space holds 8 participants unless the app's manifest raises
   * spaces.limits.participants, and the display is one of them. More seats need that limit raised.
   */
  readonly seats?: number;
  /** auto: a controller takes the lowest free seat; display: the display moves controllers to seats. Default auto. */
  readonly assign?: 'auto' | 'display';
  /** This display's name, which controllers show. Default 'Display': the host reads nothing of the device to name it. */
  readonly name?: string;
  /** How long a dropped controller keeps its seat. Default 60. */
  readonly graceSeconds?: number;
}

export interface DisplayEvents {
  /** The seats, or the controllers waiting for one, changed. */
  seats: (seats: readonly Seat[], waiting: readonly Waiting[]) => void;
  /** null while there is no session; a new pairing when the display opened a new one. */
  pairing: (pairing: Pairing | null) => void;
  /** A session ended; unless close() ended it, the display opens a new one a moment later. */
  closed: (closed: Closed) => void;
}

export interface Display {
  readonly pairing: Pairing | null;
  readonly seats: readonly Seat[];
  /** Controllers without a seat: every seat is taken, or (assign 'display') the display seats them with seat(). */
  readonly waiting: readonly Waiting[];
  on<K extends keyof DisplayEvents>(event: K, fn: DisplayEvents[K]): () => void;
  update(): void;
  pressed(id: string, seat?: number): boolean;
  active(id: string, seat?: number): boolean;
  value(id: string, seat?: number): number | null;
  axis(id: string, seat?: number): number;
  pressValue(id: string, seat?: number): number | null;
  consume(id: string): void;
  state(seat: number): Readonly<InputState>;
  layout(layout: Layout, seat?: number): void;
  /** The pairing for one of the session's seats: its link asks for that seat (seat=k in its fragment), which
   *  the controller that joins by a QR code of it takes while the seat is free, and the lowest free one (assign 'auto')
   *  when it isn't. No code: one typed at the door asks for no seat. null while there is no session, or for a seat the
   *  session hasn't. */
  pairingFor(seat: number): Pairing | null;
  assets(map: Record<string, string>): void;
  theme(theme: Record<string, string>, texts?: Record<string, string>): void;
  rumble(seat: number, e: { ms: number; strong?: number; weak?: number }): void;
  local(id: string, name: string, on: boolean): void;
  /** Moves the controller that is member n to a seat; the one sitting there, if any, takes its place. */
  seat(n: number, seat: number): void;
  gamepads(): (SeatGamepad | null)[];
  keyboard(target: EventTarget, map?: Record<string, string>): () => void;
  focus(root: Element): () => void;
  close(): Promise<void>;
}

/** A gamepad of the display's device, as the Gamepad API gives it. */
export interface DevicePad {
  readonly buttons: readonly { readonly pressed: boolean; readonly value: number }[];
  readonly axes: readonly number[];
  readonly vibrationActuator?: {
    playEffect(
      type: 'dual-rumble',
      params: { duration: number; strongMagnitude: number; weakMagnitude: number },
    ): Promise<unknown>;
  } | null;
}

/** What a display reads of its page: storage, clocks and the device's gamepads. Tests give their own. */
export interface DisplayEnv extends Stores {
  /** A monotonic clock, in ms. */
  clock(): number;
  gamepads(): readonly (DevicePad | null)[];
}
