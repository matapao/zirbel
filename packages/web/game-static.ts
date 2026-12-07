// A game's frame on the static player (packages/static/): its files from the page around it (frame-files.ts), its
// controllers from the host's controls, which the page passes on as places (zirbel.seats) and input (zirbel.input), and
// zirbel.controls (game-controls.ts). Each phone at a place is a standard gamepad there too, for navigator.getGamepads
// and the keys of a keyboard-only game (game-pads.ts, game-keys.ts); a device's own gamepad at a place is the browser's
// own, as the hosts' player page places it. Escape that the game leaves alone (not defaultPrevented) goes back to the
// library (zirbel.leave). Outside the static player none of these messages comes, and zirbel.controls has no places.
import { filesConfig, serveFiles, type FileAnswer } from './frame-files.ts';
import { checkedInput, checkedPlaces, gameControls } from './game-controls.ts';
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
  if (files)
    addEventListener('keydown', (event) => {
      // A person's Escape only (not a key a phone's buttons stand for), and only once the game has had it.
      if (event.key !== 'Escape' || !event.isTrusted) return;
      setTimeout(() => {
        if (!event.defaultPrevented) send('zirbel.leave', null);
      });
    });
  const controls = gameControls((value) => send('zirbel.controls', value), gamepads);
  const shown = new Map<number, Pad>();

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

  return {
    api: controls.api,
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
        for (const place of shown.keys()) if (!phones.some((item) => item.place === place)) shown.delete(place);
        pads.list(phones.map(({ place, name }) => ({ slot: place, kind: 'phone' as const, name, connected: true })));
        pads.local(
          list.flatMap(({ place, kind, index, id }) =>
            kind === 'local' && index !== undefined && id !== undefined ? [{ place, index, id }] : [],
          ),
        );
        controls.places(list);
        return true;
      }
      if (type === 'zirbel.input') {
        const list = checkedInput(value);
        if (!list) return true;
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
