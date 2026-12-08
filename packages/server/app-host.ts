// Zirbel as an app, through the host's SDK: run by a host that runs apps, by its skalet.json, or on its own as a
// web app with its own places. A host says it started Zirbel (SKALET_APP_ID), and then its environment is the word, each
// value checked as it comes (appHostEnvironment): its data and private folders, its listeners' loopback backends and the
// fronts people reach them by, its proxy token, its spaces kernel and the runtimes it hands over. On its own Zirbel gives
// the SDK its own places, as it always kept them: ZIRBEL_DATA or ~/.zirbel, ZIRBEL_ACCOUNT_DIR or Zirbel's folder in the
// system's settings. Its listeners stay its own there (flags and ZIRBEL_*, a port 0 any free one, which an app's
// listener can't be), as do the runtimes' programs, found when a turn needs them, and its spaces kernel, its own child.
// Behind a host's fronts, one for the owner on loopback (the editor) and one for the network (the player listener),
// which check the host name, the origin and the network, answer /.skalet/* themselves and pass the rest on with the
// run's proxy token, the host the browser named and where it came from, asSent takes a request as the browser sent it.
import { timingSafeEqual } from 'node:crypto';
import type { IncomingMessage } from 'node:http';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { skaletApp } from 'skalet';
import { appHostEnvironment, frontHeaders } from '../sdk/contracts.ts';

/** Zirbel, as its skalet.json names it. */
const ZIRBEL = { id: 'zirbel', version: '0.1.0' };

/** A listener the host has Zirbel bind on loopback (SKALET_LISTEN_<LISTENER>), and where people reach it
 *  (SKALET_URL_<LISTENER>), with that URL's host name and port for the links Zirbel makes. */
export type HostedListener = { host: string; port: number; url: string; hostname: string; urlPort: number };
/** A runtime the host hands over: its folder (CODEX_HOME, CLAUDE_CONFIG_DIR) and its program, where it found one. */
type HostedRuntime = { home: string; program: string | undefined };

export type AppHost = {
  /** Whether a host that runs apps started Zirbel. */
  inHost: boolean;
  /** The data folder: the host's, kept across updates; else ZIRBEL_DATA, else ~/.zirbel. */
  data: string;
  /** The account folder: the host's private one, the app's alone; else ZIRBEL_ACCOUNT_DIR, else Zirbel's own. */
  account: string;
  editor?: HostedListener | undefined;
  player?: HostedListener | undefined;
  /** SKALET_PROXY_TOKEN: what every request a front passes on carries in x-skalet-proxy. */
  token?: string | undefined;
  /** The host ends the app by closing its stdin (SKALET_EXIT_WITH_STDIN=1). */
  exitWithStdin: boolean;
  /** The runtimes the host hands over (SKALET_CODEX_PATH, SKALET_CLAUDE_PATH their programs). */
  codex?: HostedRuntime | undefined;
  claude?: HostedRuntime | undefined;
  /** The host's spaces kernel: its local socket and the app's token on it. */
  spaces?: { address: string; token: string } | undefined;
};

/** The folder this system keeps a user's app settings in. */
function configDirectory(home: string, env: NodeJS.ProcessEnv) {
  if (process.platform === 'darwin') return join(home, 'Library', 'Application Support');
  if (process.platform === 'win32') return env.LOCALAPPDATA || join(home, 'AppData', 'Local');
  return env.XDG_CONFIG_HOME || join(home, '.config');
}

/** Says which of the host's variables Zirbel can't use, as both hosts say it. */
function refused(issues: { path: PropertyKey[] }[]) {
  const name = String(issues[0]?.path[0] ?? 'the environment');
  return new Error("Zirbel can't use " + name + ' as its host gave it.');
}

/** A listener's backend and its front, as the host gave them. */
function hostedListener({ host, port }: { host: string; port: number }, url: string): HostedListener {
  const front = new URL(url);
  return { host, port, url: front.origin, hostname: front.hostname, urlPort: Number(front.port || 80) };
}

/** What Zirbel runs with: the host's word when a host started it, checked; else its own places. */
export function appHost(env: NodeJS.ProcessEnv = process.env): AppHost {
  // An empty variable is none, as ZIRBEL_* are, and as the SDK reads them.
  const given = Object.fromEntries(Object.entries(env).filter(([, value]) => value));
  if (!given.SKALET_APP_ID) {
    const home = homedir();
    const app = skaletApp(given, {
      ...ZIRBEL,
      data: given.ZIRBEL_DATA ?? join(home, '.zirbel'),
      private: given.ZIRBEL_ACCOUNT_DIR ?? join(configDirectory(home, given), 'Zirbel'),
      listeners: {},
    });
    return { inHost: false, data: app.data, account: app.private, exitWithStdin: false };
  }
  const checked = appHostEnvironment.safeParse(given);
  if (!checked.success) throw refused(checked.error.issues);
  const app = skaletApp(given);
  return {
    inHost: true,
    data: app.data,
    account: app.private,
    editor: hostedListener(app.listen('editor'), app.url('editor')),
    player: hostedListener(app.listen('player'), app.url('player')),
    token: checked.data.SKALET_PROXY_TOKEN,
    exitWithStdin: given.SKALET_EXIT_WITH_STDIN === '1',
    codex: app.runtime('codex'),
    claude: app.runtime('claude-code'),
    spaces: app.spaces,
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

/** Takes address as the one a request came from, as the proxy in front of a public URL says (public-url.ts). */
export const cameFrom = (request: IncomingMessage, address: string) => void browsers.set(request, address);
