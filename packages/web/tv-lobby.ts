// The TV page's lobby (tv.ts): big tiles of the games the owner offers, and a new session's QR code, which the others
// scan with a phone to join it (the lobby page with the session's token, lobby.ts). Its own listener's /lobby/ API
// answers it as it answers the lobby page, for a seat named "TV".
import { qrPicture } from './qr.ts';

type Game = { release: string; title: string; players: { min: number; max: number }; multiplayer: boolean };
/** link: the lobby's address for other devices, on the LAN listener. */
export type LobbyState = { games: Game[]; link: string | null };
type Context = {
  call: <T>(path: string, value?: object) => Promise<T>;
  /** Goes into a game's player page by the link the lobby handed back. */
  go: (link: string) => void;
  focus: (key: string) => void;
  say: (text: string) => void;
  /** Reads the lobby again, as the page comes back to it. */
  refresh: () => void;
  /** Whether this browser can play games (tv.ts checks), and the lobby's address for other devices. */
  canPlay: boolean;
  base: () => string;
};

const SEAT_NAME = 'TV';
const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, className?: string) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
};

function tile(key: string, title: string, lines: string[], action: string, act: () => void) {
  const item = el('li');
  const button = el('button', undefined, 'tile');
  button.type = 'button';
  button.dataset.nav = '';
  button.dataset.key = key;
  button.append(el('strong', title), ...lines.map((line) => el('small', line)), el('span', action, 'action'));
  button.setAttribute('aria-label', action + ': ' + title);
  button.addEventListener('click', act);
  item.append(button);
  return item;
}

const seats = (game: Game) => (game.players.max === 1 ? '1 player' : 'Up to ' + game.players.max + ' players');
/** What a game's tile says it does: here, where games can play, a session or a game alone; else a phone plays it. */
function gameAction(canPlay: boolean, multiplayer: boolean) {
  if (!canPlay) return 'Play on a phone';
  return multiplayer ? 'Start a session' : 'Play';
}

type View = 'home' | 'started' | 'elsewhere';
/** Where each view puts the focus first. */
const VIEW_FOCUS: Record<View, string> = { home: '', started: 'go-in', elsewhere: 'elsewhere-back' };

export class TvLobby {
  private view: View = 'home';
  private busy = false;

  private readonly context: Context;

  constructor(context: Context) {
    this.context = context;
    for (const id of ['started-back', 'elsewhere-back']) byId(id).addEventListener('click', () => this.show('home'));
  }

  get current() {
    return this.view;
  }

  render(state: LobbyState) {
    const { canPlay } = this.context;
    byId('games').replaceChildren(
      ...state.games.map((game) =>
        tile(
          'game:' + game.release,
          game.title,
          [seats(game)],
          gameAction(canPlay, game.multiplayer),
          () => void this.start(game),
        ),
      ),
    );
    byId('no-games').hidden = state.games.length > 0;
  }

  /** Back: from a step to the lobby; true when it went somewhere. */
  back() {
    if (this.view === 'home') return false;
    this.show('home');
    return true;
  }

  private show(view: View, focus?: string) {
    this.view = view;
    for (const id of ['home', 'started', 'elsewhere'] as const) byId(id).hidden = id !== view;
    if (view === 'home') this.context.refresh();
    this.context.focus(focus ?? VIEW_FOCUS[view]);
  }

  private async attempt(work: () => Promise<void>) {
    if (this.busy) return;
    this.busy = true;
    this.context.say('');
    try {
      await work();
    } catch (reason) {
      this.context.say((reason as Error).message);
    } finally {
      this.busy = false;
    }
  }

  private start(game: Game) {
    if (!this.context.canPlay) {
      this.elsewhere(game.title);
      return Promise.resolve();
    }
    return this.attempt(async () => {
      const { code, link } = await this.context.call<{ code: string | null; link: string }>('sessions', {
        release: game.release,
        name: SEAT_NAME,
      });
      if (!code) {
        this.context.go(link);
        return;
      }
      byId('go-in').onclick = () => this.context.go(link);
      // The lobby on a phone, with the session's token, which joins it at once.
      const invite = new URL(this.context.base());
      invite.searchParams.set('code', code);
      byId('session-qr').replaceChildren(await qrPicture(invite.href, 'QR code that joins this session'));
      this.show('started');
    });
  }

  /** A browser that can't play games here: the lobby on a phone or a laptop, by its QR code. */
  private elsewhere(title: string) {
    byId('elsewhere-title').textContent = 'Play ' + title + ' on a phone or a laptop';
    void qrPicture(this.context.base(), 'QR code that opens the lobby').then((picture) =>
      byId('elsewhere-qr').replaceChildren(picture),
    );
    byId('elsewhere-link').textContent = this.context.base();
    this.show('elsewhere');
  }
}
