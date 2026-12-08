// A pane's own library on a split screen (split.ts): its place, P(k), in its colour once a controller holds it (a player
// is called by its place alone); the games a pane plays (every
// game of the library but those that keep out of a split screen, zirbel.json's screen.split false) as small tiles, each
// its cover's picture (or its hue) and its title; and while nobody holds the pane, the phone card with a QR code of its
// seat's link, for a phone to take it. Whoever holds the pane picks: its controller's d-pad moves a selection of the
// pane's own (command) and A picks, the screen's keyboard does the same with the page's focus while the pane has the
// screen's focus, and a click or a tap picks a tile at once.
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
  const card = phoneCard({ size: 'small' });
  const pair = el('div', 'pane-pair');
  pair.append(card.element);
  const said = el('p', 'pane-said');
  said.setAttribute('role', 'status');
  box.append(head, list, pair, said);
  pane.append(box);

  function draw() {
    tiles.forEach((tile, at) => tile.classList.toggle('selected', at === selected));
  }
  draw();
  /** Whether the page's focus is in this library: then it follows the selection. */
  const focusedHere = () => box.contains(document.activeElement);

  return {
    element: box,
    /** Shows the library (the pane plays nothing) or hides it (it plays a game). */
    show(on: boolean) {
      box.hidden = !on;
    },
    /** Whether a controller holds the pane now (none: its card shows the seat's link, where there is one). */
    held(taken: boolean, link: Shown | undefined) {
      head.classList.toggle('held', taken);
      pair.hidden = taken || !link;
      if (!taken && link) void card.show({ link: link.link, hint: false });
      else card.hide();
    },
    /** A command from the pane's controller or the screen's keyboard: a direction moves the selection, choose picks. */
    command(what: Command) {
      if (what === 'back') return;
      if (what === 'choose') {
        const game = games[selected];
        if (game) options.pick(game, false);
        return;
      }
      const next = nextFocus(
        tiles.map((tile) => tile.getBoundingClientRect()),
        selected,
        what,
      );
      if (next === undefined) return;
      selected = next;
      draw();
      if (focusedHere()) tiles[selected]?.focus({ preventScroll: false });
    },
    /** Gives the page's focus to the selected tile: the pane has the screen's focus. */
    focus() {
      tiles[selected]?.focus();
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
