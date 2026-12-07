// A game played from several screens, on the static player: its session is a space of the host's Spaces
// (/.skalet/spaces.js), which the page opens for the lan listener and joins, or joins by the link it came with
// (?game=<id>#skalet.space=…&skalet.invite=…). A net game (its own netcode, zirbel.json's players.max above 1) gets the
// space through the page (spaces.bridge), and its net module joins it with via: 'parent', never holding a credential. A
// game sharing state (zirbel.send and onRoom, a git clone's .zirbel/game.json with maxPlayers and no net) plays over the
// built-in rules shared-state-v1: each player's state is its member's value, the room its members. Where the host can't
// open one, a space in the page lets the game play alone.
import type { CatalogGame } from './game-load.ts';

type Member = { id: string; n: number; name: string; role: 'participant' | 'observer'; connected: boolean };
type Space = {
  readonly member: { id: string; name: string; role: 'participant' | 'observer' };
  readonly members: readonly Member[];
  readonly state: unknown;
  on(event: 'state' | 'members' | 'closed', listener: () => void): () => void;
  act(action: unknown): void;
  leave(): Promise<void>;
};
type Spaces = {
  open(options: object): Promise<{ space: string; link: string }>;
  join(options: object): Promise<Space>;
  bridge(frame: HTMLIFrameElement, space: Space, options: { onLeave?(): void }): () => void;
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

/** Whether an address names a space to join. */
const namesSpace = (hash: string) => /(?:^#|&)skalet\.space=[0-9a-f]{12}(?:&|$)/.test(hash);

/** The link that brings another screen into the space: this page on the lan listener's address, the space in its hash. */
function playLink(spaceLink: string, game: string) {
  const url = new URL(spaceLink);
  url.pathname = '/';
  url.search = '?game=' + encodeURIComponent(game);
  return url.href;
}

const seatOf = (member: Member) => ({
  id: member.id,
  name: member.name,
  role: member.role === 'observer' ? ('spectator' as const) : ('player' as const),
  connected: member.connected,
});

/** The session of a game for several screens: invite is the link for other screens (none for one joined by a link);
 *  room hears a game sharing state's room as it changes. */
export async function gameSession(game: CatalogGame, options: { name: string; room(room: Room): void }) {
  const spaces = await spacesSdk();
  if (!spaces) return undefined;
  const rules = game.shared ? 'shared-state-v1' : null;
  const binary = Boolean(game.net);
  let space: Space | undefined;
  let invite: string | undefined;
  if (namesSpace(location.hash)) {
    const link = location.href;
    space = await spaces.join({ link, name: options.name, role: 'participant', binary }).catch(() => undefined);
    history.replaceState(null, '', location.pathname + location.search);
    if (space) invite = link;
  } else {
    try {
      const opened = await spaces.open({
        rules,
        listener: 'play',
        members: { participants: game.maxPlayers, observers: 4 },
        binary,
        graceSeconds: 60,
      });
      space = await spaces.join({ link: opened.link, name: options.name, role: 'participant', binary });
      invite = playLink(opened.link, game.id);
    } catch (reason) {
      console.warn('Zirbel: no space for others to join', reason);
    }
  }
  space ??= await spaces.join({ link: location.origin + location.pathname, rules, binary }).catch(() => undefined);
  if (!space) return undefined;
  const joined = space;
  const ends: (() => void)[] = [];
  const room = () => {
    const self = joined.members.find((member) => member.id === joined.member.id);
    const state = joined.state;
    options.room({
      self: self ? seatOf(self) : { ...joined.member, role: 'player', connected: true },
      seats: joined.members.map(seatOf),
      states:
        typeof state === 'object' && state !== null && !Array.isArray(state) ? (state as Record<string, unknown>) : {},
    });
  };
  if (game.shared) {
    ends.push(joined.on('state', room), joined.on('members', room));
    room();
  }
  // A game sharing state may send every frame: the latest goes, at most 20 times a second.
  let latest: unknown;
  let timer: ReturnType<typeof setTimeout> | undefined;
  return {
    invite,
    /** Shares the space with the game's frame (a net game), until end. */
    bridge(frame: HTMLIFrameElement) {
      if (game.net) ends.push(spaces.bridge(frame, joined, {}));
    },
    /** This player's state, from a game sharing state. */
    send(state: unknown) {
      if (!game.shared || joined.member.role !== 'participant') return;
      latest = state;
      timer ??= setTimeout(() => {
        timer = undefined;
        try {
          joined.act(latest);
        } catch {
          // over the space's limits: dropped, as the hosts drop it
        }
      }, 50);
    },
    room,
    end() {
      clearTimeout(timer);
      for (const end of ends.splice(0)) end();
      void joined.leave().catch(() => {});
    },
  };
}
