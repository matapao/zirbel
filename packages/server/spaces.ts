// The spaces kernel, which carries the multiplayer of games with their own netcode. Zirbel runs it as a child (its
// binary's `spaces` mode, with Zirbel's skalet.json), or, under a host that already runs one (its local socket in
// app-host.ts's spaces), uses that host's and runs none. Zirbel's own code reaches it over its local socket (spaces-socket.ts);
// pages reach it through /.skalet/* on Zirbel's listeners, which spaces-proxy.ts forwards to the child's address. Under
// a host, its fronts answer those paths themselves, and the editor's playtests, on a listener no front serves, get the
// kernel's modules alone from the owner's front. The socket's address and token stay in this process: they are no
// harness's or game's. On a host's socket alone, Zirbel also says how it is (app.status, report), for the dot the host
// shows on its tile.
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import type { SpaceKernel } from '../core/rooms.ts';
import {
  APP_STATUS_MOST,
  appStatus,
  spacesList,
  spacesMember,
  spacesOpened,
  spacesStart,
  spacesTicket,
} from '../sdk/contracts.ts';
import type { SpacesRoute } from './spaces-proxy.ts';
import { SpacesError, SpacesSocket } from './spaces-socket.ts';

/** How long a child has to print its start line, and the waits before starting it again: doubled up to the last. */
const START_TIME = 10_000;
const BACKOFF = [1000, 2000, 4000, 8000, 16_000, 30_000];
/** A child that ran this long starts the backoff over when it ends. */
const STEADY = 60_000;
/** The listener of Zirbel's skalet.json that its rooms' spaces are for, the observers each takes beside its players,
 *  as a room's spectators, and how long a member who drops keeps its place (a lockstep game waits that long for it). */
const PLAYER = 'player';
const OBSERVERS = 4;
const GRACE_SECONDS = 15;
const secretPattern = /^[A-Za-z0-9_-]{16,128}$/;

/** A count as app.status takes it: a whole number from 0 to the most it shows. */
const statusCount = (value: number) =>
  Number.isFinite(value) ? Math.min(APP_STATUS_MOST, Math.max(0, Math.floor(value))) : 0;
const NO_STATUS = { busy: 0, needs: 0 };

const binaryName = 'skalet' + (process.platform === 'win32' ? '.exe' : '');
/** What Zirbel says where it runs as root: the kernel never does, so Zirbel starts none, and says so once. */
export const AS_ROOT =
  'Zirbel runs as root, and the spaces kernel never does: games with their own netcode play alone. Run Zirbel as a ' +
  'standard user for multiplayer.';

/** The binary: the one named (--spaces-binary, ZIRBEL_SPACES_BINARY), else one beside the host's program (the box
 *  image's), else the one `pnpm run deps` built in the repository. */
export function spacesBinary(named: string | undefined, dist: string) {
  if (named) return named;
  return [join(dist, binaryName), join(dist, '..', 'deps', 'skalet', 'bin', binaryName)].find((path) =>
    existsSync(path),
  );
}

export type SpacesOptions = {
  /** The kernel's binary, if there is one. */
  binary?: string | undefined;
  /** Zirbel's skalet.json, whose listeners and spaces block the child serves. */
  manifest: string;
  /** The child's environment, without the host's kernel: the process's own by default. */
  env?: NodeJS.ProcessEnv;
  /** The kernel a host that runs apps gives: its local socket and Zirbel's token on it. */
  host?: { address: string; token: string } | undefined;
  /** Under a host that runs the kernel, the owner's front, which serves the kernel's modules. */
  modules?: string | undefined;
  /** Whether this process runs as root (its effective user is 0), which the kernel refuses. */
  asRoot?: boolean;
};

export class Spaces implements SpaceKernel {
  /** The child's address for /.skalet/*, and the token it goes with, while it runs. */
  private childRoute: { http: string; token: string } | null = null;
  private socket: SpacesSocket | undefined;
  private child: ChildProcess | undefined;
  private timer?: NodeJS.Timeout;
  private attempt = 0;
  private stopped = false;
  private readonly resets = new Set<() => void>();
  /** How Zirbel is now (report), and what the host's connection holds of it: a new one none, as the host starts it. */
  private status = NO_STATUS;
  private told = NO_STATUS;
  private statusFailed = false;

  private readonly options: SpacesOptions;

  constructor(options: SpacesOptions) {
    this.options = options;
  }

  /** Where /.skalet/* goes: the child's address with its token; under a host, the kernel's modules alone, from the
   *  owner's front (modules); none while neither is there. */
  get target(): SpacesRoute {
    if (this.childRoute) return this.childRoute;
    const { modules, host } = this.options;
    return modules && host ? { http: modules, token: '', modules: true } : null;
  }

  /** Whether spaces can be opened now. */
  get available() {
    return Boolean(this.socket);
  }

  /** Starts the kernel, or connects to the host's: resolves once the first try has succeeded or failed. */
  async start() {
    const { binary, host } = this.options;
    if (host) {
      await this.connect(host.address, host.token, null);
      return;
    }
    if (!binary) return;
    if (!existsSync(binary)) {
      console.error('Zirbel finds no spaces kernel at ' + binary + ': games with their own netcode play alone.');
      return;
    }
    // The kernel never runs as root, so Zirbel doesn't start it there and try again for ever.
    if (this.options.asRoot ?? process.geteuid?.() === 0) {
      console.error(AS_ROOT);
      return;
    }
    await this.spawn(binary);
  }

  /** Calls the kernel; a SpacesError when none runs or it refuses. */
  call(method: string, params: Record<string, unknown>) {
    return this.socket
      ? this.socket.call(method, params)
      : Promise.reject(new SpacesError('unavailable', "Multiplayer isn't available on this host now."));
  }

  /** A space for a net game's room, for the player listener, with the binary lane and the code Zirbel chose for it, if
   *  any (a SpacesError taken when another space has it): its id, and the invitation its link holds. */
  async open({ participants, code }: { participants: number; code?: string }) {
    const opened = spacesOpened.parse(
      await this.call('space.open', {
        rules: null,
        listener: PLAYER,
        members: { participants, observers: OBSERVERS },
        ...(code ? { code } : {}),
        binary: true,
        graceSeconds: GRACE_SECONDS,
      }),
    );
    // The kernel's link names it join.invite (to an app's own page), skalet.invite (as it did before) or invite (to its
    // own controller page): the first of these it has.
    const fragment = new URLSearchParams(opened.link.split('#')[1] ?? '');
    const invite = fragment.get('join.invite') ?? fragment.get('skalet.invite') ?? fragment.get('invite') ?? '';
    if (!secretPattern.test(invite)) {
      this.close(opened.space);
      throw new SpacesError('protocol', 'The spaces kernel gave a link without its invitation.');
    }
    return { space: opened.space, invite };
  }

  /** A one-time ticket into a space, for a name and a role. */
  async ticket(space: string, name: string, role: 'participant' | 'observer') {
    return spacesTicket.parse(await this.call('space.ticket', { space, name, role })).ticket;
  }

  /** The member of a space a page's proof names, which uses the proof up; a SpacesError expired when it names none. */
  async member(space: string, proof: string) {
    return spacesMember.parse(await this.call('space.member', { space, proof })).member;
  }

  /** Ends a space; its members hear it closed. */
  close(space: string) {
    this.call('space.close', { space }).catch(() => {});
  }

  /** Every space of Zirbel's the kernel holds, by id: whether any member is connected. */
  async list() {
    const listed = spacesList.parse(await this.call('space.list', {}));
    return new Map(listed.map((item) => [item.space, { connected: item.members.some((member) => member.connected) }]));
  }

  /**
   * Says how Zirbel is to the host that runs it (app.status): busy, the agent turns running, and needs, the questions
   * and approvals waiting for the person, each clamped to what the host takes. Only on the host's own socket, never to
   * Zirbel's own child; only when it changed, and again once the socket is back, since the host forgets it as one ends.
   * A call that fails is said once, quietly, and changes nothing else.
   */
  report({ busy, needs }: { busy: number; needs: number }) {
    this.status = { busy: statusCount(busy), needs: statusCount(needs) };
    this.tell();
  }

  private tell() {
    const socket = this.socket;
    const { status, told } = this;
    if (!this.options.host || !socket || (status.busy === told.busy && status.needs === told.needs)) return;
    this.told = status;
    socket.call('app.status', appStatus.parse(status)).catch((error: unknown) => {
      // A socket that ended has it again from the next one.
      if (this.socket !== socket || this.statusFailed) return;
      this.statusFailed = true;
      console.error(
        "Zirbel can't tell its host how it is: " + (error instanceof Error ? error.message : String(error)),
      );
    });
  }

  /** Hears that the kernel went, and every space it held with it. */
  onReset(listener: () => void) {
    this.resets.add(listener);
  }

  async stop() {
    this.stopped = true;
    clearTimeout(this.timer);
    this.socket?.close();
    const child = this.child;
    if (!child || child.exitCode !== null || child.signalCode !== null) return;
    await new Promise<void>((done) => {
      const force = setTimeout(() => child.kill('SIGKILL'), 3000);
      child.once('exit', () => {
        clearTimeout(force);
        done();
      });
      // It ends when its stdin closes, and on SIGTERM.
      child.stdin?.end();
      child.kill('SIGTERM');
    });
  }

  private async spawn(binary: string) {
    const env: NodeJS.ProcessEnv = { ...(this.options.env ?? process.env), SKALET_EXIT_WITH_STDIN: '1' };
    delete env.SKALET_SPACES;
    delete env.SKALET_SPACES_TOKEN;
    const child = spawn(binary, ['spaces', '--manifest', this.options.manifest], {
      env,
      stdio: ['pipe', 'pipe', 'inherit'],
    });
    this.child = child;
    child.on('error', () => {});
    const born = Date.now();
    // Its stdin is held open for as long as Zirbel runs: the child ends with it, even when Zirbel is killed.
    child.stdin?.on('error', () => {});
    child.once('exit', () => {
      if (this.child === child) this.child = undefined;
      this.childRoute = null;
      if (Date.now() - born > STEADY) this.attempt = 0;
      this.retry(() => this.spawn(binary));
    });
    try {
      const line = await firstLine(child);
      const started = spacesStart.parse(JSON.parse(line));
      await this.connect(started.socket, started.token, started.spaces);
    } catch (error) {
      console.error('The spaces kernel did not start: ' + (error instanceof Error ? error.message : String(error)));
      child.kill('SIGKILL');
    }
  }

  private async connect(address: string, token: string, http: string | null) {
    try {
      const socket = await SpacesSocket.open(address, token);
      this.socket = socket;
      this.childRoute = http ? { http, token } : null;
      this.told = NO_STATUS;
      this.tell();
      socket.onEnd(() => {
        if (this.socket !== socket) return;
        this.socket = undefined;
        this.childRoute = null;
        for (const listener of this.resets) listener();
        // Under a host, its socket comes back; a child's comes back with the child, which goes without it.
        if (!http) this.retry(() => this.connect(address, token, null));
        else if (!this.stopped) this.child?.kill('SIGTERM');
      });
    } catch (error) {
      if (!http) {
        console.error(
          "Zirbel can't reach the spaces kernel at " +
            address +
            ': ' +
            (error instanceof Error ? error.message : String(error)),
        );
        this.retry(() => this.connect(address, token, null));
      } else throw error;
    }
  }

  private retry(again: () => Promise<void>) {
    if (this.stopped) return;
    const wait = BACKOFF[Math.min(this.attempt++, BACKOFF.length - 1)]!;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      if (!this.stopped) void again();
    }, wait);
    this.timer.unref();
  }
}

/** The child's first line on stdout, its start line; what follows is read and let go. */
function firstLine(child: ChildProcess) {
  return new Promise<string>((resolve, reject) => {
    if (!child.stdout) {
      reject(new Error('it has no stdout'));
      return;
    }
    const lines = createInterface({ input: child.stdout });
    const timer = setTimeout(() => reject(new Error('it printed no start line')), START_TIME);
    lines.once('line', (line) => {
      clearTimeout(timer);
      resolve(line);
    });
    child.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error('it ended with ' + code));
    });
    child.once('error', (error) => {
      clearTimeout(timer);
      reject(error);
    });
  });
}
