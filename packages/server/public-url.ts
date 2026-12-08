// The LAN player listener behind a proxy that ends TLS at a public https origin (--public-url, ZIRBEL_PUBLIC_URL, with
// --host-only and --lan), as a cloud's front is: the listener stays plain HTTP behind it, and the proxy is the one way
// to it. A request that names the public host is taken as sent to that origin: its Origin, when it is the public one,
// made this listener's own for the checks, as a host's front does (app-host.ts); and its links and game page on the
// public origin. Its address is the one the proxy names in the header --client-address-header names
// (ZIRBEL_CLIENT_ADDRESS_HEADER: one the proxy always sets itself, such as Fly-Client-IP), else the proxy's own. Links
// made outside a request, the lobby's for other devices (the TV page's QR codes) and a shared room's, are on the public
// origin too.
import type { IncomingMessage } from 'node:http';
import { isIP } from 'node:net';
import { ZirbelError } from '../core/projects.ts';
import { cameFrom } from './app-host.ts';

/** The proxy in front: the public origin, and the header it names a request's address in. */
export type PublicFront = { url: URL; address: string | undefined };

/** The public front as given: undefined for none. The URL is an https origin alone, and the header a header's name. */
export function readPublicFront(input?: string, header?: string): PublicFront | undefined {
  if (header && !input)
    throw new Error('The client address header is the proxy’s at the public URL: give a public URL.');
  if (!input) return undefined;
  const refused = new Error('The public URL must be an https origin, such as https://games.example.');
  let url: URL;
  try {
    url = new URL(input);
  } catch {
    throw refused;
  }
  if (url.protocol !== 'https:' || url.href !== url.origin + '/') throw refused;
  if (header && !/^[A-Za-z0-9-]{1,64}$/.test(header))
    throw new Error('The client address header must be a header’s name, such as Fly-Client-IP.');
  return { url, address: header?.toLowerCase() || undefined };
}

/** A request that names the public host, as it was sent to the public origin; undefined for any other, which the
 *  listener's own checks take as it came. */
export function asPublic(request: IncomingMessage, front: PublicFront | undefined) {
  if (!front || (request.headers.host ?? '').toLowerCase() !== front.url.host) return undefined;
  if (!request.url?.startsWith('/') || request.url.startsWith('//')) throw new ZirbelError(400, 'Invalid request URL.');
  // The checks compare an Origin with the listener's own: plain http on the host the request named (http.ts).
  if (request.headers.origin === front.url.origin) request.headers.origin = 'http://' + front.url.host;
  const named = front.address === undefined ? undefined : request.headers[front.address];
  const address = typeof named === 'string' ? named.trim() : '';
  if (isIP(address)) cameFrom(request, address);
  return new URL(request.url, front.url.origin);
}
