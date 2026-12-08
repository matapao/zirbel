// The game library's cards, one look wherever Zirbel lists games (public/library.css): the static app's library
// (packages/static/view.ts), the lobby page (lobby.ts) and the editor's Library and recent games (library-cards.ts).
// Each game is a cartridge about the size of a handheld's: its picture on the label (or a sunset in its hue), a badge
// for its stage, and its title, with a small flip (i) that turns it to its back: the lines its zirbel.json gives, who
// made it, the works it credits (sdk/looks.ts) and the page's own buttons. Choosing the card plays the game; a long
// press turns it, as the flip does. With nav (the static app's library, the lobby) the card and its flip are tiles a
// d-pad moves between (data-nav: the static app's own keys, tile-nav.ts the lobby's), the flip just under its card.
import type { Credit, Maker, Stage } from '../sdk/looks.ts';

export type CardGame = {
  /** The card's key, unique in its list: its play button's data-key, and its flip's with about: before it. */
  key: string;
  title: string;
  hue: number;
  /** Where its cover picture is, if it has one, and the point of it a crop keeps. */
  picture?: string | undefined;
  focus?: readonly [number, number] | undefined;
  stage?: Stage | undefined;
  back?: readonly string[] | undefined;
  madeBy?: Maker | undefined;
  credits?: readonly Credit[] | undefined;
  /** How many may play it at once. */
  players?: number | undefined;
};
/** A button of the page's: its label, and its name where the label alone doesn't say which game (Edit Pictured). */
type CardAction = { label: string; name?: string; run: () => void; kind?: 'primary' | 'danger' };
export type CardOptions<T extends CardGame> = {
  /** What choosing the card does: the game plays. */
  play(game: T): void;
  /** What its play button says before the title: Play, unless this says otherwise. */
  verb?(game: T): string;
  /** Buttons under the card (the editor's Edit). */
  actions?(game: T): CardAction[];
  /** Buttons on its back (the editor's Remove…). */
  backActions?(game: T): CardAction[];
  /** The card and its flip are tiles a d-pad moves between. */
  nav?: boolean;
};

/** Most cards in a row: more make rows as even as they can be. */
const MOST_IN_A_ROW = 6;
const LONG_PRESS_MS = 500;
/** The room a card's back keeps from the page's (or its dialog's) top and bottom, in pixels. */
const EDGE = 12;
const STAGE_NAMES: Record<Stage, string> = { alpha: 'Alpha', beta: 'Beta', released: '' };
let cards = 0;
/** The back that is open, which another opening, a press elsewhere or Escape closes. */
let turned: ((open: boolean) => void) | undefined;

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

/** A sunset over a grid in the game's hue, for a game without a picture. */
function sunset() {
  const art = el('span', 'cart-gen');
  art.setAttribute('aria-hidden', 'true');
  art.append(el('span', 'cart-sun'), el('span', 'cart-grid'));
  return art;
}

/** The cartridge's face: its grip, the zirbel on its shell, and the label with the picture and the stage. */
function face(game: CardGame) {
  const shell = el('span', 'cart-face');
  shell.setAttribute('aria-hidden', 'true');
  const label = el('span', 'cart-label');
  if (game.picture) {
    const picture = el('img', 'cart-art');
    picture.alt = '';
    picture.decoding = 'async';
    const [x, y] = game.focus ?? [0.5, 0.5];
    picture.style.objectPosition = x * 100 + '% ' + y * 100 + '%';
    picture.addEventListener('load', () => picture.classList.add('on'));
    picture.addEventListener('error', () => picture.replaceWith(sunset()));
    picture.src = game.picture;
    label.append(picture);
  } else label.append(sunset());
  // The shell's words are drawn by the style sheet, so the card's visible text stays inside its name, Play and the
  // title; the stage is told on the back.
  const stage = game.stage && STAGE_NAMES[game.stage];
  if (stage) {
    const badge = el('span', 'cart-stage');
    badge.dataset.name = stage;
    label.append(badge);
  }
  shell.append(el('span', 'cart-grip'), el('span', 'cart-brand'), label);
  return shell;
}

const players = (most: number | undefined) => {
  if (!most) return '';
  return most === 1 ? '1 player' : 'Up to ' + most + ' players';
};

/** Who made it, with a link to them where it has one. */
function madeBy(maker: Maker) {
  const line = el('p', 'cart-made', 'Made by ');
  line.append(maker.url ? outLink(maker.name, maker.url) : maker.name);
  return line;
}

/** A link out of the page, in a tab of its own. */
function outLink(text: string, url: string) {
  const link = el('a', '', text);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

/** A credited work as people read it: its slot, the work, its artist and licence, and a link to it where it has one. */
function creditLine(credit: Credit) {
  const line = el('li');
  if (credit.slot) line.append(el('span', 'cart-slot', credit.slot), ' ');
  line.append(credit.url ? outLink(credit.work, credit.url) : credit.work);
  if (credit.artist) line.append(' by ' + credit.artist);
  if (credit.license) line.append(' (' + credit.license + ')');
  return line;
}

function buttons(actions: readonly CardAction[], className: string) {
  const row = el('div', className);
  for (const action of actions) {
    const button = el('button', 'cart-action' + (action.kind ? ' ' + action.kind : ''), action.label);
    button.type = 'button';
    if (action.name) button.setAttribute('aria-label', action.name);
    button.addEventListener('click', () => action.run());
    row.append(button);
  }
  return row;
}

/** The back of a game's card: what its zirbel.json says of it, and the page's buttons. */
function backOf<T extends CardGame>(game: T, options: CardOptions<T>, id: string) {
  const back = el('div', 'cart-back');
  back.id = id;
  back.hidden = true;
  // A press on its text keeps it open: the card keeps the focus.
  back.tabIndex = -1;
  back.setAttribute('role', 'group');
  back.setAttribute('aria-label', 'About ' + game.title);
  const meta = [game.stage ? STAGE_NAMES[game.stage] : '', players(game.players)].filter(Boolean).join(' · ');
  back.append(el('h3', 'cart-name', game.title));
  if (meta) back.append(el('p', 'cart-meta', meta));
  if (game.back?.length) back.append(el('p', 'cart-lines', game.back.join(' ')));
  if (game.madeBy) back.append(madeBy(game.madeBy));
  if (game.credits?.length) {
    const list = el('ul', 'cart-credits');
    list.setAttribute('aria-label', 'Credits');
    list.append(...game.credits.map(creditLine));
    back.append(el('p', 'cart-credits-title', 'Credits'), list);
  }
  if (!game.back?.length && !game.madeBy && !game.credits?.length)
    back.append(el('p', 'cart-lines', 'Its maker hasn’t written its back yet.'));
  const actions = options.backActions?.(game) ?? [];
  if (actions.length) back.append(buttons(actions, 'cart-back-actions'));
  return back;
}

/** One game's card. */
function cardOf<T extends CardGame>(game: T, options: CardOptions<T>, index: number) {
  const card = el('li', 'cart');
  card.style.setProperty('--hue', String(game.hue));
  card.style.setProperty('--i', String(index));
  if (game.stage) card.dataset.stage = game.stage;
  const body = el('div', 'cart-body');
  const play = el('button', 'cart-play');
  play.type = 'button';
  play.dataset.key = game.key;
  play.setAttribute('aria-label', (options.verb?.(game) ?? 'Play') + ' ' + game.title);
  play.append(face(game));
  const flip = el('button', 'cart-flip', 'i');
  flip.type = 'button';
  flip.dataset.key = 'about:' + game.key;
  flip.setAttribute('aria-label', 'About ' + game.title);
  flip.setAttribute('aria-expanded', 'false');
  if (options.nav) {
    play.dataset.nav = '';
    flip.dataset.nav = '';
  }
  const title = el('span', 'cart-title', game.title);
  title.setAttribute('aria-hidden', 'true');
  const foot = el('span', 'cart-foot');
  foot.append(title, flip);
  body.append(play, foot);
  const back = backOf(game, options, 'cart-back-' + ++cards);
  flip.setAttribute('aria-controls', back.id);

  const turn = (open: boolean) => {
    if (open === (back.hidden === false)) return;
    if (open) turned?.(false);
    turned = open ? turn : undefined;
    back.hidden = !open;
    card.classList.toggle('turned', open);
    flip.setAttribute('aria-expanded', String(open));
    if (!open) return;
    // Beside the card where the page (or the dialog it is in) has room on its right, else on its left, else under it
    // toward the wider side.
    const frame = card.closest('dialog')?.getBoundingClientRect();
    const [start, end] = frame ? [frame.left, frame.right] : [0, document.documentElement.clientWidth];
    const at = card.getBoundingClientRect();
    const wide = back.offsetWidth + 24;
    const right = at.right + wide <= end;
    const left = at.left - wide >= start;
    back.classList.toggle('to-left', !right && (left || at.left + at.width / 2 > (start + end) / 2));
    back.classList.toggle('under', !right && !left);
    // Beside the card, a back taller than the room under the card's top moves up as far as the page lets it (a TV's
    // remote can't scroll the page), and scrolls in itself where it still doesn't fit.
    back.style.top = back.style.maxHeight = '';
    if (!right && !left) return;
    const [top, bottom] = [(frame?.top ?? 0) + EDGE, (frame?.bottom ?? document.documentElement.clientHeight) - EDGE];
    const up = Math.max(0, Math.min(at.top + back.offsetHeight - bottom, at.top - top));
    if (up > 0) back.style.top = -up + 'px';
    if (at.top - up + back.offsetHeight > bottom) back.style.maxHeight = Math.max(bottom - at.top + up, 160) + 'px';
  };
  flip.addEventListener('click', () => turn(back.hidden !== false));
  // Focus moving anywhere but to the flip or the back (the card's own play button too) turns the card again.
  card.addEventListener('focusout', (event) => {
    const to = event.relatedTarget;
    if (!(to instanceof Node && (to === flip || back.contains(to)))) turn(false);
  });
  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || back.hidden) return;
    turn(false);
    flip.focus();
  });

  // A long press turns the card, where a tap plays.
  let held: ReturnType<typeof setTimeout> | undefined;
  let longPress = false;
  play.addEventListener('pointerdown', (event) => {
    longPress = false;
    if (event.pointerType === 'mouse') return;
    clearTimeout(held);
    held = setTimeout(() => {
      longPress = true;
      turn(true);
    }, LONG_PRESS_MS);
  });
  for (const end of ['pointerup', 'pointercancel', 'pointerleave'] as const)
    play.addEventListener(end, () => clearTimeout(held));
  play.addEventListener('contextmenu', (event) => event.preventDefault());
  play.addEventListener('click', () => {
    if (longPress) {
      longPress = false;
      return;
    }
    options.play(game);
  });

  card.append(body, back);
  const actions = options.actions?.(game) ?? [];
  if (actions.length) card.append(buttons(actions, 'cart-actions'));
  return card;
}

/** Lists the games' cards in list, its rows as even as they can be. */
export function renderCards<T extends CardGame>(list: HTMLElement, games: readonly T[], options: CardOptions<T>) {
  turned?.(false);
  const rows = Math.max(1, Math.ceil(games.length / MOST_IN_A_ROW));
  list.classList.add('carts');
  list.style.setProperty('--n', String(Math.max(1, Math.ceil(games.length / rows))));
  list.replaceChildren(...games.map((game, index) => cardOf(game, options, index)));
}

// A press anywhere but on the open card closes its back.
document.addEventListener('pointerdown', (event) => {
  if (!(event.target instanceof Element) || !event.target.closest('.cart.turned')) turned?.(false);
});
