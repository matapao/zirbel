// The controls' phones as the static player passes them on: after each update of the display, every connected phone's
// input state, and the controls pressed since the last update (so a tap shorter than a frame counts), at its place
// (place 0 is seat 1, P1). The ids looked for are the standard layout's and those of the layouts a game set; a read
// that holds nothing new gives none, except the one after a press, which lets it go.
import { cleanState } from '../web/game-controls.ts';
import { STANDARD_IDS } from '../web/standard-pad.ts';
import type { Display, InputState, Seat } from './controls.ts';

export type SeatInput = { place: number; s: InputState; p?: InputState };

const ZONES = ['top', 'left', 'center', 'right'] as const;

/** The ids a layout's controls report: a button's and a slider's own, a d-pad's and a stick's .x and .y. */
export function layoutIds(layout: unknown): string[] {
  if (typeof layout !== 'object' || layout === null) return [];
  const ids: string[] = [];
  for (const zone of ZONES) {
    const controls = (layout as Record<string, unknown>)[zone];
    if (!Array.isArray(controls)) continue;
    for (const control of controls as unknown[]) {
      const { type, id } = (typeof control === 'object' && control !== null ? control : {}) as Record<string, unknown>;
      if (typeof id !== 'string') continue;
      if (type === 'dpad' || type === 'stick') ids.push(id + '.x', id + '.y');
      else ids.push(id);
    }
  }
  return ids;
}

/** Reads the display's phones. */
export function seatReader(display: Pick<Display, 'state' | 'pressed' | 'pressValue'>) {
  const learned = new Set<string>();
  let last = '';
  let release = false;
  return {
    /** A layout a game set: its controls' taps count from now on. */
    learn(layout: unknown) {
      for (const id of layoutIds(layout)) learned.add(id);
    },
    /** Each connected phone's input now, or none where nothing changed since the last read. */
    read(seats: readonly Seat[]): SeatInput[] | undefined {
      const list: SeatInput[] = [];
      let pressedAny = false;
      for (const seat of seats) {
        if (seat.kind !== 'phone' || !seat.connected) continue;
        const s = cleanState(display.state(seat.seat));
        const p: InputState = {};
        for (const id of new Set([...STANDARD_IDS, ...learned, ...Object.keys(s)]))
          if (display.pressed(id, seat.seat)) p[id] = display.pressValue(id, seat.seat) ?? s[id] ?? 1;
        const pressed = Object.keys(p).length > 0;
        pressedAny ||= pressed;
        list.push({ place: seat.seat - 1, s, ...(pressed ? { p } : {}) });
      }
      const text = JSON.stringify(list.map(({ place, s }) => [place, s]));
      if (text === last && !pressedAny && !release) return undefined;
      last = text;
      release = pressedAny;
      return list;
    },
  };
}
