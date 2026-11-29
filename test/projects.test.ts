import assert from 'node:assert/strict';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { boundedJson, MAX_REGISTERED_OBJECTS, objectRegistry } from '../packages/sdk/game.ts';
import { setAsideLines } from '../packages/core/older-data.ts';
import { head, Projects } from '../packages/core/projects.ts';
import { Rooms } from '../packages/core/rooms.ts';
import { Mcp } from '../packages/server/mcp.ts';
import { rights, install, joinRoom } from './helpers.ts';

test('staged edits stay out of exports, stale siblings cannot apply, restore survives restart', (t) => {
  const { projects, root } = install(t);
  const project = projects.createGame('Campfire', { html: '<p>campfire</p>', maxPlayers: 1 });
  const original = head(project, 'main');
  const next = projects.submit(project.id, {
    branch: 'main',
    baseRevision: original.id,
    label: 'Move campfire',
    operations: [{ op: 'writeGame', game: { html: '<p>moved</p>' } }],
  });
  const sibling = projects.submit(project.id, {
    branch: 'main',
    baseRevision: original.id,
    label: 'Enlarge campfire',
    operations: [{ op: 'writeGame', game: { html: '<p>larger</p>' } }],
  });
  assert.equal(next.preview.game?.html, '<p>moved</p>');
  assert.equal(projects.export(project.id).project.revisions.length, 1);
  const accepted = projects.commit(project.id, next.proposal.id);
  assert.throws(() => projects.commit(project.id, sibling.proposal.id), /branch has changed/);
  const restored = projects.restore(project.id, 'main', accepted.revision.id, original.id);
  const afterRestart = head(new Projects(root).read(project.id), 'main');
  assert.notEqual(afterRestart.id, original.id);
  assert.equal(afterRestart.restoredFrom, original.id);
  assert.deepEqual(afterRestart.game, original.game);
  assert.deepEqual(head(restored, 'main'), afterRestart);
});

test('an asset without delivery rights can stay local and blocks a share or export', (t) => {
  const { projects, releases } = install(t);
  const project = projects.createGame('Textured', { html: '<canvas></canvas>', maxPlayers: 1 });
  const current = head(project, 'main');
  const file = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j3ioAAAAASUVORK5CYII=',
    'base64',
  );
  const asset = {
    id: 'draft',
    name: 'Draft texture',
    author: 'Example artist',
    source: 'https://example.org/texture',
    license: 'local-only',
    credit: 'Example artist',
    media: 'image/png',
    hash: projects.storeAsset(file),
  };
  const { proposal } = projects.submit(project.id, {
    branch: 'main',
    baseRevision: current.id,
    label: 'Use a local asset',
    operations: [{ op: 'addAsset', asset }],
  });
  projects.commit(project.id, proposal.id);
  assert.doesNotThrow(() => releases.package(project.id, 'main', rights, false, true));
  assert.throws(() => releases.package(project.id, 'main', rights, true), /delivery rights.*Draft texture/);
  assert.throws(() => projects.export(project.id), /delivery rights/);
  const remove = projects.submit(project.id, {
    branch: 'main',
    baseRevision: head(projects.read(project.id), 'main').id,
    label: 'Remove the draft',
    operations: [{ op: 'removeAsset', id: 'draft' }],
  });
  projects.commit(project.id, remove.proposal.id);
  assert.doesNotThrow(() => releases.package(project.id, 'main', rights, true));
});

test('what an earlier Zirbel made with scenes goes aside at start, and is refused as a bundle or a release', (t) => {
  const { root, projects, releases } = install(t);
  const game = projects.createGame('Kept', { html: '<p>kept</p>', maxPlayers: 2 });
  const note = projects.addNote(game.id, { text: 'Hello', branch: 'main', attachments: [] });
  const release = releases.package(game.id, 'main', rights, true);
  // The game's file as an earlier Zirbel kept it, its note with the references a scene's marks were kept in; and a
  // project made from a template, which had a scene, taking the name of one set aside before.
  const file = join(root, 'projects', game.id + '.json');
  const stored = JSON.parse(readFileSync(file, 'utf8'));
  writeFileSync(file, JSON.stringify({ ...stored, notes: [{ ...note, references: [] }] }));
  const scene = { version: 2, id: 'valley', title: 'Valley', template: 'mosslight', notes: [], attachments: [] };
  writeFileSync(join(root, 'projects', 'valley.json'), JSON.stringify(scene));
  mkdirSync(join(root, 'scene-projects'), { recursive: true });
  writeFileSync(join(root, 'scene-projects', 'valley.json'), '{}');
  const old = { ...release, manifest: { ...release.manifest, releaseId: 'tiles', template: 'tessellate' } };
  writeFileSync(join(root, 'releases', 'tiles.json'), JSON.stringify(old));
  // A file that isn't a project's JSON stays for the store to say so.
  writeFileSync(join(root, 'projects', 'broken.json'), '{');

  const counts = projects.setAsideOlderData();
  assert.deepEqual(counts, { projects: 1, releases: 1 });
  assert.deepEqual(setAsideLines('/data', counts), [
    'Zirbel set aside 1 project made with scenes, which it no longer opens, in ' +
      join('/data', 'scene-projects') +
      '.',
    'Zirbel set aside 1 release made with scenes, which it no longer plays, in ' +
      join('/data', 'scene-releases') +
      '.',
  ]);
  assert.deepEqual(setAsideLines('/data', { projects: 2, releases: 0 }), [
    'Zirbel set aside 2 projects made with scenes, which it no longer opens, in ' +
      join('/data', 'scene-projects') +
      '.',
  ]);
  assert.deepEqual(setAsideLines('/data', { projects: 0, releases: 0 }), []);
  const aside = readdirSync(join(root, 'scene-projects')).filter((name) => name !== 'valley.json');
  assert.equal(aside.length, 1);
  assert.match(aside[0]!, /^valley\.[0-9a-f-]{36}\.json$/);
  assert.deepEqual(readdirSync(join(root, 'scene-releases')), ['tiles.json']);
  assert.deepEqual(projects.read(game.id).notes, [note]);
  assert.deepEqual(projects.setAsideOlderData(), { projects: 0, releases: 0 });
  assert.deepEqual(
    releases.list().map(({ releaseId }) => releaseId),
    [release.manifest.releaseId],
  );
  assert.throws(() => releases.import(old), /made with scenes, which Zirbel no longer plays/);
  assert.throws(() => releases.import({ ...release, scene: {} }), /made with scenes/);
  assert.throws(
    () => projects.import({ project: { ...scene, revisions: [] }, assets: {} }),
    /made with scenes, which Zirbel no longer opens/,
  );
});

test('an empty project has no engine, objects, or source until the author writes it', (t) => {
  const { projects, releases } = install(t);
  const p = projects.createGame('Untitled');
  const empty = head(p, 'main');
  const saved = JSON.parse(JSON.stringify(projects.export(p.id).project));
  assert.equal(Object.hasOwn(saved, 'template'), false);
  assert.equal(Object.hasOwn(saved.revisions[0], 'scene'), false);
  assert.equal(Object.hasOwn(saved.revisions[0], 'game'), false);
  assert.throws(() => releases.package(p.id, 'main', rights, false, true), /no game source/);

  const game = { html: '<button onclick="this.textContent=17">Count</button>', maxPlayers: 3 };
  const staged = projects.submit(p.id, {
    branch: 'main',
    baseRevision: empty.id,
    label: 'Write counter',
    operations: [{ op: 'writeGame', game }],
  });
  const candidate = releases.package(p.id, 'main', rights, false, true, staged.proposal.id);
  assert.deepEqual(candidate.game, game);
  assert.deepEqual(releases.import(candidate).game, game);
  assert.equal(head(projects.read(p.id), 'main').game, undefined);
  projects.commit(p.id, staged.proposal.id);
  const released = releases.package(p.id, 'main', rights, true);
  assert.equal(released.manifest.simulation, 'shared-state-v1');
  const imported = projects.import(projects.export(p.id));
  const remixed = releases.remix(released.manifest.releaseId);
  for (const copy of [imported, remixed]) {
    assert.deepEqual(head(copy, 'main').game, game);
    assert.equal(Object.hasOwn(copy, 'template'), false);
  }
  const changed = structuredClone(released);
  changed.game.html += '<p>changed</p>';
  assert.throws(() => releases.import(changed), /hash/);
});

test('removing a project closes its rooms and disables its grants while keeping releases', (t) => {
  const { projects, releases, root } = install(t);
  const project = projects.createGame('Archive me', { html: '<canvas></canvas>', maxPlayers: 2 });
  const mcp = new Mcp(projects, new Map());
  const grant = mcp.create({ projectId: project.id, hours: 1, write: false });
  const rooms = new Rooms();
  t.after(() => rooms.dispose());
  const release = releases.package(project.id, 'main', rights, true);
  const room = rooms.create(release, false);
  const seat = joinRoom(room, room.reserve(room.invite, 'Alex', 'player'));

  projects.remove(project.id);
  rooms.closeProject(project.id);

  assert.deepEqual(projects.summaries(), []);
  assert.throws(() => projects.read(project.id), /does not exist/);
  assert.throws(() => mcp.verify('Bearer ' + grant.token), /current project grant/);
  assert.equal(seat.messages.at(-1)?.type, 'closed');
  assert.equal(releases.read(release.manifest.releaseId).game.html, '<canvas></canvas>');
  assert.equal(JSON.parse(readFileSync(join(root, 'removed-projects', project.id + '.json'), 'utf8')).id, project.id);
});

test('bridge JSON validation bounds sparse arrays before serialization', () => {
  assert.equal(boundedJson({ inventory: Array(100_000_000) }), false);
  assert.equal(boundedJson({ inventory: [null, 'torch'] }), true);
  // Nested holes used to pass the length check and cost one stringify each.
  assert.equal(boundedJson(Array.from({ length: 120 }, () => Array(120))), false);
  assert.equal(boundedJson([1, , 3]), false); // oxlint-disable-line no-sparse-arrays -- a hole is what this refuses
  assert.equal(objectRegistry.safeParse(Array(MAX_REGISTERED_OBJECTS + 1)).success, false);
  const item = { id: 'lantern', properties: { lit: true } };
  assert.equal(objectRegistry.safeParse([item]).success, true);
  assert.equal(objectRegistry.safeParse([item, item]).success, false);
});

test('project and release packaging refuse files above the shared import limit', (t) => {
  const { projects, releases } = install(t);
  const bytes = Buffer.alloc(4_500_000);
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]).copy(bytes);
  const assets = Array.from({ length: 8 }, (_, index) => {
    bytes[8] = index;
    return {
      id: 'asset-' + index,
      hash: projects.storeAsset(bytes),
      media: 'image/png' as const,
      name: 'Test image ' + index,
      license: 'CC0-1.0' as const,
      author: 'Test',
      credit: '',
      source: 'https://example.org/image',
    };
  });
  const project = projects.createRevision('Large game', {
    game: { html: '<canvas></canvas>', maxPlayers: 1 },
    label: 'Initial source',
    assets,
  });
  assert.throws(() => projects.export(project.id), /exceeds the 48 MB file limit/);
  assert.throws(() => releases.package(project.id, 'main', rights, true), /exceeds the 48 MB file limit/);
  assert.deepEqual(releases.list(), []);
});
