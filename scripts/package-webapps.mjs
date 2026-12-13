// Zirbel's player as a web app of WebApps: one folder, app.json at its top, which WebApps installs (webapps-shell
// install) and serves on this computer, other devices and a public name. Its pages meet in the host's rooms
// (/.webapps/rooms.js): the spaces, the controls and the net module the player, its controller page and the games use
// are built over them (packages/webapps), and nothing else of a host's is needed. Nothing of the editor's or the
// server's goes in, and nothing the other builds write changes.
//   node scripts/package-webapps.mjs [--out DIR] [--games DIR]…
// DIR is dist-webapps/zirbel by default; the games games/ (--games again adds a folder).
//   app.json                          the app, as WebApps reads it
//   index.html, zirbel.js, zirbel.css, favicon.svg …   the player (packages/static/app.ts)
//   pad/index.html, app.js, app.css   the controller page a phone opens from a display's QR code
//   runtime/spaces.js, controls.js, net.js            the rooms' spaces, controls and netcode, for the player, the
//                                     games' own controller pages and a net game's frame
//   runtime/game-sdk.js, three.module.js, three/addons/…   the games' runtime
//   games/catalog.json, games/<id>/…  the library
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { build } from 'esbuild';
import { writeLibrary } from '../packages/static/catalog.ts';
import { check } from './package-check.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const SKALET_WEB = path.join(REPO, 'deps/skalet/web');
const MIB = 2 ** 20;
const { values } = parseArgs({
  options: {
    out: { type: 'string', default: path.join(REPO, 'dist-webapps', 'zirbel') },
    games: { type: 'string', multiple: true, default: [path.join(REPO, 'games')] },
  },
});
const out = path.resolve(values.out);
const runtime = path.join(out, 'runtime');
const { version, description } = JSON.parse(fs.readFileSync(path.join(REPO, 'package.json'), 'utf8'));

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(runtime, { recursive: true });
fs.cpSync(path.join(REPO, 'packages/static/page'), out, { recursive: true });
// The privacy page says what this host keeps, and where it runs.
fs.copyFileSync(path.join(REPO, 'packages/webapps/privacy.html'), path.join(out, 'privacy.html'));
for (const file of ['library.css', 'zirbel-address.woff2', 'zirbel-address-OFL.txt', 'phone-card.css'])
  fs.copyFileSync(path.join(REPO, 'public', file), path.join(out, file));
const app = {
  id: 'zirbel',
  name: 'Zirbel',
  version,
  description: description ?? 'Games to play together.',
  icon: 'favicon.svg',
};
fs.writeFileSync(path.join(out, 'app.json'), JSON.stringify(app, null, 2) + '\n');
fs.copyFileSync(path.join(REPO, 'LICENSE'), path.join(out, 'LICENSE'));
fs.copyFileSync(path.join(REPO, 'node_modules/three/LICENSE'), path.join(runtime, 'three-license.txt'));
fs.cpSync(path.join(REPO, 'node_modules/three/examples/jsm'), path.join(runtime, 'three/addons'), {
  recursive: true,
  filter: (file) => !file.endsWith('.md'),
});

// The spaces are the rooms': every import of a host's spaces client takes packages/webapps/spaces.ts instead, and the
// rooms' own client stays the host's, loaded from the page's origin at run time.
const rooms = {
  name: 'rooms',
  setup(b) {
    b.onResolve({ filter: /spaces\/index\.ts$/ }, (a) =>
      a.importer.startsWith(SKALET_WEB) ? { path: path.join(REPO, 'packages/webapps/spaces.ts') } : undefined,
    );
    b.onResolve({ filter: /^\/\.webapps\// }, (a) => ({ path: a.path, external: true }));
    // The controller page a game's own page goes back to is this app's, where a tab kept no other.
    b.onLoad({ filter: /controller[\\/]pages\.ts$/ }, (a) => ({
      contents: fs
        .readFileSync(a.path, 'utf8')
        .replace("'/.skalet/controller'", "new URL('../pad/', import.meta.url).pathname"),
      loader: 'ts',
    }));
  },
};
// For the browsers the player runs in, a TV's among them: as old as Chromium 89.
const browser = {
  bundle: true,
  platform: 'browser',
  target: 'chrome89',
  minify: true,
  plugins: [rooms],
  define: { ZIRBEL_HOST_MODULES: '"runtime/"' },
};
// What older browsers lack (queueMicrotask and the like), in the pages that join rooms: as Skalet's own spaces have it.
const legacy = { inject: [path.join(SKALET_WEB, 'shared/legacy.ts')] };
const pad = path.join(out, 'pad');
fs.mkdirSync(pad);
fs.writeFileSync(
  path.join(pad, 'index.html'),
  fs
    .readFileSync(path.join(SKALET_WEB, 'controls/controller/index.html'), 'utf8')
    .replaceAll('/.skalet/controller/', ''),
);
await Promise.all([
  build({ ...browser, entryPoints: ['packages/static/app.ts'], outfile: path.join(out, 'zirbel.js'), format: 'esm' }),
  build({
    ...browser,
    entryPoints: ['packages/web/game-sdk.ts'],
    outfile: path.join(runtime, 'game-sdk.js'),
    format: 'iife',
  }),
  build({
    ...browser,
    entryPoints: ['node_modules/three/build/three.module.js'],
    outfile: path.join(runtime, 'three.module.js'),
    format: 'esm',
    legalComments: 'inline',
  }),
  ...[
    ['packages/webapps/spaces.ts', 'spaces.js'],
    [path.join(SKALET_WEB, 'controls/index.ts'), 'controls.js'],
    [path.join(SKALET_WEB, 'net/index.ts'), 'net.js'],
  ].map(([entry, file]) =>
    build({
      ...browser,
      ...(file === 'spaces.js' ? legacy : {}),
      entryPoints: [entry],
      outfile: path.join(runtime, file),
      format: 'esm',
    }),
  ),
  build({
    ...browser,
    ...legacy,
    entryPoints: { app: 'packages/webapps/pad.ts' },
    outdir: pad,
    format: 'esm',
  }),
  build({ ...browser, entryPoints: { app: path.join(SKALET_WEB, 'controls/controller/app.css') }, outdir: pad }),
]);

// The games as they are, but that a game's own controller page imports the controls from the runtime folder beside the
// games, where its address on a host's origin was.
const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'zirbel-games-'));
const folders = values.games.map((folder, i) => {
  const to = path.join(stage, String(i));
  fs.cpSync(path.resolve(folder), to, { recursive: true });
  for (const id of fs.readdirSync(to)) {
    const game = path.join(to, id);
    if (!fs.statSync(game).isDirectory()) continue;
    for (const file of fs.readdirSync(game, { recursive: true })) {
      if (!file.endsWith('.js')) continue;
      const at = path.join(game, file);
      const text = fs.readFileSync(at, 'utf8');
      if (!text.includes("'/.skalet/controls.js'")) continue;
      const relative = path.posix.relative(path.posix.join('games', id, path.dirname(file)), 'runtime/controls.js');
      fs.writeFileSync(at, text.replaceAll("'/.skalet/controls.js'", JSON.stringify(relative)));
    }
  }
  return to;
});
const games = writeLibrary(folders, path.join(out, 'games'));
fs.rmSync(stage, { recursive: true, force: true });

const { entries, total } = check(out);
console.log(`App: ${out} (${games.length} games, ${entries} entries, ${Math.round(total / MIB)} MB).`);
