// Zirbel as a static app of the host (packages/static/skalet.json): the library of the games bundled with it, played full
// screen in a sandboxed frame on this page, the TV and the player in one. It is a display of the host's controls from
// the moment it opens (controls.ts): phones join by its QR code or code and run the host's controller page, and this
// device's own gamepads take places as they are first pressed (own-pads.ts). The library moves with a remote's or a
// keyboard's arrows, Enter and Back, and with any controller's d-pad, A and B (the TV page's own focus, tv-focus.ts and
// tv-input.ts); in a game, nothing of Zirbel's shows but a toast as someone joins or leaves, and the phone card, compact
// until someone plays and then a phone button that opens it (panes.ts, phone-corner.ts). A game is an entry in the
// browser's history (?game=<id>): its Back comes back to the
// library, as Home on a controller does. A game for several on one screen asks first how many play here, and splits the
// screen into a pane each (pane-picker.ts, panes.ts); a game for several screens asks it in its room, which other
// screens join by its QR code or link before or while it plays (game-room.ts). ?game=<id> opens a game at once, and a
// link with a space in its hash joins another screen's room of it (multiplayer.ts). The library's Split screen asks how many panes, 2 to 4,
// each a library of its own whose player picks a game for it (split.ts): an entry in the history too, whose address
// keeps the panes' games (?split=4&p1=derby&p3=kattene-hopper) for a reload, and whose Back leaves every pane.
import { STANDARD_LAYOUT, standardPad } from '../web/standard-pad.ts';
import { nextFocus } from '../web/tv-focus.ts';
import { gamepadInput, keyCommand, PadNavigator, padInput, type Command } from '../web/tv-input.ts';
import { checkedSeats, openControls, seatPairing, type Display, type Pairing, type Seat } from './controls.ts';
import { placeOf, type CatalogGame } from './game-load.ts';
import { gameRoom, type Ready } from './game-room.ts';
import { together } from './multiplayer.ts';
import { ownPads } from './own-pads.ts';
import { panePicker } from './pane-picker.ts';
import { playScreen } from './panes.ts';
import { screenSeats } from './room-seats.ts';
import { addPlace } from './room.ts';
import { splitAsked, splitSearch, type PanePick } from './split-address.ts';
import { seatOfSource, splitScreen, type SplitScreen } from './split.ts';
import { seatReader } from './seat-input.ts';
import { byId, notice, renderLibrary, renderPairing, renderPlayers, toast } from './view.ts';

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
const say = (text: string) => {
  byId('error').textContent = text;
};

let display: Display | undefined;
let reader: ReturnType<typeof seatReader> | undefined;
let fromDisplay: Seat[] = [];
/** The seats as people see them, by the room's places where the game has a room. */
let seats: Seat[] = [];
/** The seats by this screen's places in its game's room, its seats' numbers (room-seats.ts). */
const places = screenSeats(
  () => display,
  () => fromDisplay,
  () => seats,
);
let seatsKey = '';
let pairing: Pairing | null | undefined;
let games: CatalogGame[] = [];
let playing: Awaited<ReturnType<typeof playScreen>> | undefined;
/** What asks how many play on this screen: the picker, or a game's room. */
let picker: { first: string; key(event: KeyboardEvent): boolean; remove(): void } | undefined;
let split: SplitScreen | undefined;
let starting = false;
/** Each game entered, so one left while it started is closed as it comes. */
let entered = 0;
/** Whether the game's entry in the history has the library's before it, which Back goes to. */
let fromLibrary = false;
/** The tile of the game shown, or being chosen, or of the split screen: it takes focus again as the library comes back. */
let current = '';
const inGame = () => !byId('game').hidden;
const sdk = fetch(root + 'runtime/game-sdk.js').then((response) => response.text());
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
  if (!playing && !split) return;
  const same = (a: Seat, b: Seat) => a.seat === b.seat && a.kind === b.kind && a.name === b.name;
  const left = before.filter((seat) => !seats.some((other) => same(seat, other)));
  const came = seats.filter((seat) => !before.some((other) => same(seat, other)));
  const last = came[came.length - 1] ?? left[left.length - 1];
  if (!last) return;
  if (!came.includes(last)) toast(last, 'left');
  else toast(last, 'connected');
}

/** The tiles that may take focus now: those shown, in the order they are drawn. */
const tiles = () =>
  [...document.querySelectorAll<HTMLElement>('[data-nav]')].filter((node) => node.offsetParent !== null);
function focus(key: string) {
  const shown = tiles();
  (
    shown.find((node) => node.dataset.key === key) ??
    shown.find((node) => !node.closest('.tools')) ??
    shown[0]
  )?.focus();
}
function command(what: Command) {
  if (playing || starting) return;
  if (what === 'back') {
    if (picker) leaveGame();
    return;
  }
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
 *  comes back (or as a game that couldn't start goes) is no new press. On a split screen, each moves through its own
 *  pane's library. */
const menus = new PadNavigator((what, source) => {
  if (split) split.command(what, seatOfSource(source, seats));
  else command(what);
});

/** Enters a game: a new entry in the history (push), or the one the browser is at (a link, Forward). A game for
 *  several on one screen asks how many play here first, and a game for several screens in its room. */
function start(game: CatalogGame, push: boolean) {
  if (playing || starting || picker || split) return;
  say('');
  if (push) history.pushState(null, '', location.pathname + '?game=' + encodeURIComponent(game.id) + location.hash);
  fromLibrary = push || fromLibrary;
  current = 'game:' + game.id;
  byId('library-view').hidden = true;
  byId('game').hidden = false;
  const most = game.screen?.players ?? 1;
  if (together(game))
    picker = gameRoom(byId('game'), game, {
      play(count, ready) {
        picker?.remove();
        picker = undefined;
        void run(game, count, ready);
      },
      say: notice,
      places: (list) => places.placed(list),
    });
  else if (most <= 1) {
    void run(game, 1);
    return;
  } else
    picker = panePicker(byId('game'), {
      title: game.title,
      most,
      orientation: game.screen?.orientation ?? 'landscape',
      pick(count) {
        picker?.remove();
        picker = undefined;
        void run(game, count);
      },
    });
  focus(picker.first);
}

/** Plays the game in count panes (ready: the room's member for P1's). */
async function run(game: CatalogGame, count: number, ready?: Ready) {
  starting = true;
  // Several here: keys used at a seat make the next phone a new player (one more place). One here: they share P1.
  const room = ready?.session.space.id;
  places.growBy(room && count > 1 ? () => addPlace(room, game.maxPlayers) : undefined);
  const turn = ++entered;
  call((shown) => shown.layout({ ...STANDARD_LAYOUT, title: game.title.slice(0, 200) }));
  try {
    const started = await playScreen(byId('game-view'), count, {
      game,
      place: placeOf(root, game),
      sdk: await sdk,
      call: (what) => call((shown) => what(places.controls(shown))),
      seats: places.own,
      gamepadOf: (seat) => pads.gamepadOf(seat),
      learn: (layout) => reader?.learn(layout),
      say,
      ...(ready ? { ready } : {}),
      pairing: (seat) => {
        const shown = places.pairing(seat);
        return shown ? { link: shown.link, code: shown.code } : undefined;
      },
      numbered: (seat) => places.place(seat),
      ...(count > 1 ? { used: (seat: number) => places.keysPlay(seat) } : {}),
    });
    // Left while it started: it goes at once.
    if (turn !== entered) return started.close(REMOTE_LAYOUT);
    playing = started;
    playing.frame.focus();
  } catch (reason) {
    if (turn === entered) leaveGame('The game could not start: ' + String((reason as Error)?.message ?? reason));
  } finally {
    if (turn === entered) starting = false;
  }
}

/** Opens the split screen: a new entry in the history (push), or the one the browser is at. Without a count, it asks
 *  how many panes first. */
function openSplit(push: boolean, count?: number, picks: readonly PanePick[] = []) {
  if (playing || starting || picker || split) return;
  say('');
  if (push) history.pushState(null, '', location.pathname + '?split' + location.hash);
  fromLibrary = push || fromLibrary;
  current = 'split';
  byId('library-view').hidden = true;
  byId('game').hidden = false;
  if (count) {
    void enterSplit(count, picks);
    return;
  }
  picker = panePicker(byId('game'), {
    title: 'Split screen',
    least: 2,
    most: 4,
    orientation: 'landscape',
    pick(count) {
      picker?.remove();
      picker = undefined;
      history.replaceState(null, '', location.pathname + splitSearch(count, []) + location.hash);
      void enterSplit(count, []);
    },
  });
  focus(picker.first);
}

/** Splits the screen into count panes, which play picks. */
async function enterSplit(count: number, picks: readonly PanePick[]) {
  starting = true;
  const turn = ++entered;
  try {
    const code = await sdk;
    if (turn !== entered) return;
    call((controls) => controls.layout(REMOTE_LAYOUT));
    split = splitScreen(
      byId('game-view'),
      count,
      {
        sdk: code,
        call,
        seats: () => seats,
        gamepadOf: (seat) => pads.gamepadOf(seat),
        learn: (layout) => reader?.learn(layout),
        games,
        place: (game) => placeOf(root, game),
        pairing: (seat) => {
          const shown = display && seatPairing(display, seat);
          return shown ? { link: shown.link, code: shown.code } : undefined;
        },
        remote: REMOTE_LAYOUT,
        changed: (games) => {
          if (split || turn === entered)
            history.replaceState(null, '', location.pathname + splitSearch(count, games) + location.hash);
        },
      },
      picks,
    );
  } catch (reason) {
    if (turn === entered) leaveGame('The split screen could not open: ' + String((reason as Error)?.message ?? reason));
  } finally {
    if (turn === entered) starting = false;
  }
}

/** Leaves the game as the browser's Back does: back to the library's entry, or where there is none, to the library in
 *  this one. said: what to say there. */
function leaveGame(said = '') {
  if (fromLibrary) {
    leaving = said;
    history.back();
    return;
  }
  history.replaceState(null, '', location.pathname);
  leave(said);
}
let leaving = '';

/** Back to the library. What the game said goes with it: the library never shows a game's words as its own. */
function leave(said = '') {
  const tile = current;
  current = '';
  entered += 1;
  starting = false;
  fromLibrary = false;
  picker?.remove();
  picker = undefined;
  playing?.close(REMOTE_LAYOUT);
  playing = undefined;
  split?.close(REMOTE_LAYOUT);
  split = undefined;
  places.placed([]);
  places.keysDone();
  call((controls) => controls.layout(REMOTE_LAYOUT));
  say(said);
  byId('game').hidden = true;
  byId('library-view').hidden = false;
  showSeats();
  focus(tile);
}

// The browser's Back and Forward: to the library's entry from a game's or the split screen's, or to one again.
addEventListener('popstate', () => {
  const search = new URLSearchParams(location.search);
  if (search.has('split')) {
    if (!inGame()) {
      fromLibrary = true;
      const { count, picks } = splitAsked(search);
      openSplit(false, count, picks);
    }
    return;
  }
  const id = search.get('game');
  const game = games.find((item) => item.id === id);
  if (game) {
    if (!inGame()) {
      fromLibrary = true;
      start(game, false);
    }
    return;
  }
  const said = leaving;
  leaving = '';
  if (inGame()) leave(said);
  else if (said) say(said);
});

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
  seats = places.shown(pads.seats(fromDisplay));
  const key = JSON.stringify(seats) + places.key();
  if (key !== seatsKey) {
    seatsKey = key;
    showSeats(before);
    playing?.seatsChanged();
    split?.seatsChanged();
  }
  const input = reader?.read(seats);
  /** The controllers whose Home was pressed this frame. */
  const homes: string[] = [];
  for (const pad of gamepads) {
    const down = pad.mapping === 'standard' && Boolean(pad.buttons[HOME]?.pressed);
    if (homePressed('device:' + pad.index, down)) homes.push('device:' + pad.index);
  }
  for (const item of input ?? [])
    if (homePressed('seat:' + item.place, (item.s.home ?? 0) > 0 || item.p?.home !== undefined))
      homes.push('seat:' + item.place);
  if (input) {
    playing?.input(places.input(input));
    split?.input(input);
  }
  // Home leaves the game; on a split screen, it brings its controller's pane back to its library.
  if (homes.length && split) for (const source of homes) split.home(seatOfSource(source, seats));
  else if (homes.length && inGame()) leaveGame();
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
  // A game's keys are the game's: the browser's Back leaves it. Where the page holds the focus instead of the game's
  // frame (nothing in focus, as a TV's browser may leave it), a d-pad's arrow or OK reaches the phone button, or else
  // the game.
  if (playing && document.activeElement === document.body) {
    const what = keyCommand(event);
    if (what && what !== 'back') {
      event.preventDefault();
      (playing.button() ?? playing.frame).focus();
    }
    return;
  }
  // On a split screen, the page hears the keys of a pane's library: they move in the focused pane's, and Back leaves.
  if (split) {
    if (split.key(event)) event.preventDefault();
    else if (keyCommand(event) === 'back') {
      event.preventDefault();
      leaveGame();
    }
    return;
  }
  if (playing || starting) return;
  if (picker?.key(event)) {
    event.preventDefault();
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
byId('split').addEventListener('click', () => openSplit(true));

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
    // A phone the display seated elsewhere, in a room: to this screen's place free.
    places.moved();
  });
  opened.on('pairing', (next) => {
    pairing = next;
    void renderPairing(pairing, seats.length === 0);
    playing?.pairingChanged();
    split?.pairingChanged();
  });
  // In a game (or one starting), the standard pad and the layouts the game set, which went before the display was here;
  // on a split screen, each pane's.
  const game = playing || (starting && current !== 'split');
  call((controls) => controls.layout(game ? { ...STANDARD_LAYOUT } : REMOTE_LAYOUT));
  playing?.again();
  split?.again();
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
  renderLibrary(games, (game) => start(game, true));
  byId('split').hidden = !games.some((game) => game.split !== false);
  const search = new URLSearchParams(location.search);
  const game = games.find((item) => item.id === search.get('game'));
  if (search.has('split')) {
    const { count, picks } = splitAsked(search);
    openSplit(false, count, picks);
  } else if (game) start(game, false);
  else focus('');
  requestAnimationFrame(frame);
}
void boot();
