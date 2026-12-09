// A game's frame on the static player (packages/static/): its files from the page around it (frame-files.ts), its
// controllers from the host's controls, which the page passes on as places (zirbel.seats) and input (zirbel.input), and
// zirbel.controls (game-controls.ts). Each phone at a place is a standard gamepad there too, for navigator.getGamepads
// and the keys of a keyboard-only game (game-pads.ts, game-keys.ts); a device's own gamepad at a place is the browser's
// own, as the hosts' player page places it. The browser's Back leaves the game, never a key in it. The page hears when
// this screen's own keys, mouse or touch are used in the game (zirbel.used). On a host's player page the places come
// from its pads instead (places), and its phones that draw the game's layout send their input as zirbel.input too.
import { filesConfig, serveFiles, type FileAnswer } from './frame-files.ts';
import { checkedInput, checkedPlaces, gameControls, type ControlPlace } from './game-controls.ts';
import type { screenPads } from './game-pads.ts';
import { samePad, type Pad } from './pad-state.ts';
import { standardPad } from './standard-pad.ts';

type Pads = ReturnType<typeof screenPads>;

/** The device's gamepads as the game reads them, at their places. */
const gamepads = () => {
  try {
    return navigator.getGamepads();
  } catch {
    return [];
  }
};

/** Wires this frame for the static player: send posts to the page over the SDK's port. */
export function staticFrame(send: (type: string, value: unknown) => void, pads: Pads) {
  const asked = new Map<number, { resolve(answer: FileAnswer): void; reject(error: Error): void }>();
  let next = 1;
  const files = filesConfig();
  if (files)
    serveFiles(files.config, files.modules, (kind, path) => {
      const id = next++;
      return new Promise<FileAnswer>((resolve, reject) => {
        asked.set(id, { resolve, reject });
        send('zirbel.file', { id, kind, path });
      });
    });
  const controls = gameControls((value) => send('zirbel.controls', value), gamepads);
  const shown = new Map<number, Pad>();
  // This screen's own keys, clicks and taps in the game, which the static player hears (zirbel.used) to keep its phone
  // card out of the way of whoever plays here: only what the person did, at most one a quarter of a second. Listening
  // takes nothing from the game: the events go on as they came.
  let usedAt = -Infinity;
  const used = (event: Event) => {
    if (!event.isTrusted || event.timeStamp - usedAt < 250) return;
    usedAt = event.timeStamp;
    send('zirbel.used', event.type === 'keydown' ? 'key' : 'pointer');
  };
  window.addEventListener('keydown', used, { capture: true, passive: true });
  window.addEventListener('pointerdown', used, { capture: true, passive: true });

  /** A file the page sends: its bytes and type, or why it has none. */
  function answer(value: unknown) {
    const { id, bytes, type, error } = (typeof value === 'object' && value !== null ? value : {}) as Record<
      string,
      unknown
    >;
    const waiting = typeof id === 'number' ? asked.get(id) : undefined;
    if (!waiting || typeof id !== 'number') return;
    asked.delete(id);
    if (bytes instanceof ArrayBuffer && typeof type === 'string') waiting.resolve({ bytes, type });
    else waiting.reject(new TypeError(typeof error === 'string' ? error.slice(0, 200) : 'The file could not be read.'));
  }

  /** Forgets the pads shown at places no longer in a list. */
  const prune = (list: readonly { place: number }[]) => {
    for (const place of shown.keys()) if (!list.some((item) => item.place === place)) shown.delete(place);
  };

  return {
    api: controls.api,
    /** On a host's player page: the places of the screen's phones and the device's own gamepads. */
    places(list: ControlPlace[]) {
      prune(list);
      controls.places(list);
    },
    /** A message from the page: whether it was one of these. */
    receive(type: unknown, value: unknown) {
      if (type === 'zirbel.file') {
        answer(value);
        return true;
      }
      if (type === 'zirbel.seats') {
        const list = checkedPlaces(value);
        if (!list) return true;
        const phones = list.filter((item) => item.kind === 'phone' && item.connected);
        prune(phones);
        pads.list(phones.map(({ place, name }) => ({ slot: place, kind: 'phone' as const, name, connected: true })));
        pads.local(
          list.flatMap(({ place, kind, index, id }) =>
            kind === 'local' && index !== undefined && id !== undefined ? [{ place, index, id }] : [],
          ),
        );
        controls.places(list);
        return true;
      }
      if (type === 'zirbel.self') {
        controls.self(value);
        return true;
      }
      if (type === 'zirbel.input') {
        const list = checkedInput(value);
        if (!list) return true;
        prune(list);
        controls.input(list);
        for (const { place, s, p } of list) {
          const pad = standardPad(s, p);
          const before = shown.get(place);
          if (before && samePad(before, pad)) continue;
          shown.set(place, pad);
          pads.frame(place, pad);
        }
        return true;
      }
      return false;
    },
  };
}
