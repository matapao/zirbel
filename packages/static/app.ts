// Zirbel as a static app of the host (packages/static/skalet.json): the library of the games bundled with it, played full
// screen in a sandboxed frame on this page, the TV and the player in one. It is a display of the host's controls from
// the moment it opens (controls.ts): phones join by its QR code or code and run the host's controller page, and this
// device's own gamepads take places as they are first pressed (own-pads.ts). The library moves with a remote's or a
// keyboard's arrows, Enter and Back, and with any controller's d-pad, A and B (the TV page's own focus, tv-focus.ts and
// tv-input.ts); in a game, nothing of Zirbel's shows but a toast as someone joins or leaves, and Home on a controller,
// or Escape that the game leaves alone, comes back. ?game=<id> opens a game at once, and a link with a space in its hash
// joins another screen's session of it (multiplayer.ts).
import { STANDARD_LAYOUT, standardPad } from '../web/standard-pad.ts';
import { nextFocus } from '../web/tv-focus.ts';
import { gamepadInput, keyCommand, PadNavigator, padInput, type Command } from '../web/tv-input.ts';
import { checkedSeats, openControls, type Display, type Pairing, type Seat } from './controls.ts';
import type { CatalogGame, Place } from './game-load.ts';
import { ownPads } from './own-pads.ts';
import { playGame } from './play.ts';
import { seatReader } from './seat-input.ts';
import { byId, renderInvite, renderLibrary, renderPairing, renderPlayers, toast } from './view.ts';

/** What phones show outside a game: a remote. */
const REMOTE_LAYOUT = {
  title: 'Zirbel',
  left: [{ type: 'dpad', id: 'dpad', axes: 'xy' }],
  right: [
    { type: 'button', id: 'b', label: 'Back', size: 'm' },
    { type: 'button', id: 'a', label: 'OK', size: 'l', color: 'accent' },
  ],
};
/** The standard gamepad's centre button: on a gamepad of another layout, button 16 is any button, the game's. */
const HOME = 16;

const root = new URL('.', location.href).href;
const runtime = root + 'runtime/';
async function read(url: string) {
  const response = await fetch(url, { credentials: 'same-origin' });
  if (!response.ok) throw new Error('Could not read ' + url + ' (' + response.status + ').');
  return new Uint8Array(await response.arrayBuffer());
}
const say = (text: string) => {
  byId('error').textContent = text;
};

let display: Display | undefined;
let reader: ReturnType<typeof seatReader> | undefined;
let fromDisplay: Seat[] = [];
let seats: Seat[] = [];
let seatsKey = '';
let pairing: Pairing | null | undefined;
let games: CatalogGame[] = [];
let playing: Awaited<ReturnType<typeof playGame>> | undefined;
let starting = false;
const sdk = fetch(runtime + 'game-sdk.js').then((response) => response.text());
const pads = ownPads(() => display);

const call = (what: (shown: Display) => void) => {
  try {
    if (display) what(display);
  } catch (reason) {
    console.warn('Zirbel: the controls refused that', reason);
  }
};

/** The players and the pairing as the seats are now; in a game, a toast for whoever came or went. */
function showSeats(before: readonly Seat[] = seats) {
  renderPlayers(seats);
  void renderPairing(pairing, seats.length === 0);
  if (!playing) return;
  const same = (a: Seat, b: Seat) => a.seat === b.seat && a.kind === b.kind && a.name === b.name;
  const left = before.filter((seat) => !seats.some((other) => same(seat, other)));
  const came = seats.filter((seat) => !before.some((other) => same(seat, other)));
  const last = came[came.length - 1] ?? left[left.length - 1];
  if (last) toast(last, came.includes(last) ? 'joined' : 'left');
}

/** The tiles that may take focus now: those shown, in the order they are drawn. */
const tiles = () =>
  [...document.querySelectorAll<HTMLElement>('[data-nav]')].filter((node) => node.offsetParent !== null);
function focus(key: string) {
  const shown = tiles();
  (shown.find((node) => node.dataset.key === key) ?? shown.find((node) => node.id !== 'full') ?? shown[0])?.focus();
}
function command(what: Command) {
  if (playing || starting || what === 'back') return;
  const shown = tiles();
  const active = document.activeElement as HTMLElement | null;
  const at = active ? shown.indexOf(active) : -1;
  if (what === 'choose') {
    if (at < 0) focus('');
    else active?.click();
    return;
  }
  const next = nextFocus(
    shown.map((node) => node.getBoundingClientRect()),
    at,
    what,
  );
  if (next !== undefined) shown[next]?.focus();
  else if (at < 0) focus('');
}
/** Every controller, in every frame: in a game too, where it moves nothing (command), so what is held as the library
 *  comes back (or as a game that couldn't start goes) is no new press. */
const menus = new PadNavigator(command);

async function start(game: CatalogGame) {
  if (playing || starting) return;
  starting = true;
  say('');
  byId('library-view').hidden = true;
  byId('game').hidden = false;
  history.replaceState(null, '', location.pathname + '?game=' + encodeURIComponent(game.id) + location.hash);
  call((shown) => shown.layout({ ...STANDARD_LAYOUT, title: game.title.slice(0, 200) }));
  try {
    const base = root + 'games/' + encodeURIComponent(game.id) + '/';
    const place: Place = { base, runtime, origin: location.origin, read };
    playing = await playGame(byId('game-view'), {
      game,
      place,
      sdk: await sdk,
      call,
      seats: () => seats,
      gamepadOf: (seat) => pads.gamepadOf(seat),
      learn: (layout) => reader?.learn(layout),
      say,
      leave,
    });
    void renderInvite(playing.invite);
    playing.frame.focus();
  } catch (reason) {
    leave();
    say('The game could not start: ' + String((reason as Error)?.message ?? reason));
  } finally {
    starting = false;
  }
}

/** Back to the library. What the game said goes with it: the library never shows a game's words as its own. */
function leave() {
  const game = new URLSearchParams(location.search).get('game');
  playing?.close(REMOTE_LAYOUT);
  playing = undefined;
  say('');
  void renderInvite(undefined);
  history.replaceState(null, '', location.pathname);
  byId('game').hidden = true;
  byId('library-view').hidden = false;
  showSeats();
  focus(game ? 'game:' + game : '');
}

// Each frame: the controls' input, the device's own gamepads, and the places as they are now.
const homeHeld = new Map<string, boolean>();
const homePressed = (source: string, down: boolean) => {
  const was = homeHeld.get(source) ?? false;
  homeHeld.set(source, down);
  return down && !was;
};
let phonesSeen = new Set<number>();
let devicesSeen = new Set<number>();
function frame(now: number) {
  try {
    display?.update();
  } catch (reason) {
    console.warn('Zirbel: the controls failed to update', reason);
  }
  const gamepads = pads.poll();
  const before = seats;
  seats = pads.seats(fromDisplay);
  const key = JSON.stringify(seats);
  if (key !== seatsKey) {
    seatsKey = key;
    showSeats(before);
    playing?.seatsChanged();
  }
  const input = reader?.read(seats);
  let home = false;
  for (const pad of gamepads) {
    const down = pad.mapping === 'standard' && Boolean(pad.buttons[HOME]?.pressed);
    home = homePressed('device:' + pad.index, down) || home;
  }
  for (const item of input ?? [])
    home = homePressed('seat:' + item.place, (item.s.home ?? 0) > 0 || item.p?.home !== undefined) || home;
  if (playing) {
    if (input) playing.input(input);
    if (home) leave();
  }
  if (input) {
    const seen = new Set(input.map((item) => item.place));
    for (const place of phonesSeen) if (!seen.has(place)) menus.update('seat:' + place, undefined, now);
    phonesSeen = seen;
    for (const item of input) menus.update('seat:' + item.place, padInput(standardPad(item.s, item.p)), now);
  }
  // A gamepad that went holds nothing: a direction it held doesn't go on repeating.
  const devices = new Set(gamepads.map((pad) => pad.index));
  for (const index of devicesSeen) if (!devices.has(index)) menus.update('device:' + index, undefined, now);
  devicesSeen = devices;
  for (const pad of gamepads) menus.update('device:' + pad.index, gamepadInput(pad), now);
  menus.tick(now);
  requestAnimationFrame(frame);
}

document.addEventListener('keydown', (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (playing) {
    if (event.key === 'Escape') leave();
    return;
  }
  const what = keyCommand(event);
  if (!what) return;
  // A focused button takes Enter as a click of its own, which counts as the person's gesture (full screen needs one).
  if (what === 'choose' && document.activeElement instanceof HTMLButtonElement) return;
  event.preventDefault();
  command(what);
});
const full = () => {
  if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  else void document.documentElement.requestFullscreen().catch(() => say('Press Enter, click or tap for full screen.'));
};
byId('full').hidden = !document.fullscreenEnabled;
byId('full').addEventListener('click', full);

/** The controls' session, opened as the page opens. The display keeps one: when the host ends it, its pairing goes,
 *  and a moment later it opens another with a new pairing, and sends it the layouts, pictures and theme again. Where it
 *  can't open at all (the host is busy), the page tries again a while later; where the host has none, never. */
let retry = 5000;
async function connect() {
  const opened = await openControls('TV');
  if (opened === 'none') return;
  if (!opened) {
    setTimeout(() => void connect(), retry);
    retry = Math.min(60_000, retry * 2);
    return;
  }
  display = opened;
  reader = seatReader(opened);
  fromDisplay = checkedSeats(opened.seats);
  pairing = opened.pairing;
  void renderPairing(pairing, seats.length === 0);
  opened.on('seats', (next) => {
    fromDisplay = checkedSeats(next);
  });
  opened.on('pairing', (next) => {
    pairing = next;
    void renderPairing(pairing, seats.length === 0);
  });
  // In a game (or one starting), the standard pad and the layouts the game set, which went before the display was here.
  call((controls) => controls.layout(playing || starting ? { ...STANDARD_LAYOUT } : REMOTE_LAYOUT));
  playing?.again();
}

async function boot() {
  showSeats();
  void connect();
  try {
    const catalog = (await (await fetch(root + 'games/catalog.json')).json()) as { games?: CatalogGame[] };
    games = Array.isArray(catalog.games) ? catalog.games : [];
  } catch {
    say('The library could not be read.');
  }
  renderLibrary(games, (game) => void start(game));
  const asked = new URLSearchParams(location.search).get('game');
  const game = games.find((item) => item.id === asked);
  if (game) void start(game);
  else focus('');
  requestAnimationFrame(frame);
}
void boot();
