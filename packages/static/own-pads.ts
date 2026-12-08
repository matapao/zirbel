// This device's own gamepads (the TV's, the laptop's): each takes a seat on its first press, through the display's
// local(), and gives it up when it goes; where the host has no controls, the page gives them seats itself. A game's frame
// reads them as the browser's own gamepads, at their seats (game-pads.ts); the page reads them to move around its menus.
import { SEATS, type Display, type Seat } from './controls.ts';

type Own = { local: string; index: number; id: string; name: string };

/** A short name for a gamepad: the browser's id up to its first parenthesis. */
export const padName = (id: string) => id.split('(')[0]?.trim().slice(0, 24) || 'Gamepad';

const connected = (): Gamepad[] => {
  try {
    return [...(navigator.getGamepads?.() ?? [])].filter((pad): pad is Gamepad => Boolean(pad?.connected));
  } catch {
    return [];
  }
};

export function ownPads(display: () => Pick<Display, 'local'> | undefined) {
  const known = new Map<number, Own>();
  const kept: Seat[] = [];

  function take(pad: Gamepad) {
    const own = { local: 'pad-' + pad.index, index: pad.index, id: pad.id, name: padName(pad.id) };
    known.set(pad.index, own);
    const shown = display();
    if (shown) {
      shown.local(own.local, own.name, true);
      return;
    }
    const seat = Array.from({ length: SEATS }, (_, at) => at + 1).find((at) => !kept.some((item) => item.seat === at));
    if (seat !== undefined) kept.push({ seat, local: own.local, name: own.name, kind: 'local', connected: true });
  }
  function drop(own: Own) {
    known.delete(own.index);
    display()?.local(own.local, own.name, false);
    const at = kept.findIndex((item) => item.local === own.local);
    if (at >= 0) kept.splice(at, 1);
  }

  return {
    /** The device's gamepads now: one pressed for the first time takes a seat, one that went gives its seat up. */
    poll() {
      // The seats the page gave before the host's controls opened go to them as they open.
      const shown = display();
      if (shown) for (const seat of kept.splice(0)) if (seat.local) shown.local(seat.local, seat.name, true);
      const pads = connected();
      for (const pad of pads) {
        const own = known.get(pad.index);
        if (own && own.id !== pad.id) drop(own);
        if (!known.has(pad.index) && pad.buttons.some((button) => button.pressed)) take(pad);
      }
      for (const own of known.values()) if (!pads.some((pad) => pad.index === own.index)) drop(own);
      return pads;
    },
    /** Every seat: the display's, or this page's own for the device's gamepads where there is none. */
    seats(fromDisplay: readonly Seat[]): Seat[] {
      return display() ? [...fromDisplay] : [...kept];
    },
    /** The browser's index and id of the gamepad at a local seat. */
    gamepadOf(seat: Seat) {
      const own = [...known.values()].find((item) => item.local === seat.local);
      return own && { index: own.index, id: own.id };
    },
    /** Lets every seat go, as the page closes its session. */
    clear() {
      for (const own of known.values()) drop(own);
    },
  };
}
