// A game on this screen, in one pane or split into several (zirbel.json's screen.players, as many as the person chose):
// panes that fill the screen with hairlines between them, laid out again as it changes shape (pane-grid.ts), each the
// game's own frame (play.ts). Alone, a pane is the game as it always was: every controller at its own place, and the
// phone card in a corner (phone-corner.ts), compact until someone plays, then a phone button while a place is free.
// Split, pane k is P(k)'s alone: the controller at seat k is the frame's place 0 (its gamepad 0, P1), what the frame
// asks of its controllers goes to seat k's (its layouts to that phone alone), the frame is a member of the game's
// session of its own, named Pk (multiplayer.ts), and it is heard only in P1's pane. A pane nobody holds shows a phone
// card of its own over the dimmed game, for a phone to take its seat, until this screen plays in it: its own key, click
// or tap in that pane's game, or a click on the card, which gives that pane the focus. A pane this screen plays and no
// controller holds can still take a phone, by the phone button in the corner, which also opens the door for another
// screen to the game's room (game-room.ts), where it has one. P1's pane plays in the member its room joined.
import type { PlaceInput } from '../web/game-controls.ts';
import { phoneCard, type PhoneCard, type Shown } from '../web/phone-card.ts';
import { SEATS, type Seat } from './controls.ts';
import { paneGrid, placeCells } from './pane-grid.ts';
import { phoneCorner, phoneDisplay } from './phone-corner.ts';
import { playGame, type Context, type GameControls } from './play.ts';

type Playing = Awaited<ReturnType<typeof playGame>>;
type Screen = Omit<Context, 'pane' | 'used'> & {
  /** The card's link for a seat (a pane's), or for the next free seat; none without the host's controls. */
  pairing: (seat?: number) => Shown | undefined;
  /** This screen's own key, click or tap in a pane's game: the page's seat it plays at. */
  used?: (seat: number) => void;
  /** The place, P(k), of this screen's seat: its room's (room-seats.ts), or the seat's own. */
  numbered?: (seat: number) => number;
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

/** A pane's game's controllers, as seat's: the controller at seat is its place 0, and what it asks goes to seat's. */
export const seatContext = (
  screen: Pick<Context, 'call' | 'seats'>,
  seat: number,
): Pick<Context, 'call' | 'seats'> => ({
  call: (what) => screen.call((controls) => what(forSeat(controls, seat))),
  seats: () => screen.seats().flatMap((item): Seat[] => (item.seat === seat ? [{ ...item, seat: 1 }] : [])),
});

/** Plays the game in count panes in view. */
export async function playScreen(view: HTMLElement, count: number, screen: Screen) {
  const { game } = screen;
  const numbered = (seat: number) => screen.numbered?.(seat) ?? seat;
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

  let playing: Playing[] = [];
  /** The pane whose game this screen played in last, which Escape on the phone button goes back to. */
  let focused = 0;
  // The cards: the corner's, and split, one in each pane.
  const held = (seat: number) => screen.seats().some((item) => item.seat === seat);
  /** The places a game on one screen reads: the game's most, at most the controls' seats; one a pane split. */
  const places = count > 1 ? count : Math.min(game.maxPlayers, SEATS);
  const heldNow = () => screen.seats().filter((item) => item.seat <= places).length;
  const phone = phoneDisplay && game.screen?.phonePlayers === 1;
  const corner = phoneCorner(view, {
    phone,
    fold: count === 1 && heldNow() === 0 ? 'compact' : 'folded',
    held: heldNow(),
    title: game.title,
    game: () => playing[focused]?.frame.focus(),
  });
  /** The panes this screen plays in, by its own keys, mouse or touch. */
  const ours = new Set<number>();
  const cards: PhoneCard[] =
    count > 1
      ? panes.map((pane, at) => {
          const card = phoneCard({ size: 'pane', place: numbered(at + 1) });
          const cover = document.createElement('div');
          cover.className = 'pane-cover';
          cover.append(card.element);
          pane.append(cover);
          // A click on a pane's card: this screen plays in that pane, with its focus.
          card.element.addEventListener('click', () => {
            playing[at]?.frame.focus();
            used(at);
          });
          return card;
        })
      : [];
  function drawCards() {
    // A pane's card has no code: one typed at the door takes the next free seat, not the pane's.
    let free: number | undefined;
    cards.forEach((card, at) => {
      const seat = at + 1;
      if (!held(seat) && ours.has(at)) free ??= seat;
      const shown = held(seat) || ours.has(at) ? undefined : screen.pairing(seat);
      card.element.parentElement?.classList.toggle('shown', Boolean(shown));
      if (shown) void card.show({ link: shown.link });
      else card.hide();
    });
    let link: Shown | undefined;
    if (count === 1) link = heldNow() < places ? screen.pairing() : undefined;
    else if (free !== undefined) {
      const pairing = screen.pairing(free);
      link = pairing && { link: pairing.link };
    }
    const invite = playing[0]?.invite;
    corner.draw(phone && invite ? undefined : link, heldNow(), invite);
  }
  /** This screen's own key, click or tap in pane at's game: the corner's card folds, and that pane's card goes. */
  function used(at: number) {
    focused = at;
    ours.add(at);
    corner.used();
    drawCards();
    screen.used?.(at + 1);
  }

  // The room's member, where the game's room joined one, is P1's pane's.
  const { ready, ...shared } = screen;
  const contextOf = (at: number, joins?: Promise<string | undefined>): Context => {
    const own = at === 0 && ready ? { ready } : {};
    // Its place 0 by its room's name, as it is now: Screen 2's first pane plays P2.
    const seat = at + 1;
    const self = () => 'P' + numbered(seat);
    if (count === 1) return { ...shared, ...own, self, used: () => used(at) };
    return {
      ...shared,
      ...own,
      self,
      used: () => used(at),
      ...seatContext(screen, seat),
      pane: { name: 'P' + numbered(seat), sound: at === 0, ...(joins ? { joins } : {}) },
    };
  };
  const end = (playing: readonly Playing[], layout: object) => {
    for (const one of playing) one.close(layout);
    // A room's member whose game never started leaves too.
    if (!playing.some((one) => one.frame === ready?.frame)) ready?.session.end();
    removeEventListener('resize', lay);
    grid.remove();
    for (const card of cards) card.remove();
    corner.remove();
  };
  // P1's pane first opens the session, which the others join as it has, each after the pane before it, so the
  // session numbers its members in the panes' order (a game that counts its players by member calls pane 3's P3).
  const first = playGame(panes[0] ?? view, contextOf(0));
  const joins = first.then(
    (one) => one.link,
    () => undefined,
  );
  let before: Promise<unknown> = first;
  const others = panes.slice(1).map((pane, at) => {
    const after = before.then(
      () => joins,
      () => joins,
    );
    return (before = playGame(pane, contextOf(at + 1, after)));
  });
  const started = await Promise.allSettled([first, ...others]);
  playing = started.flatMap((one) => (one.status === 'fulfilled' ? [one.value] : []));
  const failed = started.find((one) => one.status === 'rejected');
  if (failed || !playing[0]) {
    end(playing, {});
    throw failed?.reason ?? new Error('The game could not start.');
  }
  if (count > 1) playing.forEach((one, at) => (one.frame.title = game.title + ' · P' + numbered(at + 1)));
  drawCards();

  return {
    /** P1's frame, which takes focus as the game starts. */
    frame: playing[0].frame,
    /** The phone button, where it shows: the page's d-pad focus reaches it. */
    button: () => corner.button(),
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
