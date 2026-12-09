// The lobby page (public/lobby.html) every player listener serves at /: the games the owner offers, as the library's
// cartridges (game-cards.ts), each played on this device as it is chosen. Mostly used on phones. A session for several
// shows its QR code and link, which the others join it by: its own address with the session's token (?code=), which
// joins at once. It talks to its own listener's /lobby/ alone, and goes only to the player links that listener hands
// back, with its own ?net= on them (lobby-link.ts), as a link goes, so the browser's Back comes back to it.
import type { Credit, Maker, Stage } from '../sdk/looks.ts';
import { renderCards } from './game-cards.ts';
import { playerLink } from './lobby-link.ts';
import { spaceLink } from './player-space.ts';
import { qrPicture } from './qr.ts';
import { navigateTiles } from './tile-nav.ts';

/** An offered game with its looks (core/game-looks.ts): cover is its picture's name, served at /lobby/covers/<release>. */
type Game = {
  release: string;
  title: string;
  players: { min: number; max: number };
  multiplayer: boolean;
  hue: number;
  cover?: string;
  focus?: [number, number];
  stage?: Stage;
  back?: string[];
  madeBy?: Maker;
  credits?: Credit[];
};
/** pair and edit: on a box, its pages for those who own it and for those with a game's edit code. */
/** spaces: games with their own netcode are played together here now (the host's spaces kernel runs). */
type State = { games: Game[]; pair: string | null; edit: string | null; spaces: boolean };

const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const error = byId('error');
const home = byId('home');
const started = byId('started');
/** Who plays: the lobby asks nobody's name. */
const PLAYER = 'Player';
const REFRESH_MS = 5000;

async function call<T>(path: string, value?: object): Promise<T> {
  const response = await fetch(
    '/lobby/' + path,
    value ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(value) } : {},
  );
  const result = (await response.json().catch(() => ({}))) as { error?: unknown };
  if (!response.ok)
    throw new Error(typeof result.error === 'string' ? result.error : 'The lobby could not do that. Try again.');
  return result as T;
}

async function attempt(work: () => Promise<void>) {
  error.textContent = '';
  try {
    await work();
  } catch (reason) {
    error.textContent = (reason as Error).message;
  }
}

/** The games as they were last drawn: they are drawn again only when they change, so a card keeps its picture, its
 *  focus and its back across the refreshes. */
let shown = '';
let starting = false;
function renderGames(games: readonly Game[]) {
  const key = JSON.stringify(games);
  if (key === shown) return;
  shown = key;
  const cards = games.map((game) => ({
    ...game,
    key: 'release:' + game.release,
    picture: game.cover && '/lobby/covers/' + encodeURIComponent(game.release),
    players: game.players.max,
  }));
  renderCards(byId('games'), cards, {
    play: (card) => {
      const game = games.find((item) => item.release === card.release);
      if (!game || starting) return;
      starting = true;
      void attempt(() => start(game)).finally(() => {
        starting = false;
      });
    },
    nav: true,
  });
  byId('no-games').hidden = games.length > 0;
}

function render(state: State) {
  renderGames(state.games);
  byId('no-spaces').hidden = state.spaces;
  for (const [id, address] of [
    ['pair', state.pair],
    ['edit', state.edit],
  ] as const) {
    const anchor = byId<HTMLAnchorElement>(id);
    anchor.hidden = !address;
    if (address) anchor.href = address;
  }
}

async function refresh() {
  try {
    render(await call<State>('state'));
  } catch (reason) {
    error.textContent = (reason as Error).message;
  }
}

/** Starts a session of the game: one for several shows its QR code and link for the others first, the starter going in
 *  when they have it; one played alone goes in at once. The session's token (code) is in its link alone. */
async function start(game: Game) {
  const { code, link } = await call<{ code: string | null; link: string }>('sessions', {
    release: game.release,
    name: PLAYER,
  });
  const target = playerLink(link, location.href);
  if (!code) {
    location.assign(target);
    return;
  }
  byId<HTMLAnchorElement>('go-in').href = target;
  byId('session-qr').replaceChildren();
  home.hidden = true;
  started.hidden = false;
  byId('go-in').focus();
  // The link under the QR code says what it is, not its address, which holds the code: copied or shared, it joins too.
  const invitation = location.origin + '/?code=' + encodeURIComponent(code);
  byId<HTMLAnchorElement>('session-link').href = invitation;
  byId('session-qr').replaceChildren(await qrPicture(invitation, 'QR code that joins this session'));
}

/** Joins the session a link names by its token, and goes in; the lobby's own address stays behind, so Back comes back
 *  to the lobby rather than joining again. */
async function join(token: string) {
  const joining = byId('joining');
  home.hidden = true;
  joining.hidden = false;
  // The rest of its address as it was written: ?net= with its colons, say.
  const rest = location.search
    .slice(1)
    .split('&')
    .filter((pair) => pair && !pair.startsWith('code='))
    .join('&');
  history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
  try {
    const { link } = await call<{ link: string }>('join', { code: token, name: PLAYER });
    // A navigation before the page has loaded replaces its entry, and Back would leave the lobby behind.
    if (document.readyState !== 'complete') await new Promise((done) => addEventListener('load', done, { once: true }));
    location.assign(playerLink(link, location.href));
  } catch (reason) {
    joining.hidden = true;
    home.hidden = false;
    error.textContent = (reason as Error).message;
  }
}

// Back from the game can bring the lobby back as it was left (the browser's back/forward cache), still saying it joins:
// it is the lobby again, with its games as they are now.
addEventListener('pageshow', (event) => {
  if (!event.persisted) return;
  byId('joining').hidden = true;
  home.hidden = false;
  void refresh();
});

byId('back').addEventListener('click', () => {
  started.hidden = true;
  home.hidden = false;
  void refresh();
});

// A session's QR code or link: the lobby with its token, which joins it at once.
const invited = new URLSearchParams(location.search).get('code');
if (invited) void join(invited);

// A link the spaces kernel formed names a space alone (/join#join.space=…, or #skalet.space=… as it once did): the lobby
// finds its room on this listener and goes on to that room's player page, with the same credential.
const named = location.pathname === '/join' ? spaceLink(location.hash)?.space : undefined;
if (named) {
  home.hidden = true;
  void call<{ room: string }>('spaces/' + named).then(
    ({ room }) => location.replace('/join/' + room + location.search + location.hash),
    (reason: unknown) => {
      home.hidden = false;
      error.textContent = (reason as Error).message;
    },
  );
}

navigateTiles();
setInterval(() => {
  if (document.visibilityState === 'visible' && !home.hidden) void refresh();
}, REFRESH_MS);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') void refresh();
});
void refresh();
