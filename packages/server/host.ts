import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { newId, Projects } from '../core/projects.ts';
import { Releases } from '../core/releases.ts';
import { Rooms } from '../core/rooms.ts';
import { appHost } from './app-host.ts';
import { importReleases, Players, readLanHost, readPort, stopOnSignal } from './hosting.ts';
import { exitWithParent } from './parent.ts';
import { readPublicFront } from './public-url.ts';
import { claimDirectory } from './service-lock.ts';

// Headless host (`--host-only`): serves releases to players without the editor,
// harnesses or MCP, so it stays small enough for a Raspberry Pi.
const { values } = parseArgs({
  options: {
    'host-only': { type: 'boolean' },
    data: { type: 'string' },
    lan: { type: 'boolean' },
    'player-port': { type: 'string' },
    'player-host': { type: 'string' },
    'pads-socket': { type: 'string' },
    'spaces-binary': { type: 'string' },
    'public-url': { type: 'string' },
    'client-address-header': { type: 'string' },
    release: { type: 'string', multiple: true },
    import: { type: 'string', multiple: true },
  },
});

async function start() {
  // Under a host that runs apps, its data folder, its player listener behind its front and its spaces kernel; on its
  // own, its own data folder (app-host.ts).
  const hosted = appHost();
  const root = resolve(values.data ?? hosted.data);
  const playerPort = readPort(values['player-port'] ?? process.env.ZIRBEL_PLAYER_PORT ?? '4174');
  const lanHost = readLanHost(values['player-host'] ?? process.env.ZIRBEL_LAN_HOST);
  // Behind a proxy that ends TLS for the LAN listener at a public https origin (public-url.ts).
  const publicFront = readPublicFront(
    values['public-url'] || process.env.ZIRBEL_PUBLIC_URL,
    values['client-address-header'] || process.env.ZIRBEL_CLIENT_ADDRESS_HEADER,
  );
  if (publicFront && !values.lan)
    throw new Error('The public URL is the LAN player listener’s: start the host with --lan.');
  const boot = newId();
  const releases = new Releases(new Projects(root), fileURLToPath(new URL('./web/', import.meta.url)));
  const players = new Players(new Rooms(), releases, {
    playerPort,
    lanHost,
    spacesBinary: values['spaces-binary'] || process.env.ZIRBEL_SPACES_BINARY || undefined,
    publicFront,
    hosted: { player: hosted.player, token: hosted.token, spaces: hosted.spaces },
  });
  const claim = claimDirectory(root, { pid: process.pid, port: 0, boot, editor: false });
  if (!claim.owner) throw new Error('This project directory is owned by process ' + claim.pid + '.');
  let stopping = false;
  const stop = async () => {
    if (stopping) return;
    stopping = true;
    await players.close();
    claim.release();
  };
  try {
    importReleases(releases, values.import ?? []);
    await players.startSpaces();
    const shared = Boolean(values.lan || hosted.player);
    const local = await players.openLocal(shared ? 0 : playerPort);
    if (shared) await players.startLan();
    // Where the box's controller service brings its gamepads (pads-socket.ts).
    const pads = values['pads-socket'] || process.env.ZIRBEL_PADS_SOCKET;
    if (pads) await players.listenForPads(pads);
    for (const id of values.release ?? []) console.log(JSON.stringify(await players.start(id, shared)));
    console.log(
      JSON.stringify({
        pid: process.pid,
        data: root,
        editor: null,
        player: 'http://127.0.0.1:' + local.port,
        mcp: false,
      }),
    );
    process.once('SIGINT', () => void stopOnSignal(stop));
    process.once('SIGTERM', () => void stopOnSignal(stop));
    exitWithParent(stop);
  } catch (error) {
    await stop();
    throw error;
  }
}

try {
  await start();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
