// The phone card in a game (panes.ts), out of the way of whoever plays on this screen. While nobody plays yet, it shows
// compact in the corner, the size of the library's; on a screen as small as a phone's, whose own touch plays, it starts
// as the button. This screen's first own key, click or tap in the game
// (zirbel.used, from the game's frame), a controller taking a place, or a click on the card itself folds it into a small
// phone button in that corner. The button opens the card again, full size, for a phone to scan across a room, and the
// same things fold it again. Neither shows without the host's controls, or while no place is free for a phone; so a
// phone can join at any time without leaving the game. The button is the page's own: a click, a tap or a TV's pointer
// reaches it, and so does Tab out of the game or the page's d-pad focus (data-nav). A click on it leaves the focus in
// the game, and Escape on it folds the card and goes back to the game. A game for several screens has its room's door
// beside the card, open (room-view.ts): its QR code and link bring another screen in at any time, so the button shows
// for it even while no place is free here.
import { phoneCard, phoneOutline, type Shown } from '../web/phone-card.ts';
import { screenDoor } from './room-view.ts';

/** compact: shown small, as nobody has played yet; open: shown full size, as asked for; folded: the button alone. */
export type Fold = 'compact' | 'open' | 'folded';
/** A screen as small as a phone's, where even the compact card would cover much of the game. */
const smallScreen = () => globalThis.matchMedia?.('(max-width: 600px), (max-height: 600px)').matches ?? false;

// A narrow pane on a tablet still belongs to a tablet. Only the card folds with the pane.
// Decide once, so turning the device keeps player counts and controls in sync.
const shortSide = Math.min(globalThis.screen?.width, globalThis.screen?.height);
export const phoneDisplay =
  globalThis.navigator?.maxTouchPoints > 0 && (shortSide > 0 ? shortSide <= 600 : smallScreen());

export function phoneCorner(
  view: HTMLElement,
  options: { fold: Fold; held: number; title: string; phone?: boolean; game(): void },
) {
  const card = phoneCard({ size: 'corner' });
  const door = screenDoor({ title: options.title, focusable: false, phone: options.phone === true });
  door.element.classList.add('corner-door');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'phone-button';
  button.dataset.nav = '';
  button.dataset.key = 'phone';
  button.append(phoneOutline());
  view.append(card.element, door.element, button);

  let fold = options.fold === 'compact' && smallScreen() ? 'folded' : options.fold;
  let held = options.held;
  let shown: Shown | undefined;
  /** The link for another screen: the room's. */
  let invite: string | undefined;
  function draw() {
    card.element.classList.toggle('compact', fold === 'compact');
    card.element.classList.toggle('open', fold === 'open');
    button.hidden = !(shown || invite) || (fold === 'compact' && Boolean(shown));
    button.title = options.phone && invite && !shown ? 'Invite another screen' : 'Play with your phone';
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-expanded', String(Boolean(shown || invite) && fold === 'open'));
    if (shown && fold !== 'folded') void card.show(shown);
    else card.hide();
    door.element.classList.toggle('beside', Boolean(shown));
    void door.show(fold === 'open' ? invite : undefined);
  }
  const folds = () => {
    if (fold === 'folded') return;
    fold = 'folded';
    draw();
  };

  // A press on the button leaves the focus where it was: in the game.
  button.addEventListener('mousedown', (event) => event.preventDefault());
  button.addEventListener('click', () => {
    fold = fold === 'open' ? 'folded' : 'open';
    draw();
  });
  button.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' && event.key !== 'Esc') return;
    event.preventDefault();
    folds();
    options.game();
  });
  // A click on the compact card folds it, or opens it where the room's door goes with it.
  card.element.addEventListener('click', () => {
    if (fold !== 'compact' || !invite) return folds();
    fold = 'open';
    draw();
  });
  door.element.addEventListener('click', (event) => {
    if (!(event.target as HTMLElement).closest('button, input')) folds();
  });
  draw();

  return {
    /** The link for a phone now (none: no host's controls, or no place free), how many places are held, and the link
     *  for another screen (none for a game of one screen). A place taken since folds the card: it did its work. */
    draw(next: Shown | undefined, places: number, screen?: string) {
      if (places > held) fold = 'folded';
      held = places;
      shown = next;
      invite = screen;
      draw();
    },
    /** This screen's own key, click or tap in the game: the card folds. */
    used: folds,
    /** The button, where it shows. */
    button: () => (button.hidden ? undefined : button),
    remove() {
      card.remove();
      door.element.remove();
      button.remove();
    },
  };
}
