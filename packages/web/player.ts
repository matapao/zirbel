// The player page: a room's game for one seat, in its sandboxed frame (player-frame.ts), its lobby and join form, a net
// game's space, its controllers and Show on TV. A game is nothing but itself: no bar, the browser's Back leaves it, the
// connection's trouble is a toast, and the phone card shows how a phone joins while nobody holds P1, its More… the
// Controllers panel (player-card.ts).
import type { SeatInfo } from '../sdk/contracts.ts';
import { RoomClient, fetchRoom, type RoomInfo } from '../sdk/client.ts';
import { screenControllers, type Controllers } from './controllers.ts';
import { fromTv, TV_PAGE } from './tv-return.ts';
import { gameFrame } from './player-frame.ts';
import { playerCard, toast } from './player-card.ts';
import { handOver, joinSpace, spaceLink, type PageSpace, type Role } from './player-space.ts';

function byId<T extends HTMLElement>(id: string) {
  return document.getElementById(id) as T;
}
const room = location.pathname.split('/').at(-1) ?? '';
// A net game's space with its credential (player-space.ts); else an invitation, or a seat the lobby held for this person
// (#seat=<ticket>), which goes straight in.
const netLink = spaceLink(location.hash);
const ticket = !netLink && location.hash.startsWith('#seat=') ? location.hash.slice('#seat='.length) : '';
const invite = ticket || netLink ? '' : location.hash.slice(1);
const savedKey = 'zirbel-room:' + room;
const soloMessage = byId('message');
const lobby = byId('lobby');
const game = byId('game');
const form = byId<HTMLFormElement>('join-form');
const error = byId('error');
let info: RoomInfo;
let client: RoomClient | undefined;
let seat: SeatInfo | undefined;
let seats: SeatInfo[] = [];
let ready = false;
// The seat's own credential, which Show on TV hands to the box's screen, and the page's controllers once its game starts.
let seatCredential: string | undefined;
let controllers: Controllers | undefined;
// A net game's space, which this page holds and shares with the game's frame (player-frame.ts); handedOver once Show on
// TV gave its member to the TV.
let space: PageSpace | undefined;
let handedOver = false;

function saved() {
  try {
    return sessionStorage.getItem(savedKey) ?? '';
  } catch {
    return '';
  }
}
function remember(credential?: string) {
  try {
    if (credential) sessionStorage.setItem(savedKey, credential);
    else sessionStorage.removeItem(savedKey);
  } catch {
    /* Sessions can still play when browser storage is disabled. */
  }
}

/** The connection's trouble, as a toast: Connecting… only when it takes a while, and nothing once connected. */
let troubleTimer: ReturnType<typeof setTimeout> | undefined;
function connection(status: string) {
  clearTimeout(troubleTimer);
  if (!status || status === 'Connected') {
    toast('');
    return;
  }
  troubleTimer = setTimeout(() => toast(status, 0), status === 'Connecting…' ? 2000 : 0);
}
// This page as a screen once its game starts: its controllers, the phone card, and the panel the card's More… opens. In
// the editor's preview it reads only the device's own gamepads, and shows neither.
const controllersPanel = byId('controllers-panel');
let panel: { draw(): void } | undefined;
const card = playerCard(byId('game'), {
  controllers: () => controllers,
  more: () => toggleControllers(),
});
function toggleControllers(open = controllersPanel.hidden !== false) {
  controllersPanel.hidden = !open;
  card.panel(open);
  card.draw();
  if (open)
    void import('./controllers-panel.ts').then(({ controllersPanel: drawn }) => {
      panel ??= drawn(controllersPanel, controllers!, {
        showOnTv: () => void showOnTv(),
        close: () => toggleControllers(false),
      });
      panel.draw();
    });
}
function startControllers() {
  if (controllers) return;
  const open = document.body.dataset.preview === undefined;
  controllers = screenControllers({
    open,
    onChange: () => {
      if (!controllersPanel.hidden) panel?.draw();
      card.draw();
    },
    onShown: onTv,
    // The TV goes to a game shown on it: the member it holds here leaves, so the SDK seats it by the link's ticket.
    onLeaving: () => {
      if (space) {
        handedOver = true;
        void space.leave();
        space = undefined;
      }
    },
  });
}
// Show on TV: the box's screen takes this seat (a net game's member hands its place over), and this page controls it.
async function showOnTv() {
  let link: string | undefined;
  if (space) {
    link = await handOver(room, space).catch((reason: unknown) => {
      error.textContent = (reason as Error).message;
      return undefined;
    });
  } else if (seatCredential) link = '/join/' + room + '#seat=' + seatCredential;
  if (link) controllers?.show(link);
}
function onTv(code: string) {
  client?.stop(false);
  remember();
  // The TV takes this member's place, which this page doesn't leave: the kernel ends its connection as replaced.
  if (space) {
    handedOver = true;
    space = undefined;
  }
  showLobby();
  controllers?.close();
  controllers = undefined;
  toggleControllers(false);
  card.draw();
  lobby.hidden = true;
  byId('tv-pad').hidden = false;
  void import('./tv-pad.ts').then(({ controlTv }) =>
    controlTv(code, { place: byId('tv-pad-place'), status: byId('tv-pad-status') }),
  );
}

// A game the TV page went into links back there when it ends; the browser's Back goes there too.
if (fromTv()) byId<HTMLAnchorElement>('to-lobby').href = TV_PAGE;
/** The game ends here (it left its session): this page lets go of its seat and says why. */
function endGame(message: string) {
  client?.stop();
  remember();
  if (space) {
    void space.leave();
    space = undefined;
  }
  showLobby(message);
  byId('to-lobby').hidden = false;
}

const authored = gameFrame({
  room,
  error,
  info: () => info,
  seat: () => seat,
  seats: () => seats,
  controllers: () => controllers,
  send: (value) => client?.send(value),
});

function showLobby(message = '') {
  authored.close();
  ready = false;
  game.hidden = true;
  lobby.hidden = false;
  form.hidden = !(invite || netLink?.invite) || Boolean(info?.solo) || Boolean(space);
  byId('to-lobby').hidden = !ticket;
  soloMessage.textContent = message;
  connection('');
  card.draw();
}

function showGame() {
  if (ready || !info.gameUrl) return;
  ready = true;
  lobby.hidden = true;
  game.hidden = false;
  // In the editor the game fills its pane, with nothing of the player's around it.
  if (info.solo && window.parent !== window && new URLSearchParams(location.search).has('preview'))
    document.body.dataset.preview = '';
  startControllers();
  authored.open(game, info.gameUrl);
}

const ENDED: Record<string, string> = {
  replaced: 'This seat is in use on another screen now.',
  lost: 'The connection to this session was lost.',
  'credential-expired': 'This seat has expired. Join again from the lobby.',
  refused: 'This seat has expired. Join again from the lobby.',
  left: 'You left the room.',
};
/** Joins a net game's space, as the link says or as the join form asks, proves to the host which member this page is,
 *  for the room's info, and starts the game in it. */
async function enterSpace(asked?: { name: string; role: Role }) {
  if (!netLink) return;
  connection('Connecting…');
  const joined = await joinSpace(netLink, asked);
  // Shared with the game's frame at once, so what the others send waits for the game, which loads once the page has the
  // room's info. A game that left the session and didn't come back gives up this page's place in it too.
  await authored.share(joined, () => {
    if (joined === space) endGame('The game left the session.');
  });
  try {
    info = await fetchRoom<RoomInfo>(room, 'info', undefined, await joined.proof());
  } catch (reason) {
    void joined.leave();
    showLobby();
    throw reason;
  }
  describe();
  space = joined;
  joined.on('status', (status) => {
    if (joined === space) connection(status === 'reconnecting' ? 'Reconnecting…' : '');
  });
  joined.on('closed', ({ reason }) => {
    if (joined !== space || handedOver) return;
    space = undefined;
    showLobby(ENDED[reason] ?? 'This session has ended.');
    form.hidden = true;
  });
  connection('');
  showGame();
}

function connect(credential: string) {
  client = new RoomClient(
    room,
    info.manifest.releaseId,
    credential,
    (message) => {
      switch (message.type) {
        case 'welcome':
          seat = message.seat;
          seatCredential = message.resume;
          remember(message.resume);
          error.textContent = '';
          authored.update();
          showGame();
          break;
        case 'snapshot':
          seats = message.seats;
          authored.states(message.state);
          break;
        case 'closed':
          remember();
          showLobby(message.message);
          form.hidden = true;
          break;
        case 'error':
          if (message.code === 'expired') {
            remember();
            showLobby(message.message);
          } else error.textContent = message.message;
          break;
      }
    },
    connection,
  );
  connection('Connecting…');
  client.open();
}

form.addEventListener('submit', (event) => void reserveSeat(event));
async function reserveSeat(event: SubmitEvent) {
  event.preventDefault();
  const values = new FormData(form);
  const submit = form.querySelector('button')!;
  submit.disabled = true;
  error.textContent = '';
  try {
    const name = values.get('name');
    if (netLink)
      await enterSpace({
        name: typeof name === 'string' ? name.trim() : '',
        role: values.get('role') === 'spectator' ? 'observer' : 'participant',
      });
    else {
      const { ticket } = await fetchRoom<{ ticket: string }>(room, 'reserve', {
        invite,
        name: values.get('name'),
        role: values.get('role'),
      });
      connect(ticket);
    }
  } catch (reason) {
    error.textContent = (reason as Error).message;
  } finally {
    submit.disabled = false;
  }
}

/** The badge beside the title: the session's code, else which playtest this is. */
function badgeText(session: RoomInfo) {
  if (session.code) return 'Code ' + session.code;
  if (session.development) return 'Development playtest';
  return session.solo && !ticket ? 'Local playtest' : '';
}

/** The room's title, description and badge, from its info. */
function describe() {
  document.title = info.manifest.title + ' · Zirbel';
  byId('lobby-title').textContent = info.manifest.title;
  byId('badge').textContent = badgeText(info);
}

try {
  // A net game's room is for its space's members: an invitation asks for a name first; a ticket, or the member this tab
  // holds, goes straight in. Else a seat kept from before, the one the lobby held, or the invitation's.
  if (netLink) await (netLink.invite ? Promise.resolve(showLobby()) : enterSpace());
  else {
    const link = ticket || invite;
    let credential = saved() || link;
    if (!credential) throw new Error('Open the complete invitation link from the room owner.');
    try {
      info = await fetchRoom<RoomInfo>(room, 'info', undefined, credential);
    } catch (error) {
      if (!link || credential === link)
        throw ticket ? new Error('This seat has expired. Join again from the lobby.') : error;
      remember();
      credential = link;
      info = await fetchRoom<RoomInfo>(room, 'info', undefined, credential);
    }
    describe();
    if (credential !== invite) connect(credential);
    else if (info.solo) {
      const { ticket } = await fetchRoom<{ ticket: string }>(room, 'reserve', {
        invite,
        name: 'Explorer',
        role: 'player',
      });
      connect(ticket);
    } else showLobby();
  }
} catch (reason) {
  showLobby((reason as Error).message);
  form.hidden = true;
}
