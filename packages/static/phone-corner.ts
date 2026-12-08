// The phone card in a game (panes.ts), out of the way of whoever plays on this screen. While nobody plays yet, it shows
// compact in the corner, the size of the library's; on a screen as small as a phone's, whose own touch plays, it starts
// as the button. This screen's first own key, click or tap in the game
// (zirbel.used, from the game's frame), a controller taking a place, or a click on the card itself folds it into a small
// phone button in that corner. The button opens the card again, full size, for a phone to scan across a room, and the
// same things fold it again. Neither shows without the host's controls, or while no place is free for a phone; so a
// phone can join at any time without leaving the game. The button is the page's own: a click, a tap or a TV's pointer
// reaches it, and so does Tab out of the game or the page's d-pad focus (data-nav). A click on it leaves the focus in
// the game, and Escape on it folds the card and goes back to the game.
import { phoneCard, phoneOutline, type Shown } from '../web/phone-card.ts';

/** compact: shown small, as nobody has played yet; open: shown full size, as asked for; folded: the button alone. */
export type Fold = 'compact' | 'open' | 'folded';
/** A screen as small as a phone's, where even the compact card would cover much of the game. */
const small = () => globalThis.matchMedia?.('(max-width: 600px), (max-height: 500px)').matches ?? false;

export function phoneCorner(view: HTMLElement, options: { fold: Fold; held: number; game(): void }) {
  const card = phoneCard({ size: 'corner' });
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'phone-button';
  button.dataset.nav = '';
  button.dataset.key = 'phone';
  button.setAttribute('aria-label', 'Play with your phone');
  button.title = 'Play with your phone';
  button.append(phoneOutline());
  view.append(card.element, button);

  let fold = options.fold === 'compact' && small() ? 'folded' : options.fold;
  let held = options.held;
  let shown: Shown | undefined;
  function draw() {
    card.element.classList.toggle('compact', fold === 'compact');
    card.element.classList.toggle('open', fold === 'open');
    button.hidden = !shown || fold === 'compact';
    button.setAttribute('aria-expanded', String(Boolean(shown) && fold === 'open'));
    if (shown && fold !== 'folded') void card.show(shown);
    else card.hide();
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
  card.element.addEventListener('click', folds);
  draw();

  return {
    /** The link for a phone now (none: no host's controls, or no place free), and how many places are held. A place
     *  taken since folds the card: it did its work. */
    draw(next: Shown | undefined, places: number) {
      if (places > held) fold = 'folded';
      held = places;
      shown = next;
      draw();
    },
    /** This screen's own key, click or tap in the game: the card folds. */
    used: folds,
    /** Whether the card shows, compact or open. */
    carded: () => Boolean(shown) && fold !== 'folded',
    /** The button, where it shows. */
    button: () => (button.hidden ? undefined : button),
    remove() {
      card.remove();
      button.remove();
    },
  };
}
