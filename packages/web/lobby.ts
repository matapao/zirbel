// The lobby page (public/lobby.html) every player listener serves at /: the games the owner offers, as the library's
// cartridges (game-cards.ts), each played on this device as it is chosen; and under them, a code to join a session
// with, an optional name, and the sessions being played. Mostly used on phones. It talks to its own listener's /lobby/
// alone, and goes only to the player links that listener hands back, with its own ?net= on them (lobby-link.ts), as a
// link goes, so the browser's Back comes back to it. Its QR codes hold its own address: the lobby's, to invite others,
// and with ?code= a session's, which opens the lobby with that code filled in.
import type { Credit, Maker, Stage } from '../sdk/looks.ts';
import { renderCards } from './game-cards.ts';
import { playerLink } from './lobby-link.ts';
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
type Session = { id: string; title: string; players: number; max: number; started: string };
/** pair and edit: on a box, its pages for those who own it and for those with a game's edit code. */
/** spaces: games with their own netcode are played together here now (the host's spaces kernel runs). */
type State = { games: Game[]; sessions: Session[]; pair: string | null; edit: string | null; spaces: boolean };

const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const nameField = byId<HTMLInputElement>('name');
const error = byId('error');
const home = byId('home');
const started = byId('started');
const joinCode = byId<HTMLInputElement>('join-code');
const NAME_KEY = 'zirbel-lobby-name';
/** Who plays, where nobody typed a name. */
const ANYONE = 'Player';
const REFRESH_MS = 5000;

try {
  nameField.value = localStorage.getItem(NAME_KEY) ?? '';
} catch {
  /* the name is typed again */
}
// A session's QR code opens the lobby with its code: whoever scanned it types a name and joins.
const invited = new URLSearchParams(location.search).get('code')?.trim().slice(0, joinCode.maxLength);
if (invited) {
  joinCode.value = invited;
  nameField.focus();
}
nameField.addEventListener('change', () => {
  try {
    localStorage.setItem(NAME_KEY, nameField.value.trim());
  } catch {
    /* kept for this page only */
  }
});

function el<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, className?: string) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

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

/** The name typed, kept for next time, or Player. */
function playerName() {
  const name = nameField.value.trim();
  if (!name) return ANYONE;
  try {
    localStorage.setItem(NAME_KEY, name);
  } catch {
    /* kept for this page only */
  }
  return name;
}

function ago(when: string) {
  const minutes = Math.max(0, Math.floor((Date.now() - Date.parse(when)) / 60_000));
  if (minutes < 1) return 'Started just now';
  if (minutes < 60) return 'Started ' + minutes + ' min ago';
  return 'Started ' + Math.floor(minutes / 60) + ' h ago';
}

async function attempt(button: HTMLButtonElement | undefined, work: () => Promise<void>) {
  error.textContent = '';
  if (button) button.disabled = true;
  try {
    await work();
  } catch (reason) {
    error.textContent = (reason as Error).message;
  } finally {
    if (button) button.disabled = false;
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
      void attempt(undefined, () => start(game)).finally(() => {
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
  const sessions = byId('sessions');
  sessions.replaceChildren(
    ...state.sessions.map((session) => {
      const item = el('li');
      item.dataset.session = session.id;
      const about = el('div');
      about.append(el('strong', session.title), el('small', ago(session.started)));
      const count = el('span', session.players + ' / ' + session.max, 'count');
      count.setAttribute('aria-label', session.players + ' of ' + session.max + ' players');
      item.append(about, count);
      return item;
    }),
  );
  byId('no-sessions').hidden = state.sessions.length > 0;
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

/** An address of this lobby: its QR code in frame, and the link itself in anchor. */
async function showAddress(address: string, frame: string, anchor: string, alt: string) {
  const link = byId<HTMLAnchorElement>(anchor);
  link.href = address;
  link.textContent = address;
  byId(frame).replaceChildren(await qrPicture(address, alt));
}

async function start(game: Game) {
  const { code, link } = await call<{ code: string | null; link: string }>('sessions', {
    release: game.release,
    name: playerName(),
  });
  const target = playerLink(link, location.href);
  if (!code) {
    location.assign(target);
    return;
  }
  byId('code').textContent = code;
  byId('code').setAttribute('aria-label', 'Code ' + code.split('').join(' '));
  byId<HTMLAnchorElement>('go-in').href = target;
  byId('session-qr').replaceChildren();
  home.hidden = true;
  started.hidden = false;
  byId('go-in').focus();
  // The code is enough to join by, should its QR code fail.
  await showAddress(
    location.origin + '/?code=' + encodeURIComponent(code),
    'session-qr',
    'session-link',
    'QR code that joins this session',
  );
}

byId('back').addEventListener('click', () => {
  started.hidden = true;
  home.hidden = false;
  void refresh();
});

// Inviting others to the lobby: its own address, as a QR code to scan.
const inviteToggle = byId<HTMLButtonElement>('invite-toggle');
inviteToggle.addEventListener(
  'click',
  () =>
    void attempt(inviteToggle, async () => {
      const invite = byId('invite');
      if (invite.hidden && !byId('lobby-qr').firstChild)
        await showAddress(location.origin + '/', 'lobby-qr', 'lobby-link', 'QR code that opens this lobby');
      invite.hidden = !invite.hidden;
      inviteToggle.setAttribute('aria-expanded', String(!invite.hidden));
    }),
);

const joinForm = byId<HTMLFormElement>('join-form');
joinForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const button = joinForm.querySelector('button')!;
  void attempt(button, async () => {
    const code = joinCode.value;
    const { link } = await call<{ link: string }>('join', { code, name: playerName() });
    location.assign(playerLink(link, location.href));
  });
});

// A link the spaces kernel formed names a space alone (/join#skalet.space=…): the lobby finds its room on this listener
// and goes on to that room's player page, with the same credential.
const named = location.pathname === '/join' ? new URLSearchParams(location.hash.slice(1)).get('skalet.space') : null;
if (named && /^[0-9a-f]{12}$/.test(named)) {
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
  if (document.visibilityState === 'visible' && started.hidden) void refresh();
}, REFRESH_MS);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') void refresh();
});
void refresh();
