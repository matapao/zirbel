// Zirbel as an app of a host that runs apps, by its skalet.json: the places and addresses that host gives it in the
// environment, read where they are set. On its own none of them are, and Zirbel keeps its own (ZIRBEL_*, its defaults).
// Its listeners then bind the backend addresses the host gave, on loopback, and people reach them through the host's
// fronts: one for the owner on loopback (the editor), one for the network (the player listener), which check the host
// name, the origin and the network, answer /.skalet/* themselves and pass the rest on with the run's proxy token, the
// host the browser named and where it came from. asSent takes such a request as the browser sent it.
import { timingSafeEqual } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import { appHostEnvironment, frontHeaders } from '../sdk/contracts.ts';

/** A listener the host has Zirbel bind on loopback (SKALET_LISTEN_<LISTENER>), and where people reach it
 *  (SKALET_URL_<LISTENER>), with that URL's host name and port for the links Zirbel makes. */
export type HostedListener = { host: string; port: number; url: string; hostname: string; urlPort: number };

export type AppHost = {
  /** SKALET_APP_DATA: the data folder, kept across updates. SKALET_APP_PRIVATE: the account folder, the app's alone. */
  data?: string | undefined;
  account?: string | undefined;
  editor?: HostedListener | undefined;
  player?: HostedListener | undefined;
  /** SKALET_PROXY_TOKEN: what every request a front passes on carries in x-skalet-proxy. */
  token?: string | undefined;
  /** SKALET_EXIT_WITH_STDIN=1: the host ends the app by closing its stdin. */
  exitWithStdin: boolean;
  /** SKALET_CLAUDE_PATH, SKALET_CODEX_PATH: the harnesses' programs, as the host found them. */
  claude?: string | undefined;
  codex?: string | undefined;
};

/** Says which of the host's variables Zirbel can't use, as both hosts say it. */
function refused(issues: { path: PropertyKey[] }[]) {
  const name = String(issues[0]?.path[0] ?? 'the environment');
  return new Error("Zirbel can't use " + name + ' as its host gave it.');
}

/** A listener's backend and front, when the host gave its backend; its front comes with it. */
function listener(name: string, listen: string | undefined, url: string | undefined): HostedListener | undefined {
  if (!listen) return undefined;
  if (!url) throw refused([{ path: ['SKALET_URL_' + name] }]);
  const [host = '', port = ''] = listen.split(':');
  const front = new URL(url);
  return {
    host,
    port: Number(port),
    url: front.origin,
    hostname: front.hostname,
    urlPort: Number(front.port || 80),
  };
}

/** What the host gives Zirbel in env, checked: none of it when Zirbel runs on its own. */
export function appHost(env: NodeJS.ProcessEnv = process.env): AppHost {
  // An empty variable is none, as ZIRBEL_* are.
  const parsed = appHostEnvironment.safeParse(Object.fromEntries(Object.entries(env).filter(([, value]) => value)));
  if (!parsed.success) throw refused(parsed.error.issues);
  const given = parsed.data;
  return {
    data: given.SKALET_APP_DATA,
    account: given.SKALET_APP_PRIVATE,
    editor: listener('EDITOR', given.SKALET_LISTEN_EDITOR, given.SKALET_URL_EDITOR),
    player: listener('PLAYER', given.SKALET_LISTEN_PLAYER, given.SKALET_URL_PLAYER),
    token: given.SKALET_PROXY_TOKEN,
    exitWithStdin: env.SKALET_EXIT_WITH_STDIN === '1',
    claude: given.SKALET_CLAUDE_PATH,
    codex: given.SKALET_CODEX_PATH,
  };
}

/** The address each request a front passed on came from, by the request. */
const browsers = new WeakMap<IncomingMessage, string>();

/** Whether a request carries the run's proxy token: it came through one of the host's fronts. */
function fromFront(request: IncomingMessage, token: string | undefined) {
  const sent = request.headers['x-skalet-proxy'];
  if (!token || typeof sent !== 'string' || sent.length !== token.length) return false;
  return timingSafeEqual(Buffer.from(sent), Buffer.from(token));
}

/**
 * A request that came through one of the host's fronts (token: the run's proxy token), as the browser sent it: the host
 * it named and its origin, which the front checked and made this listener's own on the way, and the address it came
 * from. url is the request's on this listener, its Host already checked; the answer is the URL the browser asked for.
 * Any other request stays as it came.
 */
export function asSent(request: IncomingMessage, url: URL, token: string | undefined) {
  if (!fromFront(request, token)) return url;
  const front = frontHeaders.safeParse(request.headers);
  if (!front.success) return url;
  const sent = new URL('http://' + front.data['x-forwarded-host']);
  if (request.headers.origin === url.origin) request.headers.origin = sent.origin;
  request.headers.host = front.data['x-forwarded-host'];
  browsers.set(request, front.data['x-forwarded-for']);
  return new URL(url.pathname + url.search, sent.origin);
}

/** The address a request came from: the browser's, for one a front passed on, else its connection's. */
export const clientAddress = (request: IncomingMessage) => browsers.get(request) ?? request.socket.remoteAddress ?? '';
