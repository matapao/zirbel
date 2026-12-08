// A game played from several screens, on the static player: its session is a space of the host's Spaces
// (/.skalet/spaces.js), which the page opens for the lan listener and joins, or joins by the link it came with
// (?game=<id>#join.space=…&join.invite=…, the keys a page of the app's own has; #skalet.space=…&skalet.invite=… from an
// older host). The space's own link opens the host's controller page, whose keys are plain (#space=…&invite=…): the
// link for other screens is that link at this page (playLink). A net game (its own netcode, zirbel.json's players.max
// above 1) gets the space through the page (spaces.bridge), and its net module joins it with via: 'parent', never
// holding a credential. A game sharing state (zirbel.send and onRoom, a git clone's .zirbel/game.json with maxPlayers
// and no net) plays over the built-in rules shared-state-v1: each player's state is its member's value, the room its
// members. Where the host can't open one, a space in the page lets the game play alone. On a split screen each pane is
// a member of its own, P1's pane's space joined again by its link by every other pane, one at a time (asAnother); on
// the library's split screen, a pane joins another pane's space so as it chose to (split.ts).
import type { CatalogGame } from './game-load.ts';
import { linkKeys, playLink } from './space-link.ts';

type Member = { id: string; n: number; name: string; role: 'participant' | 'observer'; connected: boolean };
type Space = {
  /** The space's id: 12 hex digits. */
  readonly id: string;
  readonly member: { id: string; n: number; name: string; role: 'participant' | 'observer' };
  readonly members: readonly Member[];
  readonly state: unknown;
  /** A space in the page, with nobody else. */
  readonly local: boolean;
  on(event: 'state' | 'members' | 'closed', listener: () => void): () => void;
  on(event: 'message', listener: (from: number | 'rules', channel: number, data: unknown) => void): () => void;
  act(action: unknown): void;
  /** To the others, past the rules: to every other member, or one by its number. */
  send(to: 'all' | number, channel: number, data: unknown): void;
  leave(): Promise<void>;
};
type Spaces = {
  open(options: object): Promise<{ space: string; link: string }>;
  join(options: object): Promise<Space>;
  bridge(frame: HTMLIFrameElement, space: Space, options: { onLeave?(): void }): () => void;
  /** A space's link at another page of the app's, with the keys a page of the app's own reads (join.): a newer
   *  host's. */
  pageLink?(link: string, path: string): string;
};
/** The room a game sharing state hears of (window.zirbel.onRoom). */
export type Room = {
  self: { id: string; name: string; role: 'player' | 'spectator'; connected: boolean };
  seats: { id: string; name: string; role: 'player' | 'spectator'; connected: boolean }[];
  states: Record<string, unknown>;
};

// A module of the host's, loaded at run time rather than bundled into the page.
const load = (path: string) => import(path) as Promise<Record<string, unknown>>;
let loading: Promise<Spaces | undefined> | undefined;
const spacesSdk = () =>
  (loading ??= load('/.skalet/spaces.js').then(
    (module) => module.spaces as Spaces,
    () => undefined,
  ));

/** Whether a game is played by several in one session, which other panes and screens may join. */
export const together = (game: CatalogGame) => Boolean(game.net || game.shared) && game.maxPlayers > 1;

/** Whether the host has Spaces: where it has none, a game for several plays alone, in a space in the page. */
export const hasSpaces = () => spacesSdk().then(Boolean);

/** Whether this page's address names a space to join: by the keys a page of the app's own has, join.space=…, or
 *  skalet.space=… from an older host. Plain keys on this page would be its own, never a space's. */
const namesSpace = (hash: string) => /(?:^#|&)(?:join|skalet)\.space=[0-9a-f]{12}(?:&|$)/.test(hash);

const seatOf = (member: Member) => ({
  id: member.id,
  name: member.name,
  role: member.role === 'observer' ? ('spectator' as const) : ('player' as const),
  connected: member.connected,
});

let joining: Promise<unknown> = Promise.resolve();
/** Joins a space this page holds a member of already, as another member: the spaces SDK keeps one member's resume token
 *  a space in this tab's session storage, and would resume that member, so the join goes without it, by the link's
 *  invitation, and the first member's token stays. One such join at a time. */
function asAnother<T>(link: string, join: () => Promise<T>) {
  const key = 'skalet.space.' + (/[#&](?:join\.|skalet\.)?space=([0-9a-f]{12})/.exec(link)?.[1] ?? '');
  const run = async () => {
    let kept: string | null = null;
    try {
      kept = sessionStorage.getItem(key);
      sessionStorage.removeItem(key);
    } catch {
      // no storage: nothing to resume
    }
    try {
      return await join();
    } finally {
      try {
        if (kept) sessionStorage.setItem(key, kept);
      } catch {
        // as above
      }
    }
  };
  const done = joining.then(run, run);
  joining = done.catch(() => undefined);
  return done;
}

/** A member of the session of a game for several screens: its space; link, the space's own, by which another pane of
 *  this screen joins it (pane: its promise, from the first pane's); invite, the link for other screens (none in a space
 *  in the page). again: the space this tab was in before the page loaded again, which it joins again while it is open,
 *  rather than open another (the host lets a guest open only a few). */
export async function joinSession(
  game: CatalogGame,
  options: { name: string; pane?: Promise<string | undefined>; again?: string | undefined },
) {
  const spaces = await spacesSdk();
  if (!spaces) return undefined;
  const rules = game.shared ? 'shared-state-v1' : null;
  const binary = Boolean(game.net);
  let space: Space | undefined;
  let link: string | undefined;
  /** Whether the host refused to open a space: the game plays here alone, and nobody can join it. */
  let refused = false;
  const join = (at: string) => spaces.join({ link: at, name: options.name, role: 'participant', binary });
  if (options.pane) {
    const first = await options.pane;
    if (first) space = await asAnother(first, () => join(first)).catch(() => undefined);
    if (space) link = first;
  } else if (namesSpace(location.hash)) {
    const at = location.href;
    space = await join(at).catch(() => undefined);
    history.replaceState(null, '', location.pathname + location.search);
    if (space) link = at;
  } else {
    const before = options.again;
    // The member this tab had there, where it is still held (a page loaded again), or else a new one: a member that
    // left can't be resumed.
    space = before
      ? await join(before)
          .catch(() => asAnother(before, () => join(before)))
          .catch(() => undefined)
      : undefined;
    if (space) link = before;
    else
      try {
        const opened = await spaces.open({
          rules,
          listener: 'play',
          members: { participants: game.maxPlayers, observers: 4 },
          binary,
          graceSeconds: 60,
        });
        space = await join(opened.link);
        link = opened.link;
      } catch (reason) {
        refused = true;
        console.warn('Zirbel: no space for others to join', reason);
      }
  }
  space ??= await spaces.join({ link: location.origin + location.pathname, rules, binary }).catch(() => undefined);
  if (!space) return undefined;
  const shared = !space.local && link !== undefined;
  // A link to this page already (the one it came with: join. or skalet. keys) goes as it is.
  const page = (at: string) => (linkKeys(at)?.keys ? at : playLink(at, game.id, spaces));
  return {
    space,
    spaces,
    refused,
    link: shared ? link : undefined,
    invite: shared && link ? page(link) : undefined,
  };
}
export type Joined = NonNullable<Awaited<ReturnType<typeof joinSession>>>;

/** What a game plays its session by: the frame's share of the space (a net game's), a game sharing state's state and
 *  room (listen hears it as it changes), and the end, as the member leaves. */
export function sessionOf(game: CatalogGame, joined: Joined) {
  const { space, spaces } = joined;
  const ends: (() => void)[] = [];
  let hear: ((room: Room) => void) | undefined;
  const room = () => {
    if (!hear || !game.shared) return;
    const self = space.members.find((member) => member.id === space.member.id);
    const state = space.state;
    hear({
      self: self ? seatOf(self) : { ...space.member, role: 'player', connected: true },
      seats: space.members.map(seatOf),
      states:
        typeof state === 'object' && state !== null && !Array.isArray(state) ? (state as Record<string, unknown>) : {},
    });
  };
  if (game.shared) ends.push(space.on('state', room), space.on('members', room));
  // A game sharing state may send every frame: the latest goes, at most 20 times a second.
  let latest: unknown;
  let timer: ReturnType<typeof setTimeout> | undefined;
  return {
    space,
    invite: joined.invite,
    link: joined.link,
    /** Shares the space with the game's frame (a net game), until end: what comes before the frame's page is in waits
     *  for it, so a frame may be shared before it is in the page. */
    bridge(frame: HTMLIFrameElement) {
      if (game.net) ends.push(spaces.bridge(frame, space, {}));
    },
    /** Hears a game sharing state's room as it changes, from now on. */
    listen(listener: (room: Room) => void) {
      hear = listener;
      room();
    },
    /** This player's state, from a game sharing state. */
    send(state: unknown) {
      if (!game.shared || space.member.role !== 'participant') return;
      latest = state;
      timer ??= setTimeout(() => {
        timer = undefined;
        try {
          space.act(latest);
        } catch {
          // over the space's limits: dropped, as the hosts drop it
        }
      }, 50);
    },
    room,
    /** Ends this member's part: the frame's share, and the member, which leaves. */
    end() {
      clearTimeout(timer);
      for (const end of ends.splice(0)) end();
      void space.leave().catch(() => {});
    },
  };
}
