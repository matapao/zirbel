// A game for several screens as it starts on this one (app.ts): its room (room.ts) beside the question of how many play
// on this screen (pane-picker.ts), drawn by room-view.ts. The room is the game's session: this screen joins it with its
// first pane's member at once (multiplayer.ts), opening it, or by the link it came with, or, as the page loads again,
// going back to the room it was in, whose member the host still holds a while (a room closes as its last member
// leaves). Alone, a choice of how many play here starts the game at once, as it did before there were
// rooms; once another screen is in, a choice says how many play here, and Screen 1's Start starts the game on every
// screen in the room. A screen that comes once the game started starts at once with its choice. The room's places
// this screen has are its seats' numbers from the moment it is in the room (places, app.ts). Where the host has no
// Spaces, it is the question alone; where it refuses a space, the game plays on this screen alone, and says so.
import { joinSession, sessionOf } from './multiplayer.ts';
import type { CatalogGame } from './game-load.ts';
import { panePicker } from './pane-picker.ts';
import { phoneDisplay } from './phone-corner.ts';
import { gameFrame, sessionIn, type RoomSession } from './play.ts';
import { chooseCount, placesIf, roomNow, startRoom, watchRoom } from './room.ts';
import { roomPanel } from './room-view.ts';

/** The room's member a game plays its first pane in, with the frame it shares its space with. */
export type Ready = { session: RoomSession; frame: HTMLIFrameElement };
/** The line for a game that plays alone as the host refused it a space. */
const ALONE = 'Other screens can’t join right now.';

/** The tab's last room for each game, which a page loaded again goes back to: in this tab alone, and only its link. */
const KEPT = 'zirbel.room.';
function kept(id: string) {
  try {
    return sessionStorage.getItem(KEPT + id) ?? undefined;
  } catch {
    return undefined;
  }
}
function keep(id: string, link: string) {
  try {
    sessionStorage.setItem(KEPT + id, link);
  } catch {
    // no storage: the next start opens another
  }
}

/** Asks in view how many play game on this screen, in its room where there is one; play hears the count and the room's
 *  member for the first pane (none: the game finds its own session, as without rooms), say a line for the screen, and
 *  places this screen's places in the room as they change (none: no room, and its seat k is P(k)). */
export function gameRoom(
  view: HTMLElement,
  game: CatalogGame,
  options: { play(count: number, ready?: Ready): void; say(text: string): void; places(places: number[]): void },
) {
  const most = game.screen?.players ?? 1;
  const phone = phoneDisplay && game.screen?.phonePlayers === 1;
  /** How many play here: one until this screen chooses. */
  let count = 1;
  /** joining: the room is being joined; room: it is; none: no room (no Spaces, or refused); played: the game took it. */
  let phase: 'joining' | 'room' | 'none' | 'played' = 'joining';
  /** A count chosen while the room was being joined. */
  let waiting: number | undefined;
  let ready: Ready | undefined;
  let unwatch = () => {};

  const panel = roomPanel({ title: game.title, most: game.maxPlayers, phone, start: begin });
  const picker = panePicker(view, {
    title: game.title,
    most,
    orientation: game.screen?.orientation ?? 'landscape',
    side: panel.panel,
    foot: panel.foot,
    pick: chose,
  });
  const box = view.lastElementChild as HTMLElement;
  box.classList.add('room', 'joining');
  if (phone) {
    box.classList.add('phone-room');
    picker.help('One player on this phone');
  }

  /** Plays the game: the room's member goes with it. */
  function go(chosen: number) {
    if (phase === 'played') return;
    const given = phase === 'room' ? ready : undefined;
    phase = 'played';
    unwatch();
    if (given) startRoom(given.session.space.id, false);
    // The places it starts with stay its own as it plays.
    options.places(ownPlaces(given));
    options.play(chosen, given);
  }
  /** Start: the game starts here, and from Screen 1 before it started, on every screen in the room. */
  function begin() {
    const id = ready?.session.space.id;
    const now = id ? roomNow(id) : undefined;
    if (id && now && !now.started && now.first) startRoom(id, true);
    go(count);
  }
  function chose(chosen: number) {
    count = chosen;
    if (phase === 'joining') waiting = chosen;
    if (phase === 'none') go(chosen);
    if (phase !== 'room' || !ready) return;
    const id = ready.session.space.id;
    chooseCount(id, chosen);
    const now = roomNow(id);
    // Alone the choice starts the game, as it does once the game started.
    if (!now || now.started || now.screens.length < 2) return begin();
    draw();
    if (now.first) focusOn('room:start');
  }

  const focusOn = (key: string) => view.querySelector<HTMLElement>(`[data-key="${key}"]`)?.focus();
  /** This screen's places in the room of given, now. */
  function ownPlaces(given: Ready | undefined) {
    const now = given && roomNow(given.session.space.id);
    return now?.screens.find((screen) => screen.ours)?.places ?? [];
  }
  function draw() {
    const id = ready?.session.space.id;
    const now = id ? roomNow(id) : undefined;
    box.classList.toggle('joining', phase === 'joining');
    box.classList.toggle('alone', phase === 'none');
    options.places(phase === 'room' ? ownPlaces(ready) : []);
    if (!now) return panel.draw(undefined, phase === 'joining' ? 'Opening the room…' : '', undefined);
    const others = now.screens.length > 1;
    const free = game.maxPlayers - now.screens.reduce((sum, screen) => sum + (screen.ours ? 0 : screen.count), 0);
    picker.limit(free);
    // Its panes as they would be, by the places they would have: Screen 2's P2 and P3.
    picker.places((chosen) => placesIf(id!, chosen));
    // More than the places left: as many as are left.
    if (!now.started && count > Math.max(1, free)) {
      count = Math.max(1, free);
      chooseCount(id!, count);
    }
    picker.mark(others && !now.started ? count : undefined);
    let text = phone ? '' : 'Others can join from another screen before you start.';
    let button: string | undefined;
    if (now.started) {
      text = phone ? 'The game has started.' : 'The game is on: choose how many play here to join it.';
      if (most === 1) button = phone ? 'Join game' : 'Play';
    } else if (!now.first) text = phone ? 'Waiting for Screen 1 to start.' : 'Screen 1 starts the game.';
    else if (others) {
      text = 'Start when every screen is in.';
      button = phone ? 'Start game' : 'Start';
    } else if (most === 1) button = phone ? 'Play here' : 'Start';
    panel.draw(now, text, button);
    if (!phone)
      picker.help(
        now.started || !others
          ? '←→ choose · A or Enter starts · Back leaves'
          : '←→ choose · A or Enter picks · Back leaves',
      );
    // The focus stays where it may: on what shows.
    const active = document.activeElement as HTMLElement | null;
    if (!active || active === document.body || !box.contains(active) || active.offsetParent === null) {
      if (button) focusOn('room:start');
      else if (phone) focusOn('room:copy');
      else focusOn('panes:' + Math.min(count, Math.max(1, free)));
    }
  }

  void (async () => {
    const joined = await joinSession(game, { name: 'P1', again: kept(game.id) }).catch(() => undefined);
    if (phase !== 'joining') return joined && sessionOf(game, joined).end();
    if (!joined?.link) {
      // No room: the game finds its session as it starts (a space in the page, where the host refused one).
      if (joined) sessionOf(game, joined).end();
      phase = 'none';
      if (joined?.refused) options.say(ALONE);
      draw();
      if (waiting !== undefined || most === 1) return go(waiting ?? 1);
      return focusOn('panes:1');
    }
    keep(game.id, joined.link);
    const session = sessionIn(game, joined, false);
    const frame = gameFrame(game);
    session.bridge(frame);
    ready = { session, frame };
    phase = 'room';
    unwatch = watchRoom(session.space.id, (start) => {
      if (start && phase === 'room') go(count);
      else if (phase === 'room') draw();
    });
    void panel.door.show(joined.invite);
    draw();
    if (waiting !== undefined) chose(waiting);
  })();
  draw();

  return {
    /** The choice that takes focus first: one pane (a game for several screens plays several on one pane too, and
     *  more screens join it), or Start where there is no choice. */
    first: most > 1 ? 'panes:1' : 'room:start',
    key: (event: KeyboardEvent) => picker.key(event),
    /** The room goes: its member leaves, unless the game took it. */
    remove() {
      if (phase !== 'played') ready?.session.end();
      phase = 'played';
      unwatch();
      picker.remove();
    },
  };
}
