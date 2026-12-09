// The room of a game for several screens (game-room.ts draws it): the session's own space, in which each screen tells
// the others, past the rules, on a channel of Zirbel's own (CHANNEL), how many play on it and whether it has started.
// A screen is this page's members in the space (multiplayer.ts), the first of which, by its number, speaks for it:
// before the game starts, the member of its first pane alone (its other panes join as it starts), then every pane's.
// Screens are numbered by their first member, the order they came in, so the screen that opened the room is Screen 1,
// whose Start starts the game on every screen in the room; one that comes later finds it started, and starts at once.
// The room's places are one numbering for every screen: before the game starts, the screens take them in the order
// they came, as many each as play on it; a screen that starts keeps those it had and tells them, and one that comes
// later takes the lowest left (placesOf). A screen's places are its seats' numbers (app.ts): its pane k is its k-th.
// Nothing of a device's goes into it: a screen is a number, its players places P1 to P8, and what a screen said goes
// with its member; nothing of it is kept anywhere but in the pages of the screens in the room.

/** Zirbel's channel for the room, past a game's own (a game's net module keeps 0 to 15 of the binary lane). */
const CHANNEL = 255;

type Note = { zirbel: 'room'; count: number; started: boolean; places?: number[]; start?: true };
/** A member of the space, as the room sees it. */
export type RoomSpace = {
  readonly id: string;
  readonly local: boolean;
  readonly member: { readonly n: number };
  readonly members: readonly { readonly n: number; readonly role: 'participant' | 'observer' }[];
  on(event: 'members', listener: () => void): () => void;
  on(event: 'message', listener: (from: number | 'rules', channel: number, data: unknown) => void): () => void;
  send(to: 'all' | number, channel: number, data: unknown): void;
};
/** A screen in the room: how many play on it, whether it is this one, whether it started, and its places. */
type Screen = { count: number; ours: boolean; started: boolean; places: number[] };
/** The room now: its screens in the order they came, whether the game started, and whether this is Screen 1. */
export type RoomNow = { screens: Screen[]; started: boolean; first: boolean };

type Room = {
  members: Set<RoomSpace>;
  /** How many play on this screen, as it chose. */
  count: number;
  started: boolean;
  /** This screen's places, kept from the moment it started. */
  kept?: number[] | undefined;
  /** What each other screen said last, by the number of the member that speaks for it. */
  others: Map<number, { count: number; started: boolean; places?: number[] | undefined }>;
  /** The members this page saw, to tell each one that comes what this screen is. */
  seen: Set<number>;
  hear: Set<(start: boolean) => void>;
  offs: Map<RoomSpace, (() => void)[]>;
  telling?: ReturnType<typeof setTimeout> | undefined;
};
const rooms = new Map<string, Room>();

/** The most places a room numbers. */
const MOST = 64;
const placesOk = (places: unknown) =>
  places === undefined ||
  (Array.isArray(places) &&
    places.length <= MOST &&
    new Set(places).size === places.length &&
    places.every((place) => Number.isInteger(place) && place >= 1 && place <= MOST));
const noteOf = (data: unknown): Note | undefined => {
  const note = data as Partial<Note> | null;
  return typeof note === 'object' &&
    note !== null &&
    note.zirbel === 'room' &&
    Number.isInteger(note.count) &&
    (note.count as number) >= 0 &&
    (note.count as number) <= MOST &&
    typeof note.started === 'boolean' &&
    placesOk(note.places)
    ? (note as Note)
    : undefined;
};

/** Each screen's places, in the order the screens came: those a screen kept as it started stay its own; the others,
 *  in that order, take the lowest no screen has, as many as play on each. */
export function placesOf(screens: readonly { count: number; places?: readonly number[] | undefined }[]) {
  const taken = new Set(screens.flatMap((screen) => screen.places ?? []));
  return screens.map((screen) => {
    if (screen.places) return [...screen.places].sort((a, b) => a - b);
    const places: number[] = [];
    for (let place = 1; places.length < screen.count && place <= MOST; place++)
      if (!taken.has(place)) {
        places.push(place);
        taken.add(place);
      }
    return places;
  });
}
const speakerOf = (room: Room) =>
  [...room.members].reduce<RoomSpace | undefined>(
    (low, space) => (!low || space.member.n < low.member.n ? space : low),
    undefined,
  );
const ownNumbers = (room: Room) => new Set([...room.members].map((space) => space.member.n));
/** How many play on this screen: as many as it chose, and once it started, as many as its members (its panes join as
 *  it starts; on a split screen, panes come and go). */
const countOf = (room: Room) => (room.started ? Math.max(room.members.size, room.count) : room.count);

/** The screens in the room as this page sees them now, by the number of the member that speaks for each, with their
 *  places (count: as many as might play on this one); none while this page has no member in it. */
function screensOf(room: Room, count = countOf(room)) {
  const speaker = speakerOf(room);
  if (!speaker) return undefined;
  const screens = [
    { n: speaker.member.n, count, ours: true, started: room.started, places: room.kept },
    ...[...room.others].map(([n, said]) => ({ n, ...said, ours: false })),
  ].sort((a, b) => a.n - b.n);
  const places = placesOf(screens);
  return screens.map(({ count, ours, started }, at) => ({ count, ours, started, places: places[at] ?? [] }));
}
/** Keeps this screen's places as it plays: those it has now, and the lowest left for a pane that joined since. */
function keep(room: Room) {
  if (!room.started) return;
  const screens = screensOf(room);
  const own = screens?.find((screen) => screen.ours)?.places;
  if (!own) return;
  if (!room.kept) room.kept = own;
  else if (room.kept.length < countOf(room)) {
    const taken = new Set(screens.flatMap((screen) => screen.places));
    const kept = [...room.kept];
    for (let place = 1; kept.length < countOf(room) && place <= MOST; place++) if (!taken.has(place)) kept.push(place);
    room.kept = kept.sort((a, b) => a - b);
  }
}

/** Tells the others what this screen is, once for whatever changed in this task (start: the game starts now). */
function tell(room: Room, start = false) {
  const say = () => {
    room.telling = undefined;
    keep(room);
    const note: Note = {
      zirbel: 'room',
      count: countOf(room),
      started: room.started,
      ...(room.kept ? { places: room.kept } : {}),
      ...(start ? { start } : {}),
    };
    try {
      speakerOf(room)?.send('all', CHANNEL, note);
    } catch {
      // the space is going: nobody to tell
    }
  };
  if (start) {
    clearTimeout(room.telling);
    say();
  } else room.telling ??= setTimeout(say, 0);
}
const changed = (room: Room, start = false) => {
  for (const hear of room.hear) hear(start);
};

/** The members in the space now, as the screen's first member sees them: the others' notes go with their members, and
 *  a member that came hears what this screen is. */
function membersChanged(room: Room) {
  const speaker = speakerOf(room);
  if (!speaker) return;
  const present = new Set(speaker.members.map((member) => member.n));
  for (const n of room.others.keys()) if (!present.has(n)) room.others.delete(n);
  const own = ownNumbers(room);
  const came = [...present].some((n) => !room.seen.has(n) && !own.has(n));
  room.seen = present;
  if (came) tell(room);
  changed(room);
}

/** A member of this page's in the space of a game for several screens, which takes part in its room from now on
 *  (started: its game plays already); what it returns takes it out again. A space in the page has no room. */
export function joinRoom(space: RoomSpace, started: boolean) {
  if (space.local) return () => {};
  let room = rooms.get(space.id);
  if (!room) {
    room = {
      members: new Set(),
      count: 1,
      started,
      others: new Map(),
      seen: new Set(),
      hear: new Set(),
      offs: new Map(),
    };
    rooms.set(space.id, room);
  }
  const it = room;
  it.members.add(space);
  it.started ||= started;
  it.offs.set(space, [
    space.on('members', () => membersChanged(it)),
    space.on('message', (from, channel, data) => {
      if (channel !== CHANNEL || typeof from !== 'number' || ownNumbers(it).has(from)) return;
      const note = noteOf(data);
      if (!note) return;
      const was = it.others.get(from);
      it.others.set(from, { count: note.count, started: note.started, places: note.places });
      if (
        was?.count !== note.count ||
        was.started !== note.started ||
        String(was.places) !== String(note.places) ||
        note.start
      )
        changed(it, Boolean(note.start));
    }),
  ]);
  membersChanged(it);
  tell(it);
  return () => {
    for (const off of it.offs.get(space) ?? []) off();
    it.offs.delete(space);
    if (!it.members.delete(space)) return;
    if (it.members.size) {
      tell(it);
      changed(it);
    } else {
      clearTimeout(it.telling);
      rooms.delete(space.id);
    }
  };
}

/** The room of the space with id, as this page sees it now; none while this page has no member in it. */
export function roomNow(id: string): RoomNow | undefined {
  const room = rooms.get(id);
  const screens = room && screensOf(room);
  if (!screens) return undefined;
  return { screens, started: screens.some((screen) => screen.started), first: screens[0]?.ours ?? true };
}

/** The places this screen would have in the room of the space with id, were count to play on it. */
export function placesIf(id: string, count: number) {
  const room = rooms.get(id);
  return room && screensOf(room, count)?.find((screen) => screen.ours)?.places;
}

/** Hears the room of the space with id change (start: Screen 1 started it just now), until what it returns is called. */
export function watchRoom(id: string, listener: (start: boolean) => void) {
  const room = rooms.get(id);
  room?.hear.add(listener);
  return () => room?.hear.delete(listener);
}

/** How many play on this screen, before it starts: the others hear of it. */
export function chooseCount(id: string, count: number) {
  const room = rooms.get(id);
  if (!room || room.count === count) return;
  room.count = count;
  tell(room);
  changed(room);
}

/** One more plays on this screen as it plays (a phone that came as a new player), where the room has a place left of
 *  most: the screen keeps the lowest left, and the others hear of it. Its places now, or none where it can't. */
export function addPlace(id: string, most: number) {
  const room = rooms.get(id);
  const screens = room?.started ? screensOf(room) : undefined;
  if (!room || !screens) return undefined;
  if (screens.reduce((sum, screen) => sum + screen.places.length, 0) >= most) return undefined;
  room.count = countOf(room) + 1;
  keep(room);
  tell(room);
  changed(room);
  return room.kept;
}

/** This screen starts its game; from Screen 1 (start), every screen in the room starts too. */
export function startRoom(id: string, start: boolean) {
  const room = rooms.get(id);
  if (!room || room.started) return;
  room.started = true;
  keep(room);
  tell(room, start);
  changed(room);
}
