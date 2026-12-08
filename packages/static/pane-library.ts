// A pane's own library on a split screen (split.ts): its place, P(k), in its colour once a controller holds it (a player
// is called by its place alone); the games a pane plays (every
// game of the library but those that keep out of a split screen, zirbel.json's screen.split false) as small tiles, each
// its cover's picture (or its hue) and its title; and while nobody holds the pane, the phone card with a QR code of its
// seat's link, for a phone to take it. Whoever holds the pane picks: its controller's d-pad moves a selection of the
// pane's own (command) and A picks, the screen's keyboard does the same with the page's focus while the pane has the
// screen's focus, and a click or a tap picks a tile at once. A question in place of the tiles (ask) asks the same way,
// its first answer selected, and B or Back takes it back.
import { phoneCard, type Shown } from '../web/phone-card.ts';
import { nextFocus } from '../web/tv-focus.ts';
import { PLACE_COLORS } from '../web/tv-places.ts';
import type { Command } from '../web/tv-input.ts';
import type { CatalogGame } from './game-load.ts';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** Draws pane place's library into pane; pick hears the game chosen, and by whom. */
export function paneLibrary(
  pane: HTMLElement,
  options: {
    place: number;
    games: readonly CatalogGame[];
    /** own: the screen's own click, tap or key picked it, not the pane's controller. */
    pick(game: CatalogGame, own: boolean): void;
  },
) {
  const { place, games } = options;
  const box = el('section', 'pane-library');
  box.setAttribute('aria-label', 'P' + place + ': games');
  const head = el('header', 'pane-head');
  head.style.setProperty('--seat', PLACE_COLORS[place - 1] ?? PLACE_COLORS[0]);
  head.append(el('b', 'pane-place', 'P' + place));
  const list = el('ul', 'pane-games');
  let selected = 0;
  const tiles = games.map((game, at) => {
    const item = el('li');
    const tile = el('button', 'pane-game');
    tile.type = 'button';
    tile.dataset.key = 'p' + place + ':' + game.id;
    tile.style.setProperty('--hue', String(game.hue));
    tile.setAttribute('aria-label', 'Play ' + game.title + ' as P' + place);
    const art = el('span', 'pane-art');
    if (game.cover) {
      const picture = el('img');
      picture.alt = '';
      picture.decoding = 'async';
      const [x, y] = game.focus ?? [0.5, 0.5];
      picture.style.objectPosition = x * 100 + '% ' + y * 100 + '%';
      picture.addEventListener('error', () => picture.remove());
      picture.src = 'games/' + encodeURIComponent(game.id) + '/' + game.cover;
      art.append(picture);
    }
    tile.append(art, el('span', 'pane-title', game.title));
    tile.addEventListener('focus', () => {
      selected = at;
      draw();
    });
    tile.addEventListener('click', () => {
      selected = at;
      draw();
      options.pick(game, true);
    });
    item.append(tile);
    list.append(item);
    return tile;
  });
  /** The question asked in place of the tiles, with its answers and the one selected. */
  let asked: { answers: HTMLButtonElement[]; at: number; answer(at: number | undefined): void } | undefined;
  const card = phoneCard({ size: 'small' });
  const pair = el('div', 'pane-pair');
  pair.append(card.element);
  const said = el('p', 'pane-said');
  said.setAttribute('role', 'status');
  const question = el('div', 'pane-ask');
  question.setAttribute('role', 'group');
  question.hidden = true;
  box.append(head, list, question, pair, said);
  pane.append(box);

  function draw() {
    tiles.forEach((tile, at) => tile.classList.toggle('selected', at === selected));
    asked?.answers.forEach((answer, at) => answer.classList.toggle('selected', at === asked?.at));
  }
  draw();
  /** Whether the page's focus is in this library: then it follows the selection. */
  const focusedHere = () => box.contains(document.activeElement);
  /** The question goes, answered (at) or not, and the tiles come back. */
  function answered(at: number | undefined) {
    const was = asked;
    if (!was) return;
    const here = focusedHere();
    asked = undefined;
    question.hidden = true;
    question.replaceChildren();
    list.hidden = false;
    if (here) tiles[selected]?.focus();
    was.answer(at);
  }

  return {
    element: box,
    /** Shows the library (the pane plays nothing) or hides it (it plays a game, and a question goes unanswered). */
    show(on: boolean) {
      if (!on && asked) answered(undefined);
      box.hidden = !on;
    },
    /** Asks title in place of the tiles: each answer a button, the first selected; answer hears which, or none. */
    ask(title: string, answers: readonly { key: string; label: string }[], answer: (at: number | undefined) => void) {
      if (asked) answered(undefined);
      const here = focusedHere();
      question.setAttribute('aria-label', title);
      const buttons = answers.map(({ key, label }, at) => {
        const button = el('button', 'pane-answer', label);
        button.type = 'button';
        button.dataset.key = 'p' + place + ':' + key;
        button.addEventListener('focus', () => {
          if (asked) asked.at = at;
          draw();
        });
        button.addEventListener('click', () => answered(at));
        return button;
      });
      question.replaceChildren(el('p', 'pane-ask-title', title), ...buttons);
      asked = { answers: buttons, at: 0, answer };
      list.hidden = true;
      question.hidden = false;
      draw();
      if (here) buttons[0]?.focus();
    },
    /** Whether a question is asked now. */
    asking: () => asked !== undefined,
    /** Whether a controller holds the pane now (none: its card shows the seat's link, where there is one). */
    held(taken: boolean, link: Shown | undefined) {
      head.classList.toggle('held', taken);
      pair.hidden = taken || !link;
      if (!taken && link) void card.show({ link: link.link, hint: false });
      else card.hide();
    },
    /** A command from the pane's controller or the screen's keyboard: a direction moves the selection, choose picks.
     *  Whether it took it: none for a direction with no tile or answer that way (the screen's remote goes on to the
     *  next pane there, split.ts), or for Back with no question. */
    command(what: Command) {
      if (asked) {
        if (what === 'back' || what === 'choose') {
          answered(what === 'back' ? undefined : asked.at);
          return true;
        }
        const at = asked.at + (what === 'up' || what === 'left' ? -1 : 1);
        if (at < 0 || at >= asked.answers.length) return false;
        asked.at = at;
        draw();
        if (focusedHere()) asked.answers[at]?.focus();
        return true;
      }
      if (what === 'back') return false;
      if (what === 'choose') {
        const game = games[selected];
        if (game) options.pick(game, false);
        return true;
      }
      const next = nextFocus(
        tiles.map((tile) => tile.getBoundingClientRect()),
        selected,
        what,
      );
      if (next === undefined) return false;
      selected = next;
      draw();
      if (focusedHere()) tiles[selected]?.focus({ preventScroll: false });
      return true;
    },
    /** Gives the page's focus to the selected tile, or answer: the pane has the screen's focus. */
    focus() {
      (asked ? asked.answers[asked.at] : tiles[selected])?.focus();
    },
    /** What to say in the pane: why its game could not start. */
    say(text: string) {
      said.textContent = text;
    },
    remove() {
      card.remove();
      box.remove();
    },
  };
}
