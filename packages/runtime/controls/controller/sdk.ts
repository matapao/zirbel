// A controller page of an app's own, for a layout that names it (Layout.page): it draws the layout as the app designs
// it, and this joins its space as the controller the host's page was (the same member, in its seat), keeps what the
// rules send, sends the page's input, and goes back to the host's page, or on to another, when a layout names none, or
// another. What it draws is the app's: this draws nothing.
//
//   import { controls } from '/.zirbel/controls.js';
//   const pad = controls.controller({ onChange: (link) => draw(link.layout, link.seat), onRumble: buzz });
//   pad.link.input({ 'ls.x': -0.4, rt: 1 });   // the whole state, each time it changes
import type { JoinOptions, Space } from '../../spaces/types.ts';
import { ControllerLink, nextFrame, type Clock, type Rumble, type Scheduler } from './client.ts';
import { followFrom, type Here } from './pages.ts';

export interface ControllerOptions {
  /** After each change: status, seat, displays, layout, theme, texts, pictures. */
  readonly onChange?: (link: ControllerLink) => void;
  readonly onRumble?: (rumble: Rumble) => void;
  /** The page's address, with the space's link in its fragment: location.href, but in tests. */
  readonly link?: string;
  /** Where the page is, to follow the layouts: location, but in tests. */
  readonly here?: Here;
  readonly frame?: Scheduler;
  readonly clock?: Clock;
}

export interface Controller {
  readonly link: ControllerLink;
  /** Resolves once the page has joined, or knows it can't. */
  readonly ready: Promise<void>;
  /** Lets go of everything and stops following. */
  dispose(): void;
}

export function openController(spaces: { join(o: JoinOptions): Promise<Space> }, o: ControllerOptions): Controller {
  const here = o.here ?? location;
  const link = new ControllerLink(o.frame ?? nextFrame, o.clock);
  const stop = new AbortController();
  const leave = (): void => {
    link.onChange = null;
    link.release();
  };
  link.onChange = () => {
    // A layout the display set for this seat, while it plays: one that names another page, or none, isn't this one's.
    if (link.status === 'connected' && link.seat !== null && link.displays.length && !link.away && link.laid) {
      if (followFrom(link.layout, here, leave)) return;
    }
    o.onChange?.(link);
  };
  link.onRumble = o.onRumble ?? null;
  // Hidden or closing, no frame comes to send a release.
  const release = (): void => link.release();
  addEventListener('pagehide', release, { signal: stop.signal });
  addEventListener('blur', release, { signal: stop.signal });
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.visibilityState === 'hidden') release();
    },
    { signal: stop.signal },
  );
  o.onChange?.(link);
  const ready = link.connect(spaces, o.link ?? here.href);
  return {
    link,
    ready,
    dispose(): void {
      stop.abort();
      leave();
    },
  };
}
