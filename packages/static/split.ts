// Split screen from the library: the screen in 2 to 4 panes with hairlines between them (pane-grid.ts), pane k P(k)'s.
// Each pane is a library of its own (pane-library.ts), with a QR code for its seat while nobody holds it, from which
// whoever holds the pane picks a game; then that game plays in the pane, its own frame and its own instance, as a pane of
// panes.ts plays: the controller at seat k is the frame's place 0, and what the game asks of its controllers (its
// layouts) goes to seat k's alone. Any game a pane may play does, a game for one too, and a net game opens a session of
// its own; where another pane plays a game for several already, in a session it can join, the pane asks first whether to
// join that pane's (focused) or start a new one, and one joining is another member of that session (multiplayer.ts,
// asAnother). A game's theme for the phones stays out of a split screen: the host's controls have one theme for every
// phone, and each pane's phone shows its own game. Panes play on as one goes back to its library: Home on its
// controller, or the pane's own back button. The screen's keyboard and mouse act on the focused pane, P1's at first,
// which a click or a key in a pane makes it; only that pane is heard (game-mute.ts, zirbel.sound). A pane nobody holds
// plays under its phone card until the screen plays in it (a game the screen picked, it plays in already); the pane's
// phone button shows the card again. The screen's remote (its arrows, OK and Back) moves through the focused pane's
// library, and past its edge into the next pane that way: into its library, or where it plays, into its menu
// (pane-menu.ts: Play, its games, its phone card), since a game's keys are the game's once Play gives them to it; a
// speaker marks the pane that is heard. A game's screen.split may say in how many panes it plays at once (a heavy game). The address keeps the
// arrangement (?split=4&p1=derby&p2=derby@1, through changed, split-address.ts), and the tab keeps each pane's session,
// which the pane joins again as the page loads again, rather than open another (the host lets a guest have only a few
// open).
import { STANDARD_LAYOUT } from '../web/standard-pad.ts';
import { phoneCard, phoneOutline, type Shown } from '../web/phone-card.ts';
import type { PlaceInput } from '../web/game-controls.ts';
import { keyCommand, type Command } from '../web/tv-input.ts';
import type { Seat } from './controls.ts';
import type { CatalogGame, Place } from './game-load.ts';
import { paneGrid, placeCells } from './pane-grid.ts';
import { hasSpaces, together } from './multiplayer.ts';
import { OWN } from './own-pads.ts';
import { paneLibrary } from './pane-library.ts';
import { paneMenu, paneToward } from './pane-menu.ts';
import type { PanePick } from './split-address.ts';
import { seatContext } from './panes.ts';
import { playGame, type Context } from './play.ts';

type Playing = Awaited<ReturnType<typeof playGame>>;
export type SplitContext = Pick<Context, 'sdk' | 'call' | 'seats' | 'gamepadOf' | 'learn'> & {
  /** Every game of the library: a pane lists those that play in a pane. */
  games: readonly CatalogGame[];
  place(game: CatalogGame): Place;
  /** The link for a seat's phone; none without the host's controls. */
  pairing(seat: number): Shown | undefined;
  /** What a seat's phone shows while its pane is a library: a remote. */
  remote: object;
  /** The games the panes play changed (none where a pane is a library), and who joined whose: the address keeps them. */
  changed(picks: readonly PanePick[]): void;
};
/** A session of a game for several, which the panes that play it in may share: its link, once the first pane has it,
 *  and whether that pane has it yet (settled; a session without a link plays alone). */
type Session = { link: Promise<string | undefined>; known?: string | undefined; settled?: boolean };
/** Each pane's session as this tab keeps it, for the page loaded again: its game, and its space's link. */
const KEPT = 'zirbel.split.p';
function kept(seat: number, id: string) {
  try {
    const value = JSON.parse(sessionStorage.getItem(KEPT + seat) ?? 'null') as { id?: unknown; link?: unknown } | null;
    return value?.id === id && typeof value.link === 'string' ? value.link : undefined;
  } catch {
    return undefined;
  }
}
function keep(seat: number, value?: { id: string; link: string }) {
  try {
    if (value) sessionStorage.setItem(KEPT + seat, JSON.stringify(value));
    else sessionStorage.removeItem(KEPT + seat);
  } catch {
    // no storage: a page loaded again opens its sessions anew
  }
}
/** A new session, whose first pane tells its link as its game has it (none, where it has none). */
function newSession() {
  let tell: (link: string | undefined) => void = () => {};
  const session: Session = { link: new Promise((done) => (tell = done)) };
  void session.link.then((link) => {
    session.known = link;
    session.settled = true;
  });
  return { session, told: (link: string | undefined) => tell(link) };
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** A button of a pane's, over its game: the pointer's, which leaves the focus where it was. */
function paneButton(className: string, label: string) {
  const button = el('button', className);
  button.type = 'button';
  button.setAttribute('aria-label', label);
  button.title = label.replace(/^P\d+: /, '');
  button.addEventListener('mousedown', (event) => event.preventDefault());
  return button;
}

/** Splits view into count panes, which play the games picked (P1's first, each alone or in an earlier pane's session)
 *  and show their libraries otherwise. */
export function splitScreen(view: HTMLElement, count: number, split: SplitContext, picks: readonly PanePick[] = []) {
  const playable = split.games.filter((game) => game.split !== false);
  const grid = el('div', 'panes split');
  grid.dataset.count = String(count);
  let focused = 0;

  const panes = Array.from({ length: count }, (_, at) => {
    const seat = at + 1;
    const element = el('div', 'pane');
    element.dataset.place = String(seat);
    const library = paneLibrary(element, {
      place: seat,
      games: playable,
      pick: (game, own) => void pick(pane, game, own),
    });
    // A pane nobody holds plays under its card until the screen plays in it.
    const card = phoneCard({ size: 'pane', place: seat });
    const cover = el('div', 'pane-cover');
    cover.append(card.element);
    card.element.addEventListener('click', () => {
      pane.playing?.frame.focus();
      used(pane);
    });
    // Back to the pane's library, and its card again, by pointer: the game's keys stay the game's.
    const back = paneButton('pane-back', 'P' + seat + ': back to the games');
    back.textContent = '‹';
    back.addEventListener('click', () => stop(pane));
    const phone = paneButton('pane-phone', 'P' + seat + ': play with your phone');
    phone.append(phoneOutline());
    phone.addEventListener('click', () => {
      pane.asked = !pane.asked;
      draw();
    });
    // The pane's menu for the screen's remote, and its speaker.
    const menu = paneMenu(seat, {
      play() {
        if (!pane.playing) return;
        pane.playing.frame.focus();
        used(pane);
      },
      games: () => stop(pane),
      // The card over the game goes, or comes, as the phone button's does.
      phone() {
        const shown = pane.cover.classList.contains('shown');
        pane.ours = true;
        pane.asked = !shown;
        draw();
      },
    });
    const said = el('p', 'pane-error');
    said.setAttribute('role', 'alert');
    element.append(cover, back, phone, ...menu.elements, said);
    // A press in the pane's library gives the pane the screen's focus (a press in its game comes as zirbel.used).
    element.addEventListener('pointerdown', () => focus(at, false), true);
    const pane = {
      at,
      seat,
      element,
      library,
      card,
      cover,
      back,
      phone,
      menu,
      said,
      game: undefined as CatalogGame | undefined,
      playing: undefined as Playing | undefined,
      /** The session of a game for several it plays, its own or another pane's. */
      session: undefined as Session | undefined,
      /** Each game started, so one left while it started is closed as it comes. */
      turn: 0,
      /** Whether the screen played in the pane's game. */
      ours: false,
      /** Whether the pane's phone button asked for its card. */
      asked: false,
    };
    return pane;
  });
  type Pane = (typeof panes)[number];
  grid.append(...panes.map((pane) => pane.element));
  view.append(grid);
  const lay = () =>
    placeCells(
      grid,
      panes.map((pane) => pane.element),
      paneGrid(count, view.clientWidth, view.clientHeight),
    );
  lay();
  addEventListener('resize', lay);

  const holderOf = (seat: number) => split.seats().find((item) => item.seat === seat);
  /** The first pane in pane's session, where that is another: the pane it joined, for the address. */
  const hostOf = (session: Session) => panes.find((other) => other.game && other.session === session);
  const changed = () =>
    split.changed(
      panes.map((pane) => {
        if (!pane.game) return undefined;
        const host = pane.session && hostOf(pane.session);
        return { id: pane.game.id, ...(host && host !== pane ? { joins: host.seat } : {}) };
      }),
    );
  /** Each pane as it is now: its library or its game, its card, and which one has the screen's focus. */
  function draw() {
    for (const pane of panes) {
      const holder = holderOf(pane.seat);
      const link = holder ? undefined : split.pairing(pane.seat);
      pane.library.show(!pane.game);
      pane.library.held(Boolean(holder), link);
      pane.back.hidden = !pane.game;
      pane.phone.hidden = !pane.playing || !link || !pane.ours;
      pane.phone.setAttribute('aria-expanded', String(!pane.phone.hidden && pane.asked));
      const carded = Boolean(pane.playing && link && (!pane.ours || pane.asked));
      pane.cover.classList.toggle('shown', carded);
      // A pane's card has no code: one typed at the door takes the next free seat, not the pane's.
      if (carded && link) void pane.card.show({ link: link.link });
      else pane.card.hide();
      pane.element.classList.toggle('focused', pane.at === focused);
      pane.menu.draw({
        game: Boolean(pane.game),
        playing: Boolean(pane.playing),
        link: Boolean(link),
        carded,
        heard: Boolean(pane.playing) && pane.at === focused,
      });
    }
  }

  /** Gives pane at the screen's focus: its game alone is heard, and with dom, the page's focus goes into it. */
  function focus(at: number, dom: boolean) {
    focused = at;
    for (const pane of panes) pane.playing?.hear(pane.at === focused);
    draw();
    const pane = panes[at];
    if (!dom || !pane) return;
    if (pane.playing) pane.playing.frame.focus();
    else if (!pane.game) pane.library.focus();
  }

  /** The screen's remote comes into pane: the pane has the screen's focus, and the page's goes to its library, or where
   *  it plays (or starts), to its menu. */
  function enter(pane: Pane | undefined) {
    if (!pane) return;
    focus(pane.at, false);
    if (pane.game) pane.menu.focus();
    else pane.library.focus();
  }
  /** The screen's remote past the edge of pane's library or menu, from element there: on into the next pane that way. */
  function onward(pane: Pane, from: Element, what: Command) {
    const next = paneToward(
      panes.map((other) => other.element),
      pane.at,
      from,
      what,
    );
    if (next !== undefined) enter(panes[next]);
  }

  /** The most panes that play game at once: its screen.split's number, or every pane. */
  const most = (game: CatalogGame) => (typeof game.split === 'number' ? game.split : count);
  /** Whether as many other panes as may play game play it already: then pane says so, and plays nothing. */
  function full(pane: Pane, game: CatalogGame) {
    const cap = most(game);
    if (panes.filter((other) => other !== pane && other.game === game).length < cap) return false;
    pane.library.say(
      (cap === 1 ? 'Only one pane at a time plays ' : 'Only ' + cap + ' panes at a time play ') + game.title + '.',
    );
    return true;
  }

  /** The screen's own key, click or tap in a pane's game: the pane has its focus, and its card goes. */
  function used(pane: Pane) {
    pane.ours = true;
    pane.asked = false;
    if (focused !== pane.at) focus(pane.at, false);
    else draw();
  }

  /** What a pane's game asks of its controllers, as its seat's, but a theme, which would be every phone's. */
  const seated = (pane: Pane) => {
    const own = seatContext(split, pane.seat);
    return {
      ...own,
      call: (what: Parameters<Context['call']>[0]) => own.call((controls) => what({ ...controls, theme() {} })),
    };
  };
  const standard = (pane: Pane, game: CatalogGame) =>
    seated(pane).call((controls) => controls.layout({ ...STANDARD_LAYOUT, title: game.title.slice(0, 200) }));

  /** A game picked in pane: where other panes play it in a session with room for one more (one still starting, too,
   *  where the host has Spaces, as it will have a link), the pane asks whether to join one (the first, focused) or start
   *  a new one; otherwise it starts. */
  async function pick(pane: Pane, game: CatalogGame, own: boolean) {
    if (pane.game || full(pane, game)) return;
    const playing = () =>
      together(game)
        ? [...new Set(panes.flatMap((other) => (other.game === game && other.session ? [other.session] : [])))]
        : [];
    const spaces = playing().some((session) => !session.settled) && (await hasSpaces());
    if (pane.game) return;
    const open = playing().filter(
      (session) =>
        (session.known || (spaces && !session.settled)) &&
        panes.filter((other) => other.session === session).length < game.maxPlayers,
    );
    if (!open.length) return void start(pane, game, own);
    const title = game.title;
    const answers = [
      ...open.map((session) => {
        const seat = hostOf(session)?.seat ?? 1;
        return { key: 'join:' + seat, label: 'Join P' + seat + '’s ' + title };
      }),
      { key: 'new', label: 'New ' + title },
    ];
    pane.library.ask(title, answers, (at) => {
      if (at !== undefined) void start(pane, game, own, open[at]);
    });
  }

  /** Plays game in pane: its own frame and instance, in session (another pane's) or a session of its own (again: the
   *  space it had before the page loaded again). own: the screen picked it, so it plays in it already. */
  async function start(pane: Pane, game: CatalogGame, own: boolean, session?: Session, again?: string) {
    if (pane.game || full(pane, game)) return;
    const turn = ++pane.turn;
    pane.game = game;
    const opening = !session && together(game) ? newSession() : undefined;
    pane.session = session ?? opening?.session;
    void pane.session?.link.then((link) => {
      if (link && turn === pane.turn) keep(pane.seat, { id: game.id, link });
    });
    pane.ours = own;
    pane.asked = false;
    pane.said.textContent = '';
    pane.library.say('');
    if (own && focused !== pane.at) focus(pane.at, false);
    draw();
    changed();
    standard(pane, game);
    const context: Context = {
      ...seated(pane),
      game,
      place: split.place(game),
      sdk: split.sdk,
      gamepadOf: split.gamepadOf,
      learn: split.learn,
      say: (text) => {
        pane.said.textContent = text;
      },
      used: () => used(pane),
      pane: {
        name: 'P' + pane.seat,
        sound: pane.at === focused ? 'on' : 'off',
        ...(session ? { joins: session.link } : {}),
        ...(!session && again ? { again } : {}),
      },
    };
    try {
      const playing = await playGame(pane.element, context);
      opening?.told(playing.link);
      // Left while it started: it goes at once.
      if (turn !== pane.turn) return playing.close(split.remote);
      playing.frame.title = game.title + ' · P' + pane.seat;
      pane.playing = playing;
      playing.hear(pane.at === focused);
      draw();
      const active = document.activeElement;
      if (pane.at === focused && (active === document.body || pane.element.contains(active))) playing.frame.focus();
    } catch (reason) {
      opening?.told(undefined);
      if (turn !== pane.turn) return;
      stop(pane);
      pane.library.say('The game could not start: ' + String((reason as Error)?.message ?? reason));
    }
  }

  /** Brings pane back to its library: its game ends, and its seat's phone shows the remote. */
  function stop(pane: Pane) {
    if (!pane.game) return;
    pane.turn += 1;
    const playing = pane.playing;
    pane.playing = undefined;
    pane.game = undefined;
    pane.session = undefined;
    keep(pane.seat);
    pane.ours = false;
    pane.asked = false;
    pane.said.textContent = '';
    if (playing) playing.close(split.remote);
    else seated(pane).call((controls) => controls.layout(split.remote));
    draw();
    changed();
    if (pane.at === focused) pane.library.focus();
  }

  const seatPane = (seat: number | undefined) => (seat === undefined ? undefined : panes[seat - 1]);
  for (const [at, chosen] of picks.entries()) {
    const game = playable.find((item) => item.id === chosen?.id);
    const pane = panes[at];
    // A pane that joined an earlier pane's session joins it again, where that pane plays the same game.
    const host = chosen?.joins ? panes[chosen.joins - 1] : undefined;
    const session = host?.game === game ? host?.session : undefined;
    if (game && pane) void start(pane, game, false, session, kept(pane.seat, game.id));
  }
  // The address keeps only the games it could play.
  changed();
  draw();
  focus(0, true);

  return {
    /** The seats changed: each pane's game hears of its own, and the cards show where nobody is. */
    seatsChanged() {
      for (const pane of panes) pane.playing?.seatsChanged();
      draw();
    },
    /** The pairing changed: the cards hold its link. */
    pairingChanged: draw,
    /** The display opened after the panes set their layouts: each seat's again. */
    again() {
      for (const pane of panes)
        if (pane.playing) pane.playing.again();
        else if (pane.game) standard(pane, pane.game);
        else seated(pane).call((controls) => controls.layout(split.remote));
    },
    /** Each phone's input, as the page read it this frame: each pane's game its own seat's, as its place 0. */
    input(list: PlaceInput[]) {
      for (const pane of panes)
        pane.playing?.input(list.filter((item) => item.place === pane.at).map((item) => ({ ...item, place: 0 })));
    },
    /** A command from the controller at seat: it moves through its pane's library, where the pane shows one. */
    command(what: Command, seat: number | undefined) {
      const pane = seatPane(seat);
      if (pane && !pane.game) pane.library.command(what);
    },
    /** Home on the controller at seat: its pane goes back to its library. */
    home(seat: number | undefined) {
      const pane = seatPane(seat);
      if (pane) stop(pane);
    },
    /** A key the page heard (its focus in a pane's library or menu, or nowhere): whether the split screen took it.
     *  Back is the page's: it leaves the split screen. */
    key(event: KeyboardEvent) {
      const what = keyCommand(event);
      const active = document.activeElement;
      const pane = panes.find((item) => item.library.element.contains(active));
      // Back takes a question back; otherwise it is the page's.
      if (what === 'back' && pane?.library.asking()) {
        pane.library.command('back');
        return true;
      }
      if (!what || what === 'back') return false;
      const menu = panes.find((item) => item.menu.has(active));
      if (menu && active) {
        // A focused item takes Enter as a click of its own.
        if (what === 'choose') return false;
        if (!menu.menu.move(active, what)) onward(menu, active, what);
        return true;
      }
      if (!pane) {
        if (active !== document.body) return false;
        enter(panes[focused]);
        return true;
      }
      if (pane.at !== focused) focus(pane.at, false);
      // A focused tile takes Enter as a click of its own.
      if (what === 'choose') return false;
      if (!pane.library.command(what) && active) onward(pane, active, what);
      return true;
    },
    /** Each pane's game, P1's first (none where a pane shows its library). */
    games: () => panes.map((pane) => pane.game?.id),
    /** Ends every pane's game and the split: the controllers show layout. */
    close(layout: object) {
      for (const pane of panes) {
        pane.turn += 1;
        keep(pane.seat);
        pane.playing?.close(layout);
        pane.card.remove();
        pane.library.remove();
      }
      removeEventListener('resize', lay);
      grid.remove();
    },
  };
}

export type SplitScreen = ReturnType<typeof splitScreen>;
/** The seat a controller of the page's navigator holds: a phone's by its place, a gamepad of this device's by its local
 *  id among the seats. */
export function seatOfSource(source: string, seats: readonly Seat[]) {
  const [kind, value] = source.split(':');
  if (kind === 'seat') return Number(value) + 1;
  if (kind === 'device') return seats.find((seat) => seat.kind === 'local' && seat.local === OWN + value)?.seat;
  return undefined;
}
