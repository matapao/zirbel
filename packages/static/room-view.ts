// The room as a screen shows it (game-room.ts): the door for other screens (screenDoor: a QR code of the room's link,
// the link itself, Copy link, and Share where the browser has a share sheet), the places P1 to P8 as the screens fill
// them, each in its colour with the screen it plays on, a line for what the room waits for, and Start on Screen 1. The
// door shows in a game too, in the phone corner's card (phone-corner.ts), for a screen that comes late. Nothing of a
// device's shows: a screen is "Screen 1", "Screen 2" by the order they came in.
import { qrPicture } from '../web/qr.ts';
import { PLACE_COLORS } from '../web/tv-places.ts';
import type { RoomNow } from './room.ts';

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** The door for other screens: shown with the room's link. focusable: its buttons take the page's focus (in the room),
 *  or only the pointer (over a game, which keeps the focus). */
export function screenDoor(options: { title: string; focusable: boolean; phone: boolean }) {
  const door = el('aside', 'screen-door');
  const title = options.phone ? 'Invite another screen' : 'Another screen';
  const hint = options.phone
    ? 'Scan with another phone or share the link.'
    : 'Scan the code or open the link on another screen to play there too';
  if (options.phone) door.classList.add('phone-invite');
  door.setAttribute('aria-label', title);
  door.dataset.link = '';
  const qr = el('span', 'screen-door-qr');
  const text = el('span', 'screen-door-text');
  const field = el('input', 'screen-door-link');
  field.readOnly = true;
  field.tabIndex = -1;
  field.setAttribute('aria-label', 'The link for another screen');
  const said = el('span', 'screen-door-said');
  said.setAttribute('role', 'status');
  const button = (label: string, key: string) => {
    const made = el('button', 'screen-door-button', label);
    made.type = 'button';
    if (options.focusable) {
      made.dataset.nav = '';
      made.dataset.key = key;
    } else {
      made.tabIndex = -1;
      made.addEventListener('mousedown', (event) => event.preventDefault());
    }
    return made;
  };
  const copy = button('Copy link', 'room:copy');
  const share = button('Share', 'room:share');
  share.hidden = typeof navigator.share !== 'function';
  const row = el('span', 'screen-door-row');
  row.append(copy, share);
  text.append(el('b', 'screen-door-title', title), el('span', 'screen-door-hint', hint), field, row, said);
  door.append(qr, text);
  door.hidden = true;

  // The clipboard is a secure page's alone: over plain http the link is selected, to copy by hand.
  async function copied() {
    try {
      await navigator.clipboard.writeText(field.value);
      said.textContent = 'Copied.';
    } catch {
      field.select();
      said.textContent = 'Select and copy it.';
    }
  }
  copy.addEventListener('click', () => void copied());
  share.addEventListener('click', () => {
    navigator.share({ title: options.title, url: field.value }).catch(() => {});
  });

  let shown: string | undefined;
  let drawing = 0;
  return {
    element: door,
    /** Shows the door with link (none: it hides). */
    async show(link: string | undefined) {
      if (link === shown) return;
      const turn = ++drawing;
      shown = link;
      door.hidden = true;
      door.dataset.link = field.value = '';
      said.textContent = '';
      qr.replaceChildren();
      if (!link) return;
      const drawn = await qrPicture(link, 'QR code: another screen that opens it plays this game with you').catch(
        () => undefined,
      );
      if (drawing !== turn) return;
      if (!drawn) {
        shown = undefined;
        return;
      }
      door.dataset.link = field.value = drawn.link;
      qr.replaceChildren(drawn.picture);
      door.hidden = false;
    },
  };
}

/** The room's panel: the door, and the places as the screens fill them; and its foot, what the room waits for and its
 *  button, which start hears. */
export function roomPanel(options: { title: string; most: number; phone: boolean; start(): void }) {
  const panel = el('div', 'room-panel');
  const door = screenDoor({ title: options.title, focusable: true, phone: options.phone });
  const places = el('ol', 'room-places');
  places.setAttribute('aria-label', 'Places');
  panel.append(door.element, places);
  const foot = el('div', 'room-foot');
  const said = el('p', 'room-said');
  said.setAttribute('role', 'status');
  const start = el('button', 'room-start', 'Start');
  start.type = 'button';
  start.dataset.nav = '';
  start.dataset.key = 'room:start';
  start.addEventListener('click', () => options.start());
  foot.append(said, start);

  return {
    panel,
    foot,
    door,
    /** Draws the room as it is now (none: still joining, or no room at all), with what it waits for, and its button:
     *  Start on Screen 1, or Play once the game started (none: no button). */
    draw(now: RoomNow | undefined, text: string, button: string | undefined) {
      const screens = now?.screens ?? [];
      const rows = Array.from({ length: options.most }, (_, at) => {
        const index = screens.findIndex((screen) => screen.places.includes(at + 1));
        const place = index < 0 ? undefined : { screen: index + 1, ours: screens[index]?.ours };
        const row = el('li', 'room-place' + (place ? ' filled' : '') + (place?.ours ? ' ours' : ''));
        row.style.setProperty('--seat', PLACE_COLORS[at] ?? PLACE_COLORS[0]);
        row.append(el('b', '', 'P' + (at + 1)));
        row.append(el('span', '', place ? 'Screen ' + place.screen + (place.ours ? ' · this one' : '') : '–'));
        return row;
      });
      places.replaceChildren(...rows);
      places.hidden = !now || (options.phone && screens.length === 1);
      said.textContent = text;
      start.hidden = !button;
      start.textContent = button ?? '';
    },
  };
}
