// A space's link as the player reads and writes it. A link has one form of keys throughout: plain on the controller
// page (#space=…&invite=…), and join. on a page of the app's own (#join.space=…&join.invite=…).
import { fragmentOf, pageLink } from '../runtime/spaces/link.ts';

/** A link's keys: the first form whose space key it has, plain or join., for every key of it. */
export function linkKeys(link: string) {
  return fragmentOf(link) ?? undefined;
}

/** The link that brings another screen into the space: this page, ?game=<id>, on the lan listener's address, the space
 *  in its hash. The host's spaces.pageLink where it has one; else the space's keys as join.space=…, as this page
 *  reads them. */
export function playLink(spaceLink: string, game: string, spaces?: { pageLink?(link: string, path: string): string }) {
  // The player's own page, wherever the app is on its origin (a host may serve it under a path).
  const root = typeof location === 'undefined' ? '/' : new URL('.', location.href).pathname;
  const page = root + '?game=' + encodeURIComponent(game);
  if (typeof spaces?.pageLink === 'function') return spaces.pageLink(spaceLink, page);
  return pageLink(spaceLink, page);
}
