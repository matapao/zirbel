// The screen's remote on a split screen (split.ts): a playing pane's menu, which the remote comes into from the next
// pane's edge (Play, which gives the game the remote's keys, a game's keys being the game's; its games; its phone card),
// shown while it has the page's focus; the speaker on the pane that is heard; and the next pane past an edge.
import { nextFocus } from '../web/tv-focus.ts';
import type { Command } from '../web/tv-input.ts';

const SVG = 'http://www.w3.org/2000/svg';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** A speaker and its sound, which marks the pane that is heard. */
function speaker() {
  const picture = document.createElementNS(SVG, 'svg');
  picture.setAttribute('viewBox', '0 0 24 24');
  picture.setAttribute('aria-hidden', 'true');
  for (const [d, filled] of [
    ['M3 9h4l5-4v14l-5-4H3z', true],
    ['M15.5 8.5a5 5 0 0 1 0 7', false],
    ['M18.3 5.7a9 9 0 0 1 0 12.6', false],
  ] as const) {
    const path = document.createElementNS(SVG, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', filled ? 'currentColor' : 'none');
    if (!filled) {
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('stroke-linecap', 'round');
    }
    picture.append(path);
  }
  return picture;
}

/** Pane seat's menu and speaker, to put in its element; act hears which item was chosen. */
export function paneMenu(seat: number, act: Record<'play' | 'games' | 'phone', () => void>) {
  const menu = el('div', 'pane-menu');
  menu.setAttribute('role', 'toolbar');
  menu.setAttribute('aria-label', 'P' + seat);
  const item = (key: 'play' | 'games' | 'phone', label: string) => {
    const button = el('button', 'pane-menu-item', label);
    button.type = 'button';
    button.dataset.key = 'p' + seat + ':' + key;
    button.addEventListener('click', () => act[key]());
    menu.append(button);
    return button;
  };
  const items = { play: item('play', 'Play'), games: item('games', '‹ Games'), phone: item('phone', 'Phone') };
  const heard = el('span', 'pane-heard');
  heard.setAttribute('role', 'img');
  heard.setAttribute('aria-label', 'P' + seat + ': heard');
  heard.append(speaker());

  return {
    elements: [menu, heard] as const,
    /** The pane as it is now: a game (or none, and no menu), playing yet, a link for its seat's phone card, that card
     *  shown, and the pane heard. */
    draw(now: { game: boolean; playing: boolean; link: boolean; carded: boolean; heard: boolean }) {
      menu.hidden = !now.game;
      items.play.hidden = !now.playing;
      items.phone.hidden = !now.playing || !now.link;
      items.phone.setAttribute('aria-pressed', String(now.carded));
      heard.hidden = !now.heard;
    },
    /** Whether the page's focus is in the menu. */
    has: (node: Element | null) => menu.contains(node),
    /** Gives the page's focus to the menu's first item: Play, or before the game plays, its games. */
    focus() {
      (items.play.hidden ? items.games : items.play).focus();
    },
    /** The remote's arrow from the menu's item active: whether there was an item that way, which has the focus now. */
    move(active: Element, what: Command) {
      const shown = Object.values(items).filter((button) => !button.hidden);
      const next = nextFocus(
        shown.map((button) => button.getBoundingClientRect()),
        shown.indexOf(active as HTMLButtonElement),
        what,
      );
      if (next === undefined) return false;
      shown[next]?.focus();
      return true;
    },
  };
}

/** The pane next to panes[at] in a direction, from its element from (a tile or an item there): its index, or none. */
export function paneToward(panes: readonly Element[], at: number, from: Element, what: Command) {
  const others = panes.flatMap((_, index) => (index === at ? [] : [index]));
  const next = nextFocus(
    [from, ...others.map((index) => panes[index] ?? from)].map((node) => node.getBoundingClientRect()),
    0,
    what,
  );
  return next ? others[next - 1] : undefined;
}
