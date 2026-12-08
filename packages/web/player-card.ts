// The player page's phone card (phone-card.ts) and its toasts. While the page is a screen and nobody holds P1, the card
// shows in the game's corner how a phone joins: a QR code of the pad page for the next free place, with the screen's
// token, and the screen's code; it fades as a controller takes P1, with a word, and comes back as that one goes. Its
// More… opens the Controllers panel, which keeps it shown while open. The toast is a word for a moment over the game:
// that, and the connection's trouble while it lasts.
import type { Controllers } from './controllers.ts';
import { phoneCard } from './phone-card.ts';

const TOAST_MS = 2600;
let toastTimer: ReturnType<typeof setTimeout> | undefined;

/** Says text over the game for a moment (for as long as it is said, with ms 0); '' takes it away. */
export function toast(text: string, ms = TOAST_MS) {
  const line = document.getElementById('toast');
  if (!line) return;
  clearTimeout(toastTimer);
  if (text) line.textContent = text;
  line.classList.toggle('shown', Boolean(text));
  if (text && ms) toastTimer = setTimeout(() => line.classList.remove('shown'), ms);
}

const WORDS = { phone: 'Phone connected', box: 'Gamepad connected', own: 'Gamepad connected' } as const;

/** The card in view (the game's section), for the page's controllers; more opens the Controllers panel. */
export function playerCard(
  view: HTMLElement,
  options: { controllers: () => Controllers | undefined; more: () => void },
) {
  const card = phoneCard({ size: 'corner', more: options.more });
  view.append(card.element);
  let panelOpen = false;
  let shown = false;
  let holding = false;
  return {
    /** Shows the card or hides it, as P1 is held now. */
    draw() {
      const controllers = options.controllers();
      const token = controllers?.info?.token;
      const holder = controllers?.occupant(0);
      if (holder && !holding && shown) toast(WORDS[holder.kind]);
      holding = Boolean(holder);
      shown = Boolean(token) && (!holder || panelOpen);
      if (!shown || !token) {
        card.hide();
        return;
      }
      // The link carries the screen's token, which lasts as long as the screen; the code changes every 10 minutes.
      void card.show({ link: location.origin + '/pad#' + token, code: controllers?.info?.code });
    },
    /** The Controllers panel opened or closed: the card stays while it is open. */
    panel(open: boolean) {
      panelOpen = open;
    },
  };
}
