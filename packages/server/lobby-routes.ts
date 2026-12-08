// The lobby on a player listener (core/lobby.ts): its page at /, the TV page at /tv (packages/web/tv.ts), the files
// beside them, and its API under /lobby/. Anyone the listener answers may use it: it lists the offered games, starts a
// session of an offered game (with the code its QR code and link hold, for one played together), and seats someone in a
// session by its link's code, each with a one-time ticket in the link it hands back.
// Beside it, the pad page at /pad and /pad/<code>, which makes a phone a controller of a screen.
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Lobby } from '../core/lobby.ts';
import { ZirbelError } from '../core/projects.ts';
import { lobbyJoin, lobbyStart } from '../sdk/contracts.ts';
import { clientAddress } from './app-host.ts';
import { body, checkOrigin, reply, typeFor } from './http.ts';
import { runtimeEntry, sendImmutable, type LobbyFiles, type RuntimeEntry } from './runtime-files.ts';

/** The lobby page runs its own script, style and font alone, and talks only to its listener. */
const PAGE_POLICY =
  "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; " +
  "connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";

/** The pad page's, which also reaches the pads socket on its own host, over plain ws: as the player page does. */
const padPolicy = (host: string) =>
  "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; " +
  // nosemgrep: javascript.lang.security.detect-insecure-websocket.detect-insecure-websocket -- plain HTTP by design
  "connect-src 'self' ws://" +
  host +
  "; base-uri 'none'; form-action 'self'; frame-ancestors 'none'";
/** /pad, or /pad/<code>: a phone as a controller of the screen whose code it has. */
const PAD_PAGE = /^\/pad(?:\/[A-Za-z0-9-]{1,16})?$/;
/** The TV page's: the lobby's, and the pads socket on this host for the screen it is. */
// nosemgrep: javascript.lang.security.detect-insecure-websocket.detect-insecure-websocket -- plain HTTP by design
const tvPolicy = (host: string) => PAGE_POLICY.replace("connect-src 'self'", "connect-src 'self' ws://" + host);
/** The scripts and styles beside the lobby's, TV's and pad's pages, served by their own names. */
const PAGE_FILES = [
  '/lobby.js',
  '/lobby.css',
  '/library.css',
  '/zirbel-address.woff2',
  '/tv.js',
  '/tv.css',
  '/pad.js',
  '/pad.css',
  '/pad-layout.css',
];

/** The lobby's own page or file a path names, if it names one. */
function lobbyFile(pathname: string) {
  if (pathname === '/' || pathname === '/join') return 'lobby.html';
  if (pathname === '/tv') return 'tv.html';
  if (PAD_PAGE.test(pathname)) return 'pad.html';
  return PAGE_FILES.includes(pathname) ? pathname.slice(1) : undefined;
}

/** pair and edit: on a box, the addresses of the pairing page and of the page that redeems a game's edit code, on the
 *  host name a device reached the lobby by; link: the lobby's address for other devices on the network, as the owner's
 *  side names it (hosting.ts lobbyLink), for the LAN listener's pages to show (the TV page's QR codes). */
export type LobbyContext = {
  lobby: Lobby;
  files: LobbyFiles;
  pair?: ((host: string) => string) | undefined;
  edit?: ((host: string) => string) | undefined;
  link?: ((host: string) => string | null) | undefined;
};

/** The player page in a room, holding a seat's one-time ticket (a net game's, its space's and a ticket into it): it goes
 *  straight in. */
const seatLink = (origin: string, room: { id: string; space: { id: string } | null }, ticket: string) =>
  origin +
  '/join/' +
  room.id +
  (room.space ? '#skalet.space=' + room.space.id + '&skalet.ticket=' + ticket : '#seat=' + ticket);
/** /lobby/spaces/<id>: the room of a space, for a link the kernel formed (/join#skalet.space=…), which the lobby page at
 *  /join goes on from. */
const SPACE_ROUTE = /^\/lobby\/spaces\/([0-9a-f]{12})$/;
/** /lobby/covers/<release>: an offered game's cover picture, which its card shows. A release never changes under its
 *  id, so it is kept as long as a browser keeps anything. */
const COVER_ROUTE = /^\/lobby\/covers\/([a-z0-9][a-z0-9_-]{0,79})$/;
const covers = new WeakMap<object, RuntimeEntry>();

/** Answers a lobby request on a listener for access, or says it is none. */
export async function lobbyRequest(
  context: LobbyContext,
  access: 'local' | 'lan',
  request: IncomingMessage,
  response: ServerResponse,
  url: URL,
) {
  const { pathname } = url;
  const method = request.method;
  const file = lobbyFile(pathname);
  const entry = file && context.files.get(file);
  if (file && entry && method === 'GET') {
    if (file === 'lobby.html') response.setHeader('content-security-policy', PAGE_POLICY);
    // The LAN player is plain HTTP by design, so the screen's socket is ws: on this same host.
    // nosemgrep: javascript.lang.security.detect-insecure-websocket.detect-insecure-websocket -- plain HTTP by design
    if (file === 'tv.html') response.setHeader('content-security-policy', tvPolicy(url.host));
    if (file === 'pad.html') response.setHeader('content-security-policy', padPolicy(url.host));
    sendImmutable(request, response, typeFor(file), entry, 'no-cache');
    return true;
  }
  if (!pathname.startsWith('/lobby/')) return false;
  const address = clientAddress(request);
  if (pathname === '/lobby/state' && method === 'GET') {
    reply(response, {
      ...context.lobby.state(),
      pair: context.pair?.(url.hostname) ?? null,
      edit: context.edit?.(url.hostname) ?? null,
      link: access === 'lan' ? (context.link?.(url.hostname) ?? null) : null,
    });
    return true;
  }
  if (pathname === '/lobby/sessions' && method === 'POST') {
    checkOrigin(request, true);
    const input = lobbyStart.parse(await body(request, 4096));
    const { room, ticket } = await context.lobby.start(access, address, input.release, input.name);
    reply(response, { code: room.code, link: seatLink(url.origin, room, ticket) }, 201);
    return true;
  }
  if (pathname === '/lobby/join' && method === 'POST') {
    checkOrigin(request, true);
    const input = lobbyJoin.parse(await body(request, 4096));
    const { room, ticket } = await context.lobby.join(access, address, input.code, input.name);
    reply(response, { link: seatLink(url.origin, room, ticket) });
    return true;
  }
  const release = COVER_ROUTE.exec(pathname)?.[1];
  if (release && method === 'GET') {
    const cover = context.lobby.cover(release);
    let entry = covers.get(cover);
    if (!entry) covers.set(cover, (entry = runtimeEntry('cover', cover.bytes)));
    sendImmutable(request, response, cover.type, entry);
    return true;
  }
  const space = SPACE_ROUTE.exec(pathname)?.[1];
  if (space && method === 'GET') {
    reply(response, { room: context.lobby.roomOf(access, space) });
    return true;
  }
  throw new ZirbelError(404, 'Lobby route does not exist.');
}
