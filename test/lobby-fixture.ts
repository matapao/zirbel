// For the lobby contract: releases to offer (of a two-player game twice, a one-player game, another two-player game,
// one that may not be played, and a built game with its looks and a cover picture) and the editor started with them,
// with its player listener.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { TestContext } from 'node:test';
import { importGameFolder } from '../packages/core/game-files.ts';
import { Projects } from '../packages/core/projects.ts';
import { Releases } from '../packages/core/releases.ts';
import type { Release } from '../packages/sdk/contracts.ts';
import { launch, rights, tempDir } from './helpers.ts';

export function fixtures(t: TestContext) {
  const root = tempDir(t, 'zirbel-lobby-');
  const projects = new Projects(join(root, 'source'));
  const releases = new Releases(projects, 'dist/web');
  const write = (name: string, release: Release) => {
    const file = join(root, name + '.json');
    writeFileSync(file, JSON.stringify(release));
    return { file, id: release.manifest.releaseId, game: release.manifest.gameId };
  };
  const game = (title: string, maxPlayers: number) =>
    projects.createGame(title, { html: '<!doctype html><canvas></canvas>', maxPlayers }).id;
  const shared = game('Shared', 2);
  const fixture = {
    data: join(root, 'data'),
    shared: write('shared', releases.package(shared, 'main', rights, false)),
    again: write('again', releases.package(shared, 'main', rights, false)),
    alone: write('alone', releases.package(game('Alone', 1), 'main', rights, false)),
    tiles: write('tiles', releases.package(game('Tiles', 2), 'main', rights, false)),
    closed: write('closed', releases.package(game('Closed', 2), 'main', { ...rights, play: false }, false)),
    pictured: write('pictured', releases.package(pictured(projects), 'main', rights, false)),
  };
  return {
    ...fixture,
    imports: [fixture.shared, fixture.again, fixture.alone, fixture.tiles, fixture.closed, fixture.pictured].flatMap(
      ({ file }) => ['--import', file],
    ),
  };
}

/** The looks of the pictured game's zirbel.json, its stage, back, madeBy and credits; its hue and focus are its
 *  cover's. Its madeBy isn't right, and is left out. */
export const PICTURED_LOOKS = {
  stage: 'beta',
  back: ['Hop from cloud to cloud.', 'Gather every balloon.'],
  credits: [{ slot: 'Music', work: 'Morning', artist: 'Bo', license: 'CC-BY-4.0', url: 'https://example.com/morning' }],
};
/** Its cover picture's bytes. */
export const PICTURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4]);

/** A built game with a zirbel.json and a cover picture. */
function pictured(projects: Projects) {
  const file = (data: string | Buffer) => Buffer.from(data).toString('base64');
  const described = { ...PICTURED_LOOKS, cover: { hue: 205, focus: [0.5, 0.62] }, madeBy: '' };
  return importGameFolder(projects, {
    title: 'Pictured',
    files: {
      'index.html': file('<!doctype html><canvas></canvas>'),
      'zirbel.json': file(JSON.stringify(described)),
      'cover.png': file(PICTURE),
    },
  }).id;
}

export async function startEditor(t: TestContext, command: string[], data: string, imports: string[]) {
  return launch(t, command, ['--data', data, '--port', '0', '--player-port', '0', ...imports], (line) =>
    typeof line.editor === 'string' && typeof line.player === 'string'
      ? { editor: line.editor, player: line.player }
      : undefined,
  ).ready;
}
