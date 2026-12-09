// A screen's seats in a game's room (game-room.ts, room.ts): the room numbers its places once for every screen, and the
// places this screen has are its seats' numbers, on its phones' controller pages too, as the host's controls name a
// seat by its number. The page's own seat k (its pane k, its game's place k - 1) is the k-th of its places, and after
// them the seats that aren't its own. A phone the controls seated elsewhere (by the pairing's link, or a code, which
// take the lowest seat free) moves to the lowest of its places free (moves); a gamepad of this device's, which the
// controls seat at the lowest free too, shows at that place (shown). Without a room, seat k is P(k), as it always was.
import type { PlaceInput } from '../web/game-controls.ts';
import { SEATS, seatPairing, type Display, type Pairing, type Seat } from './controls.ts';
import type { GameControls } from './play.ts';

const ALL = Array.from({ length: SEATS }, (_, at) => at + 1);

/** The seats of a screen whose places in its room are places (none: no room). */
export function roomSeats(places: readonly number[]) {
  const own = places.filter((place) => ALL.includes(place));
  const order = [...own, ...ALL.filter((seat) => !own.includes(seat))];
  /** The display's seat each gamepad of this device's shows at, by the seat it shows at. */
  let padSeats = new Map<number, number>();

  /** The seats as people see them: a gamepad of this device's at a seat not this screen's, at the lowest place free. */
  function shown(seats: readonly Seat[]): Seat[] {
    padSeats = new Map();
    if (!own.length) return [...seats];
    const taken = new Set(seats.filter((seat) => seat.kind === 'phone' || own.includes(seat.seat)).map((s) => s.seat));
    const list = seats.map((seat) => {
      if (seat.kind !== 'local' || own.includes(seat.seat)) return seat;
      const place = own.find((at) => !taken.has(at));
      if (place === undefined) return seat;
      taken.add(place);
      padSeats.set(place, seat.seat);
      return { ...seat, seat: place, name: 'P' + place };
    });
    return list.sort((a, b) => a.seat - b.seat);
  }

  return {
    /** Whether the screen has places in a room. */
    roomed: own.length > 0,
    /** This screen's places in its room. */
    own,
    /** The room's place of the page's seat k: its display's seat, and P(that) to people. */
    place: (k: number) => order[k - 1] ?? k,
    /** The page's seat of a place. */
    seat: (place: number) => {
      const at = order.indexOf(place);
      return at < 0 ? place : at + 1;
    },
    /** The display's seat of a place: a gamepad of this device's shown at it sits at its own. */
    display: (place: number) => padSeats.get(place) ?? place,
    shown,
    /** The first of this screen's places nobody holds among seats (shown), for the next phone; none without a room or
     *  with none free. */
    free: (seats: readonly Seat[]) => own.find((place) => !seats.some((seat) => seat.seat === place)),
    /** The phones the display seated at a seat not this screen's, each with the lowest of its places free: [member,
     *  place], for the display to move it there. */
    moves(seats: readonly Seat[]): [number, number][] {
      if (!own.length) return [];
      const taken = new Set(shown(seats).map((seat) => seat.seat));
      const moves: [number, number][] = [];
      for (const seat of seats) {
        if (seat.kind !== 'phone' || seat.n === undefined || own.includes(seat.seat)) continue;
        const place = own.find((at) => !taken.has(at));
        if (place === undefined) break;
        taken.add(place);
        moves.push([seat.n, place]);
      }
      return moves;
    },
    /** As the screen leaves its room: its phones at its places go back to the seats they are without a room, where
     *  those are free, [member, seat]. */
    back(seats: readonly Seat[]): [number, number][] {
      const taken = new Set(seats.map((seat) => seat.seat));
      const moves: [number, number][] = [];
      own.forEach((place, at) => {
        const phone = seats.find((seat) => seat.seat === place && seat.kind === 'phone' && seat.n !== undefined);
        const to = at + 1;
        if (!phone || phone.n === undefined || to === place || taken.has(to)) return;
        taken.delete(place);
        taken.add(to);
        moves.push([phone.n, to]);
      });
      return moves;
    },
  };
}

/** The page's seats by its room's places as they change (placed): what the page and its game read of the display's
 *  seats, and what they ask of it. display is the display now, raw its seats as it lists them, and seats as people see
 *  them (shown). */
export function screenSeats(
  display: () => Display | undefined,
  raw: () => readonly Seat[],
  seats: () => readonly Seat[],
) {
  let places = roomSeats([]);
  let key = '';
  /** The display's seats this screen's own keys play at (a game's place 0, say), taken when the keys began there with
   *  no phone at it: a phone the controls seat at one of them is a new player, and moves to the next seat free. */
  const keyed = new Set<number>();
  /** One more place for this screen in its room, its places then (none where there is none left), while a game plays
   *  in a room. */
  let grow: (() => readonly number[] | undefined) | undefined;
  /** Takes this screen's places in its room as they are now. */
  const take = (list: readonly number[]) => {
    key = String(list);
    places = roomSeats(list);
  };
  /** Moves the display's phones to the seats given, [member, seat]. */
  const move = (moves: readonly [number, number][]) => {
    for (const [n, seat] of moves)
      try {
        display()?.seat?.(n, seat);
      } catch (reason) {
        console.warn('Zirbel: the controls refused that', reason);
      }
  };
  /** The lowest seat the display holds nobody in, where a phone by its own pairing goes. */
  const lowest = () => ALL.find((seat) => !raw().some((held) => held.seat === seat));
  /** The seat a new phone takes: the first of this screen's places in its room, else any, that nobody holds and the
   *  screen's own keys don't play at. */
  const next = (taken: ReadonlySet<number>) => {
    const free = (seat: number) => !taken.has(seat) && !keyed.has(seat);
    if (!places.roomed) return ALL.find(free);
    // In a room, only this screen's places: one more where all of them are held, if the room has one left.
    const own = places.own.find(free);
    if (own !== undefined || !grow) return own;
    const more = grow();
    if (more && more.length > places.own.length) take(more);
    return places.own.find(free);
  };
  /** The phones the display seated where this screen's own keys play: each to the next seat free, [member, seat]. */
  const unkeyed = (): [number, number][] => {
    const seats = raw();
    const taken = new Set(seats.map((seat) => seat.seat));
    const moves: [number, number][] = [];
    for (const seat of seats) {
      if (seat.kind !== 'phone' || seat.n === undefined || !keyed.has(seat.seat)) continue;
      const to = next(taken);
      if (to === undefined) break;
      taken.add(to);
      moves.push([seat.n, to]);
    }
    return moves;
  };
  return {
    /** What changes as the places do, beside the seats. */
    key: () => key,
    /** This screen's places in its room changed (none: it left it): its phones move to them, or back. */
    placed(list: readonly number[]) {
      if (String(list) === key) return;
      if (!list.length) {
        keyed.clear();
        move(places.back(raw()));
      }
      take(list);
      move(places.moves(raw()));
      move(unkeyed());
    },
    /** The display's seats changed: a phone it seated at a seat not this screen's moves to its place free, and one at a
     *  seat this screen's own keys play at to the next seat free. */
    moved: () => {
      move(places.moves(raw()));
      move(unkeyed());
    },
    /** This screen's own keys play at the page's seat k (a game's place k - 1): with no phone there, a phone that comes
     *  next is a new player, at the next seat free, rather than a second controller of the keys' player. */
    keysPlay(k: number) {
      const seat = places.display(places.place(k));
      if (keyed.has(seat) || raw().some((held) => held.seat === seat)) return;
      keyed.add(seat);
      move(unkeyed());
    },
    /** The game ended: the screen's keys play nowhere, and its room takes no more places from here. */
    keysDone() {
      keyed.clear();
      grow = undefined;
    },
    /** How this screen takes one more place in its game's room as it plays (none: no room). */
    growBy(more: (() => readonly number[] | undefined) | undefined) {
      grow = more;
    },
    /** The seats as people see them. */
    shown: (list: readonly Seat[]) => places.shown(list),
    /** The seats as a game on this screen reads them: its seat k is the k-th of its places, named by the place. */
    own: () => seats().map((seat) => ({ ...seat, seat: places.seat(seat.seat) })),
    /** The room's place of the page's seat k. */
    place: (k: number) => places.place(k),
    /** Each phone's input as a game on this screen reads it, at the page's place. */
    input: (list: readonly PlaceInput[]) => list.map((item) => ({ ...item, place: places.seat(item.place + 1) - 1 })),
    /** What a game asks of the controls by the page's seats: each to its place's seat on the display. */
    controls: (shown: Display): GameControls => ({
      layout: (layout, seat) =>
        shown.layout(layout, seat === undefined ? undefined : places.display(places.place(seat))),
      assets: (pictures) => shown.assets(pictures),
      theme: (theme, texts) => shown.theme(theme, texts),
      rumble: (seat, effect) => shown.rumble(places.display(places.place(seat)), effect),
    }),
    /** The pairing for the page's seat, or with none, for the next phone: in a room, its first place free (none while
     *  it has none), by that seat's link unless the display's own pairing seats a phone there anyway. */
    pairing(seat?: number): Pairing | null | undefined {
      const shown = display();
      if (!shown) return undefined;
      if (seat === undefined && keyed.size) {
        // Past the seats this screen's own keys play at: the next phone is a new player.
        const to = next(new Set(raw().map((held) => held.seat)));
        if (to === undefined) return undefined;
        return to === lowest() ? shown.pairing : seatPairing(shown, to);
      }
      const place = seat === undefined ? places.free(seats()) : places.place(seat);
      if (place === undefined) return places.roomed ? undefined : shown.pairing;
      return seat === undefined && place === lowest() ? shown.pairing : seatPairing(shown, place);
    },
  };
}
