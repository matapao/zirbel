// A built game's looks in a library (sdk/looks.ts), from its files: its zirbel.json, read as describedGame reads it
// (at most 64 KB; anything that isn't right left out), and its cover picture. A host's lobby lists an offered release's
// (lobby.ts), and the editor a game's (project-routes.ts); host/looks.go is the Go host's.
import { GAME_FILE_TYPES } from '../sdk/game.ts';
import { COVERS, gameLooks, hueOf, type Looks } from '../sdk/looks.ts';
import { head, type Projects } from './projects.ts';

const MANIFEST_BYTES = 65_536;

/** What a library shows of a game besides its title: its hue, the name of its cover picture, and the rest it gives. */
export type BuiltLooks = Omit<Looks, 'title' | 'hue'> & { hue: number; cover?: string };

/** The looks of the game id, its files by path and their bytes by hash. */
export function builtLooks(
  id: string,
  files: Readonly<Record<string, string>> | undefined,
  bytes: (hash: string) => Buffer | undefined,
): BuiltLooks {
  const has = (path: string) => files !== undefined && Object.hasOwn(files, path);
  const manifest = has('zirbel.json') ? bytes(files?.['zirbel.json'] ?? '') : undefined;
  const { hue, focus, stage, back, madeBy, credits } = gameLooks(
    manifest && manifest.length <= MANIFEST_BYTES ? manifest.toString('utf8') : undefined,
    'zirbel.json',
    false,
  );
  const cover = COVERS.find(has);
  return {
    hue: hue ?? hueOf(id),
    ...(cover ? { cover } : {}),
    ...(focus ? { focus } : {}),
    ...(stage ? { stage } : {}),
    ...(back ? { back } : {}),
    ...(madeBy ? { madeBy } : {}),
    ...(credits ? { credits } : {}),
  };
}

/** A cover picture's bytes and type, of the game whose files these are; none where it has none. */
export function coverPicture(
  files: Readonly<Record<string, string>> | undefined,
  bytes: (hash: string) => Buffer | undefined,
) {
  const cover = COVERS.find((path) => files !== undefined && Object.hasOwn(files, path));
  const picture = cover && bytes(files?.[cover] ?? '');
  if (!cover || !picture?.length) return undefined;
  return { bytes: picture, type: GAME_FILE_TYPES[cover.slice(cover.lastIndexOf('.') + 1)] ?? 'image/png' };
}

/** A game in the editor's library: the files of its main branch's head, and their bytes where the store has them. */
export function projectGame(projects: Projects, projectId: string) {
  const files = head(projects.read(projectId), 'main').game?.files;
  const bytes = (hash: string) => {
    try {
      return projects.readAsset(hash);
    } catch {
      return undefined;
    }
  };
  return { files, bytes };
}
