// How many play on this screen: asked as a game for several on one screen starts (zirbel.json's screen.players above
// 1), and as the library's Split screen opens (2 to 4, split.ts), drawn as a terminal draws a window, in monospace and
// hairlines. A choice for each count, 1 (or 2) to the most, each with a miniature of its split, and a larger miniature of
// the one in focus, as this screen would split now. Any controller's d-pad, a remote's or keyboard's arrows, and a
// pointer move between them (the page's own focus, data-nav); one press picks: A, OK, Enter, a click or a tap, or a
// digit on the keyboard.
import type { Orientation } from './pane-grid.ts';
import { paneGrid, placeCells } from './pane-grid.ts';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text = '') {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** A miniature of count panes as this screen splits into them, each cell named P1 to Pk when named. */
function miniature(count: number, orientation: Orientation, named: boolean) {
  const grid = el('span', 'mini');
  grid.setAttribute('aria-hidden', 'true');
  const cells = Array.from({ length: count }, (_, at) => el('span', 'mini-cell', named ? 'P' + (at + 1) : ''));
  grid.append(...cells);
  const lay = () => {
    grid.style.aspectRatio = innerWidth + ' / ' + innerHeight;
    placeCells(grid, cells, paneGrid(count, innerWidth, innerHeight, orientation));
  };
  lay();
  return { grid, lay };
}

/** Draws the picker into view for a game of title for up to most on one screen (from least, 1 unless it says); pick
 *  hears the count chosen. */
export function panePicker(
  view: HTMLElement,
  options: { title: string; most: number; least?: number; orientation: Orientation; pick(count: number): void },
) {
  const least = Math.max(1, Math.min(options.least ?? 1, options.most));
  const box = el('section', 'picker');
  box.setAttribute('aria-labelledby', 'picker-title');
  const frame = el('div', 'picker-frame');
  const head = el('h2', 'picker-title', options.title);
  head.id = 'picker-title';
  const question = el('p', 'picker-question', 'How many play on this screen?');
  const choices = el('div', 'picker-choices');
  choices.setAttribute('role', 'group');
  choices.setAttribute('aria-label', 'Players on this screen');
  const lays: (() => void)[] = [];
  const preview = el('div', 'picker-preview');
  let previewed = 0;
  const show = (count: number) => {
    if (count === previewed) return;
    previewed = count;
    const big = miniature(count, options.orientation, true);
    preview.replaceChildren(big.grid);
    preview.dataset.count = String(count);
    lays[0] = big.lay;
  };
  lays.push(() => {});
  for (let count = least; count <= options.most; count++) {
    const choice = el('button', 'picker-choice');
    choice.type = 'button';
    choice.dataset.nav = '';
    choice.dataset.key = 'panes:' + count;
    choice.setAttribute('aria-label', count === 1 ? '1 player' : count + ' players');
    const small = miniature(count, options.orientation, false);
    lays.push(small.lay);
    choice.append(el('span', 'picker-count', String(count)), small.grid);
    choice.addEventListener('focus', () => show(count));
    choice.addEventListener('pointerenter', () => show(count));
    choice.addEventListener('click', () => options.pick(count));
    choices.append(choice);
  }
  const help = el('p', 'picker-help', '←→ choose · A or Enter starts · Back leaves');
  frame.append(head, question, choices, preview, help);
  box.append(frame);
  view.append(box);
  show(options.most);
  const relay = () => lays.forEach((lay) => lay());
  addEventListener('resize', relay);

  return {
    /** The choice that takes focus first: the most, which a game for several is for. */
    first: 'panes:' + options.most,
    /** A key pressed while the picker shows: a digit picks that count; whether it was one. */
    key(event: KeyboardEvent) {
      const count = /^Digit([1-8])$/.exec(event.code)?.[1] ?? /^Numpad([1-8])$/.exec(event.code)?.[1];
      if (!count || Number(count) > options.most || Number(count) < least) return false;
      options.pick(Number(count));
      return true;
    },
    remove() {
      removeEventListener('resize', relay);
      box.remove();
    },
  };
}
