// What the static player shows (index.html): the library's games as boxes on a shelf (zirbel.app's front of a box: a
// spine with the mark and the title, the cover's picture or a sunset in the game's hue, the title on the art), the
// controls' pairing in a corner (a small QR code and the code), the players as they join (a chip each in its place's
// colour, P1 to P8), and in a game nothing but a toast as someone joins or leaves.
import { qrPicture } from '../web/qr.ts';
import { PLACE_COLORS } from '../web/tv-places.ts';
import type { Pairing, Seat } from './controls.ts';
import type { CatalogGame } from './game-load.ts';

export const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};
const MOST_IN_A_ROW = 6;
/** Characters of a title's longest word that the cover's lettering fits at its full size. */
const FITS = 8;
const CHIP_LEAVES_MS = 320;
const TOAST_MS = 2600;

/** The front of a game's box. */
function front(game: CatalogGame) {
  const face = el('span', 'face front');
  const spine = el('span', 'spine');
  spine.setAttribute('aria-hidden', 'true');
  const mark = el('img', 'mk');
  mark.src = 'mark.svg';
  mark.alt = '';
  spine.append(mark, el('span', 'sn', game.title), el('span', 'sz', 'zirbel'));
  const art = el('span', 'art');
  if (game.cover) {
    const picture = el('img', 'keyart');
    picture.alt = '';
    picture.decoding = 'async';
    const [x, y] = game.focus ?? [0.5, 0.5];
    picture.style.objectPosition = x * 100 + '% ' + y * 100 + '%';
    picture.addEventListener('load', () => picture.classList.add('on'));
    picture.src = 'games/' + encodeURIComponent(game.id) + '/' + game.cover;
    art.append(picture);
  } else {
    const sunset = el('span', 'gen');
    sunset.setAttribute('aria-hidden', 'true');
    sunset.append(el('span', 'sun'), el('span', 'grid'));
    art.append(sunset);
  }
  const logo = el('span', 'logo', game.title);
  logo.setAttribute('aria-hidden', 'true');
  // A long word is lettered smaller rather than broken.
  logo.style.setProperty('--fit', String(Math.max(FITS, ...game.title.split(/\s+/).map((word) => word.length))));
  const gloss = el('span', 'gloss');
  gloss.setAttribute('aria-hidden', 'true');
  face.append(spine, art, logo, gloss);
  return face;
}

/** The library's boxes, up to six in a row and the rows as even as they can be; choose hears a box chosen. */
export function renderLibrary(games: readonly CatalogGame[], choose: (game: CatalogGame) => void) {
  const list = byId('games');
  const rows = Math.max(1, Math.ceil(games.length / MOST_IN_A_ROW));
  list.style.setProperty('--n', String(Math.max(1, Math.ceil(games.length / rows))));
  list.replaceChildren(
    ...games.map((game) => {
      const slot = el('li', 'slot');
      slot.style.setProperty('--hue', String(game.hue));
      const box = el('button', 'box');
      box.type = 'button';
      box.dataset.nav = '';
      box.dataset.key = 'game:' + game.id;
      box.setAttribute('aria-label', 'Play ' + game.title);
      box.append(front(game));
      box.addEventListener('click', () => choose(game));
      slot.append(box);
      return slot;
    }),
  );
  byId('no-games').hidden = games.length > 0;
}

let shownLink = '';
/** The pairing: a QR code of the controller link, and the code to type at the host's door; none without the host's
 *  controls. alone: nobody has joined, and the pairing is a little larger. */
export async function renderPairing(pairing: Pairing | null | undefined, alone: boolean) {
  const corner = byId('pair');
  corner.hidden = !pairing;
  corner.classList.toggle('alone', alone);
  byId('pair-code').textContent = pairing?.code ?? '';
  byId('pair-code-line').hidden = !pairing?.code;
  const box = byId('pair-qr');
  // The link the QR code holds, on the element too: for a test, or a person who copies it.
  box.dataset.link = pairing?.link ?? '';
  if (!pairing) {
    shownLink = '';
    box.replaceChildren();
    return;
  }
  if (pairing.link === shownLink) return;
  shownLink = pairing.link;
  const picture = await qrPicture(pairing.link, 'QR code: a phone that scans it becomes a controller');
  if (shownLink === pairing.link) box.replaceChildren(picture);
}

/** A seat as people read it: P1 · iPhone, in its place's colour. */
const seatChip = (seat: Seat, tag: 'li' | 'span' = 'li') => {
  const chip = el(tag, 'chip');
  chip.style.setProperty('--seat', PLACE_COLORS[seat.seat - 1] ?? PLACE_COLORS[0]);
  chip.append(el('b', '', 'P' + seat.seat), el('span', '', seat.name));
  return chip;
};
const chipKey = (seat: Seat) => seat.seat + ' ' + seat.kind + ' ' + seat.name;

/** The players now, as chips: a new one comes in, one that went fades out, and one whose controller dropped dims. */
export function renderPlayers(seats: readonly Seat[]) {
  const list = byId('players');
  const shown = new Map<string, HTMLElement>();
  for (const chip of list.querySelectorAll<HTMLElement>('.chip:not(.leaving)')) shown.set(chip.dataset.key ?? '', chip);
  for (const [key, chip] of shown)
    if (!seats.some((seat) => chipKey(seat) === key)) {
      chip.classList.add('leaving');
      setTimeout(() => chip.remove(), CHIP_LEAVES_MS);
    }
  for (const seat of seats) {
    const key = chipKey(seat);
    let chip = shown.get(key);
    if (!chip) {
      chip = seatChip(seat);
      chip.dataset.key = key;
      const after = [...list.children].find(
        (item) => Number((item as HTMLElement).dataset.key?.split(' ')[0]) > seat.seat,
      );
      list.insertBefore(chip, after ?? null);
    }
    chip.classList.toggle('away', !seat.connected);
  }
}

let toastTimer: ReturnType<typeof setTimeout> | undefined;
/** A moment's word over the game: who joined or left. */
export function toast(seat: Seat, what: string) {
  const line = byId('toast');
  const chip = seatChip(seat, 'span');
  chip.append(el('span', 'what', what));
  line.replaceChildren(chip);
  line.classList.add('shown');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => line.classList.remove('shown'), TOAST_MS);
}

/** A game's invitation for other screens, as a QR code in a corner for a while; none for a game of one screen. */
export async function renderInvite(link: string | undefined, forMs = 12_000) {
  const box = byId('invite');
  box.hidden = !link;
  box.dataset.link = link ?? '';
  if (!link) return box.replaceChildren();
  const picture = await qrPicture(link, 'QR code: another screen that opens it plays this game with you');
  box.replaceChildren(picture, el('span', '', 'Play on another screen'));
  setTimeout(() => {
    if (box.dataset.link === link) box.hidden = true;
  }, forMs);
}
