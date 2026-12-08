// Zirbel's player as a static app of a host running apps (packages/static/skalet.json): its pages, the game runtime
// and the library of games, under package/ as npm pack lays one out, beside a .tgz of it. Nothing of the editor's or
// the server's goes in, and nothing the other builds write (dist/, dist-package/) changes.
//   node scripts/package-skalet.mjs [--out DIR] [--games DIR]… [--controller PATH]
// DIR is dist-skalet/ by default, the games games/ (each game a folder games/<id>/, packages/static/catalog.ts; --games
// again adds a folder, as the browser test adds test/games/ in dist-skalet-test/); the file is zirbel-<version>.tgz, for
// every platform. --controller gives Skalet's controller page a path of the app's own on its listeners (the manifest's
// spaces.controller, e.g. /pad), which the links and QR codes to it then name; only a Skalet that knows the key installs
// such a package, so the default leaves it out.
//   package/skalet.json                the manifest
//   package/web/index.html, zirbel.js, zirbel.css, favicon.svg     the player (packages/static/app.ts)
//   package/web/library.css, zirbel-address.woff2 (with its licence)   the library's look, as every page of Zirbel's has it
//   package/web/phone-card.css         the phone card's stylesheet (public/, packages/web/phone-card.ts)
//   package/web/runtime/game-sdk.js    window.zirbel, put into every game's frame (packages/web/game-sdk.ts)
//   package/web/runtime/three.module.js, three/addons/…   three.js for the games that import it
//   package/web/games/catalog.json, games/<id>/…           the library
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { build } from 'esbuild';
import { writeLibrary } from '../packages/static/catalog.ts';
import { check, checkTarball } from './package-check.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const MIB = 2 ** 20;
const { values } = parseArgs({
  options: {
    out: { type: 'string', default: path.join(REPO, 'dist-skalet') },
    games: { type: 'string', multiple: true, default: [path.join(REPO, 'games')] },
    controller: { type: 'string' },
  },
});
const out = path.resolve(values.out);
const root = path.join(out, 'package');
const web = path.join(root, 'web');
const runtime = path.join(web, 'runtime');

const manifest = JSON.parse(fs.readFileSync(path.join(REPO, 'packages/static/skalet.json'), 'utf8'));
const { version } = JSON.parse(fs.readFileSync(path.join(REPO, 'package.json'), 'utf8'));
if (manifest.version !== version)
  throw new Error(`packages/static/skalet.json is version ${manifest.version}, package.json ${version}.`);
if (values.controller !== undefined) {
  if (!/^(?:\/[A-Za-z0-9_~-][A-Za-z0-9._~-]*)+$/.test(values.controller))
    throw new Error(`--controller ${values.controller} is no path such as /pad.`);
  manifest.spaces.controller = values.controller;
}

fs.rmSync(root, { recursive: true, force: true });
fs.mkdirSync(runtime, { recursive: true });
fs.cpSync(path.join(REPO, 'packages/static/page'), web, { recursive: true });
// The library's look and the phone card's stylesheet, as the hosts' pages have them.
for (const file of ['library.css', 'zirbel-address.woff2', 'zirbel-address-OFL.txt', 'phone-card.css'])
  fs.copyFileSync(path.join(REPO, 'public', file), path.join(web, file));
fs.writeFileSync(path.join(root, 'skalet.json'), JSON.stringify(manifest, null, 2) + '\n');
fs.copyFileSync(path.join(REPO, 'LICENSE'), path.join(root, 'LICENSE'));
fs.copyFileSync(path.join(REPO, 'node_modules/three/LICENSE'), path.join(runtime, 'three-license.txt'));
// Every addon, with the decoders and the libraries the addons load at run time; the upstream docs stay out.
fs.cpSync(path.join(REPO, 'node_modules/three/examples/jsm'), path.join(runtime, 'three/addons'), {
  recursive: true,
  filter: (file) => !file.endsWith('.md'),
});

// For the browsers the player runs in, a TV's among them: as old as Chromium 89.
const browser = { bundle: true, platform: 'browser', target: 'chrome89', minify: true };
await Promise.all([
  build({ ...browser, entryPoints: ['packages/static/app.ts'], outfile: path.join(web, 'zirbel.js'), format: 'esm' }),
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
]);
const games = writeLibrary(
  values.games.map((folder) => path.resolve(folder)),
  path.join(web, 'games'),
);

const { entries, total } = check(root);
const file = path.join(out, `zirbel-${version}.tgz`);
// No extended attributes, and on macOS none of its own metadata files beside each file.
const flags = ['--no-xattrs', ...(process.platform === 'darwin' ? ['--no-mac-metadata'] : [])];
execFileSync('tar', [...flags, '-czf', file, '-C', out, 'package'], {
  env: { ...process.env, COPYFILE_DISABLE: '1' },
  stdio: 'inherit',
});
const size = checkTarball(file);
console.log(
  `Package: ${root} and ${file} (${games.length} games, ${entries} entries, ${Math.round(total / MIB)} MB unpacked, ` +
    `${Math.round(size / MIB)} MB).`,
);
