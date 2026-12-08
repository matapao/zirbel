// Copies a game's own build into the static player's library, games/<id>/ (packages/static/catalog.ts): every file of
// the built folder as the game built it, but what the library never loads, its hidden files and the build's own
// zirbel.json. The library's zirbel.json (the game's title, players, screen and controls here) and its cover stay as
// they are: when the game's own zirbel.json changes, carry the change over by hand. The folder is then checked as the
// library's build checks it, and its files and size are said.
//   pnpm games:copy <id> <built folder>
// The games and their builds (.gitattributes says the same beside each folder):
//   derby      derby01 (DERBY01) on its zirbel-library branch, `npm run zirbel`, which writes dist/zirbel/derby01:
//              without its agents' modules and blocks (agent/, data/, zirbel.build.json), which a host's agents read
//              and the game, which bundles its data, never does
//   drifting   drifting01 (DRIFTING01) as drifting01-zirbel builds it, `node build.mjs zirbel-library`, which
//              writes out/: the game's zirbel-library branch with its multiplayer adapter beside it
import fs from 'node:fs';
import path from 'node:path';
import { catalogGame } from '../packages/static/catalog.ts';

const REPO = path.resolve(import.meta.dirname, '..');
/** What each game's build holds that its copy leaves out: paths, a folder's ending in /. */
const GAMES = {
  derby: ['agent/', 'data/', 'zirbel.build.json'],
  drifting: [],
};
/** What the library keeps of its own in a game's folder. */
const OWN = new Set(['zirbel.json', 'cover.webp', 'cover.png', 'cover.jpg']);

const [id, from] = process.argv.slice(2);
const leave = Object.prototype.hasOwnProperty.call(GAMES, id ?? '') ? GAMES[id] : undefined;
if (!leave || !from) throw new Error('Usage: pnpm games:copy <' + Object.keys(GAMES).join('|') + '> <built folder>');
const source = path.resolve(from);
if (!fs.existsSync(path.join(source, 'index.html')))
  throw new Error(source + ' has no index.html: build the game first.');
const target = path.join(REPO, 'games', id);

const left = (file) =>
  file.split('/').some((part) => part.startsWith('.')) ||
  OWN.has(file) ||
  leave.some((out) => (out.endsWith('/') ? file.startsWith(out) : file === out));

fs.mkdirSync(target, { recursive: true });
for (const entry of fs.readdirSync(target))
  if (!OWN.has(entry)) fs.rmSync(path.join(target, entry), { recursive: true });
for (const entry of fs.readdirSync(source, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = path.relative(source, path.join(entry.parentPath, entry.name)).split(path.sep).join('/');
  if (left(file)) continue;
  fs.mkdirSync(path.dirname(path.join(target, file)), { recursive: true });
  fs.copyFileSync(path.join(source, file), path.join(target, file));
}

const game = catalogGame(id, target);
const files = Object.keys(game.files).length + 1;
const bytes = Object.values(game.files).reduce(
  (sum, size) => sum + size,
  fs.statSync(path.join(target, 'index.html')).size,
);
console.log(`games/${id}: "${game.title}", ${files} files, ${(bytes / 2 ** 20).toFixed(1)} MB, from ${source}`);
