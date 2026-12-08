// A page's tiles ([data-nav]: the library's cards and their flips, game-cards.ts) for arrow keys, a remote's and a
// gamepad's d-pad, as the static app's library has them (tv-focus.ts, tv-input.ts): a direction moves focus to the
// nearest tile that way, and A chooses the tile in focus, as Enter does. Keys typed in a field stay the field's.
import { nextFocus } from './tv-focus.ts';
import { gamepadInput, keyCommand, PadNavigator, type Command } from './tv-input.ts';

const tiles = () =>
  [...document.querySelectorAll<HTMLElement>('[data-nav]')].filter((node) => node.offsetParent !== null);

/** Whether focus is on a tile or nowhere, where the d-pad moves it; elsewhere (a field, a link) it is the page's. */
const onTiles = () => {
  const active = document.activeElement;
  return !(active instanceof HTMLElement) || active === document.body || active.hasAttribute('data-nav');
};

function move(what: Command) {
  if (what === 'back' || !onTiles()) return;
  const shown = tiles();
  const active = document.activeElement as HTMLElement | null;
  const at = active ? shown.indexOf(active) : -1;
  if (what === 'choose') {
    if (at < 0) shown[0]?.focus();
    else active?.click();
    return;
  }
  const next = nextFocus(
    shown.map((node) => node.getBoundingClientRect()),
    at,
    what,
  );
  if (next !== undefined) shown[next]?.focus();
  else if (at < 0) shown[0]?.focus();
}

/** Moves focus between the page's tiles by keys and gamepads from now on. */
export function navigateTiles() {
  document.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || !onTiles()) return;
    const what = keyCommand(event);
    // Enter on a focused button is its own click; Escape closes a card's back (game-cards.ts).
    if (!what || what === 'choose' || what === 'back') return;
    event.preventDefault();
    move(what);
  });
  // Gamepads are read while one is connected, each frame.
  const pads = new PadNavigator(move);
  let seen = new Set<number>();
  let reading = false;
  const frame = (now: number) => {
    const connected = navigator.getGamepads().filter((pad) => pad !== null);
    const indices = new Set(connected.map((pad) => pad.index));
    for (const index of seen) if (!indices.has(index)) pads.update('device:' + index, undefined, now);
    seen = indices;
    for (const pad of connected) pads.update('device:' + pad.index, gamepadInput(pad), now);
    pads.tick(now);
    reading = connected.length > 0;
    if (reading) requestAnimationFrame(frame);
  };
  window.addEventListener('gamepadconnected', () => {
    if (reading) return;
    reading = true;
    requestAnimationFrame(frame);
  });
}
