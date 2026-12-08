// Games imported as a built folder: index.html becomes the game document, and every other file is
// stored by its content hash and listed in the document's files.
import { z } from 'zod';
import { PORTABLE_FILE_LIMIT } from '../sdk/contracts.ts';
import { checkedControls, type Controls } from '../sdk/controls.ts';
import {
  adapterPath,
  gameDocument,
  gameFilePath,
  MAX_GAME_FILES,
  NET_PLAYERS,
  type GameDocument,
} from '../sdk/game.ts';
import { LAYOUT_BYTES, padLayout } from '../sdk/pad-controls.ts';
import { ZirbelError } from './errors.ts';
import type { Projects } from './projects.ts';
import type { Ident } from './git.ts';

const base64 = z
  .string()
  .max(PORTABLE_FILE_LIMIT)
  .regex(/^[A-Za-z0-9+/]*={0,2}$/);

// The body of POST /api/projects/import-game: a built folder, each file as base64 by its path. Its hidden paths (a
// segment starting with a dot, such as a repository's own folder or .DS_Store) are left out; the others must be game
// paths.
export const gameFolder = z.strictObject({
  title: z.string().trim().min(1).max(80).optional(),
  files: z.record(z.string().max(1024), base64),
});
const keptFolder = gameFolder.extend({ files: z.record(gameFilePath, base64) });
const hidden = (path: string) => path.split('/').some((segment) => segment.startsWith('.'));

// A built folder can carry zirbel.json, the earlier Zirbel's description of a game. players.max above
// 1 there says the game brings its own netcode: it plays in a space of the spaces kernel, with up to
// 16 players. A file that says otherwise, can't be read or is over 64 KB leaves a game for one. Such a
// game's multiplayer.adapter names its adapter, one of the folder's .js or .mjs files (has): anything
// else leaves it without one. Any game's controls (sdk/controls.ts) give gamepad inputs keyboard codes: controls.keys an
// object of known inputs and their codes, at least one, controls.players 1 to 8 places' keys, names and colours, and
// controls.layout what its phones show while it hasn't sent a layout of its own, one a screen's game could send (as the
// pads socket checks it, sdk/pad-controls.ts, in that schema's order), each where it is right and else left out.
const MANIFEST_BASE64 = Math.ceil(65_536 / 3) * 4;
/** What a game's index.html and files may hold in all, as an imported folder may: what 48 MB of base64 carries. */
export const GAME_BYTES = Math.floor((PORTABLE_FILE_LIMIT * 3) / 4);
type Described = { players?: { max?: unknown }; multiplayer?: { adapter?: unknown }; controls?: unknown } | null;

/** The controls as the game document holds them: the layout only where a screen's game could send it. */
function documentControls({ layout, ...rest }: Controls): Pick<GameDocument, 'controls'> {
  const parsed = layout === undefined ? undefined : padLayout.safeParse(layout);
  const kept =
    parsed?.success && Buffer.byteLength(JSON.stringify(parsed.data)) <= LAYOUT_BYTES
      ? { ...rest, layout: parsed.data }
      : rest;
  return Object.keys(kept).length ? { controls: kept } : {};
}

export function describedGame(
  manifest: string | undefined,
  has: (path: string) => boolean,
): Pick<GameDocument, 'maxPlayers' | 'net' | 'adapter' | 'controls'> {
  if (manifest === undefined || manifest.length > MANIFEST_BASE64) return { maxPlayers: 1 };
  let described: Described;
  try {
    described = JSON.parse(Buffer.from(manifest, 'base64').toString('utf8')) as Described;
  } catch {
    return { maxPlayers: 1 };
  }
  const checked = checkedControls(described?.controls);
  const controls = checked ? documentControls(checked) : {};
  const max = described?.players?.max,
    adapter = described?.multiplayer?.adapter;
  if (typeof max !== 'number' || !Number.isInteger(max) || max <= 1) return { maxPlayers: 1, ...controls };
  return {
    maxPlayers: Math.min(max, NET_PLAYERS),
    net: true,
    ...(adapterPath.safeParse(adapter).success && has(adapter as string) ? { adapter: adapter as string } : {}),
    ...controls,
  };
}

/** A new project from a built folder, and the hidden paths it left out (skipped, sorted), when there were any. */
export function importGameFolder(projects: Projects, raw: unknown, author?: Ident) {
  const folder = gameFolder.parse(raw);
  const { title } = folder;
  const paths = Object.keys(folder.files);
  const skipped = paths.filter(hidden).sort();
  const { files } = keptFolder.parse({
    ...folder,
    files: Object.fromEntries(paths.filter((path) => !hidden(path)).map((path) => [path, folder.files[path]])),
  });
  const entry = files['index.html'];
  if (entry === undefined) throw new ZirbelError(422, 'A game folder needs an index.html at its top.');
  if (Object.keys(files).length > MAX_GAME_FILES + 1)
    throw new ZirbelError(413, 'A game folder holds up to 1000 files besides index.html.');
  if (Object.values(files).some((data) => data.length % 4)) throw new ZirbelError(400, 'files · Invalid base64');
  let html: string;
  try {
    html = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.from(entry, 'base64'));
  } catch {
    throw new ZirbelError(422, 'index.html must be UTF-8 text.');
  }
  gameDocument.shape.html.parse(html); // before anything is stored
  // Sorted, as the Go host writes a map, so both hosts hash the same document.
  const stored: Record<string, string> = {};
  for (const path of Object.keys(files).sort()) {
    if (path !== 'index.html') stored[path] = projects.storeAsset(Buffer.from(files[path]!, 'base64'));
  }
  const project = projects.createRevision(
    title ?? 'Imported game',
    {
      game: { html, ...describedGame(files['zirbel.json'], (path) => Object.hasOwn(stored, path)), files: stored },
      assets: [],
      label: 'Imported game folder',
    },
    author,
  );
  return skipped.length ? { ...project, skipped } : project;
}
