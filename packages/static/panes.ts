// A game on this screen, in one pane or split into several (zirbel.json's screen.players, as many as the person chose):
// panes that fill the screen with hairlines between them, laid out again as it changes shape (pane-grid.ts), each the
// game's own frame (play.ts). Alone, a pane is the game as it always was: every controller at its own place, and the
// phone card in a corner while nobody holds P1. Split, pane k is P(k)'s alone: the controller at seat k is the frame's
// place 0 (its gamepad 0, P1), what the frame asks of its controllers goes to seat k's (its layouts to that phone
// alone), the frame is a member of the game's session of its own, named Pk (multiplayer.ts), and it is heard only in
// P1's pane; a pane nobody holds shows a phone card of its own over the dimmed game, for a phone to take its seat.
import type { PlaceInput } from '../web/game-controls.ts';
import { phoneCard, type PhoneCard, type Shown } from '../web/phone-card.ts';
import type { Seat } from './controls.ts';
import { paneGrid, placeCells } from './pane-grid.ts';
import { playGame, type Context, type GameControls } from './play.ts';

type Playing = Awaited<ReturnType<typeof playGame>>;
type Screen = Omit<Context, 'pane'> & {
  /** The card's link for a seat (a pane's), or for the next free seat; none without the host's controls. */
  pairing: (seat?: number) => Shown | undefined;
};

/** What a pane's game asks of its controllers, as its seat's: its place 0 is seat, and no other place is its own. */
const forSeat = (controls: GameControls, seat: number): GameControls => ({
  layout: (layout, at) => {
    if (at === undefined || at === 1) controls.layout(layout, seat);
  },
  assets: (pictures) => controls.assets(pictures),
  theme: (theme, texts) => controls.theme(theme, texts),
  rumble: (at, effect) => {
    if (at === 1) controls.rumble(seat, effect);
  },
});

/** Plays the game in count panes in view. */
export async function playScreen(view: HTMLElement, count: number, screen: Screen) {
  const { game } = screen;
  const grid = document.createElement('div');
  grid.className = 'panes';
  grid.dataset.count = String(count);
  const panes = Array.from({ length: count }, (_, at) => {
    const pane = document.createElement('div');
    pane.className = 'pane';
    pane.dataset.place = String(at + 1);
    return pane;
  });
  grid.append(...panes);
  view.append(grid);
  const lay = () =>
    placeCells(grid, panes, paneGrid(count, view.clientWidth, view.clientHeight, game.screen?.orientation));
  lay();
  addEventListener('resize', lay);

  // The cards: one in the corner alone, one in each pane split.
  const cards: PhoneCard[] = panes.map((pane, at) => {
    const card = phoneCard(count > 1 ? { size: 'pane', place: at + 1 } : { size: 'corner' });
    if (count > 1) {
      const cover = document.createElement('div');
      cover.className = 'pane-cover';
      cover.append(card.element);
      pane.append(cover);
    } else view.append(card.element);
    return card;
  });
  const held = (seat: number) => screen.seats().some((item) => item.seat === seat);
  let carded = false;
  function drawCards() {
    carded = false;
    cards.forEach((card, at) => {
      const seat = at + 1;
      const shown = held(seat) ? undefined : screen.pairing(count > 1 ? seat : undefined);
      carded ||= Boolean(shown);
      if (count > 1) card.element.parentElement?.classList.toggle('shown', Boolean(shown));
      // A pane's card has no code: one typed at the door takes the next free seat, not the pane's.
      if (shown) void card.show(count > 1 ? { link: shown.link } : shown);
      else card.hide();
    });
  }

  const contextOf = (at: number, joins?: Promise<string | undefined>): Context => {
    if (count === 1) return screen;
    const seat = at + 1;
    return {
      ...screen,
      call: (what) => screen.call((controls) => what(forSeat(controls, seat))),
      seats: () => screen.seats().flatMap((item): Seat[] => (item.seat === seat ? [{ ...item, seat: 1 }] : [])),
      pane: { name: 'P' + seat, sound: at === 0, ...(joins ? { joins } : {}) },
    };
  };
  const end = (playing: readonly Playing[], layout: object) => {
    for (const one of playing) one.close(layout);
    removeEventListener('resize', lay);
    grid.remove();
    for (const card of cards) card.remove();
  };
  // P1's pane first opens the session, which the others join as it has.
  const first = playGame(panes[0] ?? view, contextOf(0));
  const joins = first.then(
    (one) => one.link,
    () => undefined,
  );
  const started = await Promise.allSettled([
    first,
    ...panes.slice(1).map((pane, at) => playGame(pane, contextOf(at + 1, joins))),
  ]);
  const playing = started.flatMap((one) => (one.status === 'fulfilled' ? [one.value] : []));
  const failed = started.find((one) => one.status === 'rejected');
  if (failed || !playing[0]) {
    end(playing, {});
    throw failed?.reason ?? new Error('The game could not start.');
  }
  if (count > 1) playing.forEach((one, at) => (one.frame.title = game.title + ' · P' + (at + 1)));
  drawCards();

  return {
    /** P1's frame, which takes focus as the game starts. */
    frame: playing[0].frame,
    invite: playing[0].invite,
    /** Whether a phone card shows now, in a corner or a pane. */
    carded: () => carded,
    /** The seats changed: each pane hears of its own, and the cards show where nobody is. */
    seatsChanged() {
      for (const one of playing) one.seatsChanged();
      drawCards();
    },
    /** The pairing changed: the cards hold its link. */
    pairingChanged: drawCards,
    /** The display opened after the game set its layouts: each pane's show again, at its own seat. */
    again() {
      for (const one of playing) one.again();
    },
    /** Each phone's input, as the page read it this frame: split, each pane's own as its place 0. */
    input(list: PlaceInput[]) {
      if (count === 1) {
        playing[0]?.input(list);
        return;
      }
      playing.forEach((one, at) =>
        one.input(list.filter((item) => item.place === at).map((item) => ({ ...item, place: 0 }))),
      );
    },
    /** Ends the game in every pane, and the layouts it set: the controllers show layout. */
    close(layout: object) {
      end(playing, layout);
    },
  };
}
