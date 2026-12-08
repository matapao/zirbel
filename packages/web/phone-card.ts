// The phone card: how a phone joins a screen, for someone who has never done it. A phone's outline, "Play with your
// phone" and the code to type at the door, a QR code of the controller's link on a white quiet zone, and the line that
// says what to do with it. One card in three sizes: small in the static player's library (the hint only while nobody
// has joined), corner in a game (bottom left, its QR code big enough to scan across a room), and pane in a split
// screen's pane (centred, with the pane's place). public/phone-card.css draws it. It never takes focus from the game
// (nothing in it is focusable but More…, which a click doesn't focus) and only the card takes the pointer, never the
// space around it. Shown, it breathes now and then, unless the person asked for less motion.
import { qrPicture } from './qr.ts';

type CardSize = 'small' | 'corner' | 'pane';
export type CardOptions = {
  size: CardSize;
  /** A pane's place, P1 to P8, shown large on a pane's card. */
  place?: number;
  /** More…: what the card's small button opens (the hosts' Controllers panel); none, no button. */
  more?: () => void;
};
export type Shown = { link: string; code?: string | null | undefined; hint?: boolean };

const SVG = 'http://www.w3.org/2000/svg';
const HINT = 'Scan with your phone’s camera to use it as a controller';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, text = '') {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** A phone's outline: its body, its screen and its button. */
export function phoneOutline() {
  const picture = document.createElementNS(SVG, 'svg');
  picture.setAttribute('viewBox', '0 0 16 24');
  picture.setAttribute('class', 'phone-card-phone');
  picture.setAttribute('aria-hidden', 'true');
  const part = (tag: string, attributes: Record<string, string>) => {
    const node = document.createElementNS(SVG, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    picture.append(node);
  };
  part('rect', { x: '1.5', y: '1', width: '13', height: '22', rx: '2.6', fill: 'none', stroke: 'currentColor' });
  part('rect', { x: '3.6', y: '4', width: '8.8', height: '13.5', rx: '0.6', fill: 'currentColor', opacity: '0.28' });
  part('circle', { cx: '8', cy: '20.2', r: '1.1', fill: 'currentColor' });
  return picture;
}

/** A card, not yet shown: put its element where it goes, then show() it with a link. */
export function phoneCard(options: CardOptions) {
  const card = el('aside', 'phone-card card-' + options.size);
  card.setAttribute('aria-label', options.place === undefined ? 'Play with your phone' : 'P' + options.place);
  card.dataset.state = 'hidden';
  const qr = el('span', 'phone-card-qr');
  const text = el('span', 'phone-card-text');
  const code = el('b', 'phone-card-code');
  const codeLine = el('span', 'phone-card-at');
  codeLine.append(el('span', 'phone-card-dot', ' · '), code);
  const title = el('span', 'phone-card-title');
  title.append(phoneOutline(), el('span', '', 'Play with your phone'), codeLine);
  const hint = el('span', 'phone-card-hint', HINT);
  if (options.place !== undefined) text.append(el('span', 'phone-card-place', 'P' + options.place));
  text.append(title, hint);
  if (options.more) {
    const more = el('button', 'phone-card-more', 'More…');
    more.type = 'button';
    more.tabIndex = -1;
    more.addEventListener('click', () => options.more?.());
    text.append(more);
  }
  card.append(qr, text);
  // A press on the card leaves the focus where it was: in the game.
  card.addEventListener('mousedown', (event) => event.preventDefault());

  let shownLink = '';
  let drawing = 0;
  return {
    element: card,
    /** The link the card's QR code holds now: '' while it shows none. */
    get link() {
      return card.dataset.state === 'shown' ? shownLink : '';
    },
    /** Shows the card with the controller's link (and the code at the door, and the hint unless hint is false). */
    async show({ link, code: typed, hint: withHint = true }: Shown) {
      code.textContent = typed ?? '';
      codeLine.hidden = !typed;
      hint.hidden = !withHint;
      card.dataset.link = link;
      card.dataset.state = 'shown';
      if (link === shownLink) return;
      shownLink = link;
      const turn = ++drawing;
      const picture = await qrPicture(link, 'QR code: a phone that scans it becomes a controller');
      if (turn === drawing) qr.replaceChildren(picture);
    },
    /** Fades the card out; it keeps its QR code for when it comes back. */
    hide() {
      card.dataset.state = 'hidden';
    },
    /** Takes the card off the page. */
    remove() {
      card.remove();
    },
  };
}

export type PhoneCard = ReturnType<typeof phoneCard>;
