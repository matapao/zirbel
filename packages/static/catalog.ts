// The static player's library, read at build time (scripts/package-skalet.mjs) from a folder of games: each game a folder
// games/<id>/ with its index.html at the top and its files beside it, as a game is built (the paths a game's files
// may have, sdk/game.ts), and its zirbel.json, which says how many play it and over what (core/game-files.ts). A game
// sharing state, not bringing its own netcode, says so in .zirbel/game.json as a git clone of a game does
// ({ "maxPlayers": 2 to 4 }). Hidden paths (a segment starting with a dot) stay out. The catalog lists every game with
// its title (zirbel.json's title, else its page's <title>), its cover (cover.webp, .png or .jpg beside index.html, and
// zirbel.json's cover: { hue, focus: [x, y] }), players and files with their sizes; a game the player can't serve, or a
// zirbel.json that isn't JSON or whose title or cover isn't right, fails the build.
import fs from 'node:fs';
import path from 'node:path';
import { describedGame, GAME_BYTES } from '../core/game-files.ts';
import { checkedControls } from '../sdk/controls.ts';
import { gameFilePath, MAX_GAME_FILES, NET_PLAYERS, SHARED_PLAYERS } from '../sdk/game.ts';
import type { CatalogGame } from './game-load.ts';

/** A game's folder name, which is its id in the catalog and in ?game=. */
const GAME_ID = /^[a-z0-9][a-z0-9-]{0,47}$/;
const MAX_GAMES = 200;
const OWN_JSON = '.zirbel/game.json';
const COVERS = ['cover.webp', 'cover.png', 'cover.jpg'];
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

const hidden = (file: string) => file.split('/').some((segment) => segment.startsWith('.'));

/** Every regular file under dir, by its path from dir; a link or a special file fails. */
function filesUnder(dir: string, prefix = ''): string[] {
  const found: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) found.push(...filesUnder(path.join(dir, entry.name), name + '/'));
    else if (entry.isFile()) found.push(name);
    else throw new Error(name + ': a link or a special file, which a game can’t hold.');
  }
  return found;
}

/** A page's title, as its <title> says it. */
export function pageTitle(html: string) {
  const raw = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? '';
  return raw
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
      if (name[0] !== '#') return ENTITIES[name.toLowerCase()] ?? whole;
      const code = name[1] === 'x' || name[1] === 'X' ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
    })
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

/** What .zirbel/game.json says of the players: a number from 1 to 16, and net. */
function ownPlayers(text: string | undefined, where: string) {
  if (text === undefined) return {};
  let own: unknown;
  try {
    own = JSON.parse(text);
  } catch {
    throw new Error(where + ' is not JSON.');
  }
  const { maxPlayers, net } = (typeof own === 'object' && own !== null ? own : {}) as Record<string, unknown>;
  if (
    maxPlayers !== undefined &&
    (!Number.isInteger(maxPlayers) || (maxPlayers as number) < 1 || (maxPlayers as number) > NET_PLAYERS)
  )
    throw new Error(where + ': maxPlayers is 1 to ' + NET_PLAYERS + '.');
  return { ...(typeof maxPlayers === 'number' ? { maxPlayers } : {}), ...(net === true ? { net: true as const } : {}) };
}

/** A hue for a game whose zirbel.json gives none: from its id, the same at every build. */
export function hueOf(id: string) {
  let hue = 0;
  for (const char of id) hue = (hue * 31 + (char.codePointAt(0) ?? 0)) % 360;
  return hue;
}

const fraction = (value: unknown): value is number => typeof value === 'number' && value >= 0 && value <= 1;

/** zirbel.json's title and cover, checked: a value that isn't right fails, with where it is, as does a zirbel.json that
 *  isn't JSON (which would leave the game alone, its title and cover unread). */
function looks(text: string | undefined, where: string) {
  if (text === undefined) return {};
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error(where + ' is not JSON.');
  }
  const { title, cover } = (typeof json === 'object' && json !== null ? json : {}) as Record<string, unknown>;
  if (title !== undefined && (typeof title !== 'string' || !title.trim() || title.trim().length > 80))
    throw new Error(where + ': title is 1 to 80 characters.');
  if (cover === undefined) return title === undefined ? {} : { title: title.trim() };
  const { hue, focus } = (typeof cover === 'object' && cover !== null ? cover : { hue: -1 }) as Record<string, unknown>;
  if (hue !== undefined && (typeof hue !== 'number' || !Number.isFinite(hue) || hue < 0 || hue > 360))
    throw new Error(where + ': cover.hue is a number from 0 to 360.');
  if (focus !== undefined && !(Array.isArray(focus) && focus.length === 2 && focus.every(fraction)))
    throw new Error(where + ': cover.focus is [x, y], each from 0 to 1.');
  return {
    ...(typeof title === 'string' ? { title: title.trim() } : {}),
    ...(typeof hue === 'number' ? { hue: Math.round(hue) } : {}),
    ...(Array.isArray(focus) ? { focus: [Number(focus[0]), Number(focus[1])] as [number, number] } : {}),
  };
}

/** One game of the library, from its folder. */
export function catalogGame(id: string, dir: string): CatalogGame {
  const where = 'games/' + id;
  if (!GAME_ID.test(id)) throw new Error(where + ': a game’s folder is named with a-z, 0-9 and -, as its id.');
  const all = filesUnder(dir);
  if (!all.includes('index.html')) throw new Error(where + ' has no index.html.');
  const paths = all.filter((file) => !hidden(file) && file !== 'index.html').sort();
  const wrong = paths.filter((file) => !gameFilePath.safeParse(file).success);
  if (wrong.length)
    throw new Error(
      where + ': ' + wrong.slice(0, 5).join(', ') + ' are not paths a game’s files may have (sdk/game.ts).',
    );
  if (paths.length > MAX_GAME_FILES) throw new Error(where + ' holds over ' + MAX_GAME_FILES + ' files.');
  const files: Record<string, number> = {};
  let total = 0;
  for (const file of ['index.html', ...paths]) {
    const size = fs.statSync(path.join(dir, file)).size;
    total += size;
    if (file !== 'index.html') files[file] = size;
  }
  if (total > GAME_BYTES) throw new Error(where + ' is ' + total + ' bytes, over ' + GAME_BYTES + '.');
  const read = (file: string) => fs.readFileSync(path.join(dir, file));
  const html = read('index.html').toString('utf8');
  const manifest = paths.includes('zirbel.json') ? read('zirbel.json').toString('base64') : undefined;
  const described = describedGame(manifest, (file) => paths.includes(file));
  const look = looks(
    paths.includes('zirbel.json') ? read('zirbel.json').toString('utf8') : undefined,
    where + '/zirbel.json',
  );
  const cover = COVERS.find((file) => paths.includes(file));
  const own = ownPlayers(all.includes(OWN_JSON) ? read(OWN_JSON).toString('utf8') : undefined, where + '/' + OWN_JSON);
  // The player's own type of the controls, which describedGame checked already.
  const controls = checkedControls(described.controls);
  const net = described.net ?? own.net;
  const maxPlayers = described.net ? described.maxPlayers : (own.maxPlayers ?? 1);
  if (!net && maxPlayers > SHARED_PLAYERS)
    throw new Error(where + ': a game sharing state has up to ' + SHARED_PLAYERS + ' players.');
  // Without netcode of its own, a game for several shares state.
  let over: { net?: true; shared?: true } = {};
  if (net) over = { net: true };
  else if (maxPlayers > 1) over = { shared: true };
  return {
    id,
    title: look.title ?? (pageTitle(html) || id),
    hue: look.hue ?? hueOf(id),
    ...(cover ? { cover } : {}),
    ...(look.focus ? { focus: look.focus } : {}),
    maxPlayers,
    ...over,
    ...(described.adapter ? { adapter: described.adapter } : {}),
    ...(controls ? { controls } : {}),
    files,
  };
}

/** Every game in the folders, by title, each with the folder it is in: none where there is no folder. */
function gamesIn(folders: readonly string[]) {
  const found = new Map<string, string>();
  for (const folder of folders) {
    if (!fs.existsSync(folder)) continue;
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      if (found.has(entry.name)) throw new Error('Two games are named ' + entry.name + '.');
      found.set(entry.name, path.join(folder, entry.name));
    }
  }
  if (found.size > MAX_GAMES) throw new Error('The library holds over ' + MAX_GAMES + ' games.');
  return [...found]
    .map(([id, dir]) => ({ game: catalogGame(id, dir), dir }))
    .sort((a, b) => a.game.title.localeCompare(b.game.title, 'en') || (a.game.id < b.game.id ? -1 : 1));
}

/** Every game in the folders, by title. */
export const readCatalog = (...folders: string[]) => gamesIn(folders).map(({ game }) => game);

/** Copies the games of the folders to to, each file as it is, hidden ones left out, with catalog.json beside them. */
export function writeLibrary(folders: readonly string[], to: string) {
  const found = gamesIn(folders);
  const games = found.map(({ game }) => game);
  fs.mkdirSync(to, { recursive: true });
  for (const { game, dir } of found)
    for (const file of ['index.html', ...Object.keys(game.files)]) {
      const target = path.join(to, game.id, file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.copyFileSync(path.join(dir, file), target);
    }
  fs.writeFileSync(path.join(to, 'catalog.json'), JSON.stringify({ games }) + '\n');
  return games;
}
