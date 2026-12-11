// A space's link as the static player reads and writes it. A link has one form of keys throughout: plain on the host's
// controller page (#space=…&invite=…), join. on a page of the app's own (#join.space=…&join.invite=…), and skalet. as
// an older host wrote them (#skalet.space=…&skalet.invite=…).

/** A link's keys: the first form whose space key it has, plain, join. or skalet., for every key of it. */
export function linkKeys(link: string) {
  const at = link.indexOf('#');
  const params = new URLSearchParams(at >= 0 ? link.slice(at + 1) : '');
  const keys = ['', 'join.', 'skalet.'].find((form) => params.has(form + 'space'));
  return keys === undefined ? undefined : { params, keys };
}

/** The link that brings another screen into the space: this page, ?game=<id>, on the lan listener's address, the space
 *  in its hash. The host's spaces.pageLink where it has one (join. keys); else the space's keys as skalet.space=…,
 *  which every host without it reads in a link given to join. */
export function playLink(spaceLink: string, game: string, spaces?: { pageLink?(link: string, path: string): string }) {
  // The player's own page, wherever the app is on its origin (a host may serve it under a path).
  const root = typeof location === 'undefined' ? '/' : new URL('.', location.href).pathname;
  const page = root + '?game=' + encodeURIComponent(game);
  if (typeof spaces?.pageLink === 'function') return spaces.pageLink(spaceLink, page);
  const url = new URL(spaceLink);
  const found = linkKeys(spaceLink);
  const out = new URLSearchParams();
  for (const name of ['space', 'invite', 'ticket']) {
    const value = found?.params.get(found.keys + name);
    if (value !== null && value !== undefined) out.set('skalet.' + name, value);
  }
  return url.origin + page + '#' + out.toString();
}
