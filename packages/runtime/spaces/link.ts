// A space's link and where a page connects: the link's fragment, the socket on the page's own front, and the resume
// token a page keeps in session storage so a reload resumes. A link names its space by one form of keys for its whole
// fragment (KEYS): plain on the controller page, whose whole fragment is the host's (space=…&invite=…); or join. on
// a page of the app's own, beside the app's own keys (join.space=…&join.invite=…).
import { env } from './env.ts';
import { SPACE_ID } from './protocol.ts';

/** A 32-byte room key in base64url, without padding. */
export const ROOM_KEY = /^[A-Za-z0-9_-]{43}$/;

export interface Link {
  /** The space's id; null when the address has no space in it. */
  readonly space: string | null;
  readonly invite: string | null;
  readonly ticket: string | null;
  /** A sealed room's key, only ever in the fragment; null where the room isn't sealed. */
  readonly key: string | null;
  /** The address the link was read from. */
  readonly href: string;
}

/** A form of a link's keys: their prefix. */
export type Keys = '' | 'join.';

/** The forms a link may have, the first found counting: a link given to join() or to the controller page. */
export const KEYS: readonly Keys[] = ['', 'join.'];

/** The forms an app's page reads its own address by: plain keys there are the app's own, never a space's. */
export const PAGE_KEYS: readonly Keys[] = ['join.'];

/** A link's fragment, and the first of forms whose space key it has; null where it has none. */
export function fragmentOf(
  href: string,
  forms: readonly Keys[] = KEYS,
): { params: URLSearchParams; keys: Keys } | null {
  const at = href.indexOf('#');
  const params = new URLSearchParams(at >= 0 ? href.slice(at + 1) : '');
  const keys = forms.find((form) => params.has(form + 'space'));
  return keys === undefined ? null : { params, keys };
}

/** Reads a link from an address's fragment, by the first of forms it has, for every key: a space key of another form
 *  is not read, and nor is an invite, ticket or seat of another. Throws for a space that is not a space's id. */
function parseLink(href: string, forms: readonly Keys[] = KEYS): Link {
  const found = fragmentOf(href, forms);
  if (!found) return { space: null, invite: null, ticket: null, key: null, href };
  const { params, keys } = found;
  const space = params.get(keys + 'space') ?? '';
  if (!SPACE_ID.test(space)) throw new RangeError('Spaces: this link has no valid space in it.');
  const key = params.get(keys + 'key');
  if (key !== null && !ROOM_KEY.test(key)) throw new RangeError('Spaces: this link has no valid room key.');
  const text = (name: string): string | null => params.get(keys + name) || null;
  return { space, invite: text('invite'), ticket: text('ticket'), key, href };
}

/** The link join() and info() read: the one given, in any form; else the page's own address, as an app's page reads
 *  it (PAGE_KEYS). The controller page gives its address. */
export function givenLink(given: string | undefined): Link {
  return given === undefined ? parseLink(env.location()?.href ?? '', PAGE_KEYS) : parseLink(given);
}

/** A space's link at another page of the app's, on the link's own origin: page is its path, with a query where it
 *  has one, and the fragment the space's keys as a page of the app's own reads them (join.space=…&join.invite=… or
 *  &join.ticket=…, and join.seat=… where the link asks for one). For a link space.open gave for the host's controller
 *  page, at a page of the app's that joins the space itself. Throws a RangeError for anything else: a link that is
 *  not a space's whole address, or a page that is not a path on its origin. */
export function pageLink(link: string, page: string): string {
  const found = fragmentOf(link);
  const base = address(link);
  const at = base && address(page, base);
  if (
    !found ||
    !base ||
    !at ||
    at.origin !== base.origin ||
    !page.startsWith('/') ||
    page.startsWith('//') ||
    at.hash
  ) {
    throw new RangeError("Spaces: pageLink() takes a space's link and a path on its origin, with no fragment.");
  }
  const { params, keys } = found;
  const out = new URLSearchParams();
  for (const name of ['space', 'invite', 'ticket', 'seat', 'key']) {
    const value = params.get(keys + name);
    if (value !== null) out.set('join.' + name, value);
  }
  return at.origin + at.pathname + at.search + '#' + out.toString();
}

/** An address, on base where it is relative; null where it is none, as a relative link with no base. */
function address(href: string, base?: URL): URL | null {
  try {
    return new URL(href, base);
  } catch {
    return null;
  }
}

const key = (space: string): string => 'zirbel.space.' + space;

/** The resume token this page holds for a space, or null. */
export function loadToken(space: string): string | null {
  try {
    return env.storage()?.getItem(key(space)) ?? null;
  } catch {
    return null;
  }
}

export function saveToken(space: string, token: string): void {
  try {
    env.storage()?.setItem(key(space), token);
  } catch {
    // full or blocked: a reload won't resume, everything else works
  }
}

export function clearToken(space: string): void {
  try {
    env.storage()?.removeItem(key(space));
  } catch {
    // blocked
  }
}
