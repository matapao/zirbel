// What an earlier Zirbel kept that this one reads otherwise. Projects and releases made with scenes, which no host
// opens or plays any longer, go aside at the editor's start (scene-projects/, scene-releases/), and a bundle or a
// release made with them is refused; the notes of the other projects lose the key their scene references were kept in.
// The Go host does the same (host/older_data.go).
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync } from 'node:fs';
import { join } from 'node:path';
import { ZirbelError } from './errors.ts';
import { atomicWrite, newId } from './project-files.ts';

type Fields = Record<string, unknown>;
const fields = (value: unknown): value is Fields => typeof value === 'object' && value !== null && !Array.isArray(value);

/** Whether a project (a file's or a bundle's) was made with scenes: a template's, or a version-1 one with a scene. */
export function madeWithScenes(project: unknown) {
  if (!fields(project)) return false;
  if (Object.hasOwn(project, 'template')) return true;
  const revisions = project.revisions;
  return Array.isArray(revisions) && revisions.some((revision) => fields(revision) && Object.hasOwn(revision, 'scene'));
}

/** Whether a release was made with scenes: its scene, or its manifest's template. */
export function releaseWithScenes(release: unknown) {
  return (
    fields(release) &&
    (Object.hasOwn(release, 'scene') || (fields(release.manifest) && Object.hasOwn(release.manifest, 'template')))
  );
}

/** The project without its notes' references, and whether it had any to drop. */
function withoutReferences(project: Fields) {
  const notes = project.notes;
  if (!Array.isArray(notes) || !notes.some((note) => fields(note) && Object.hasOwn(note, 'references')))
    return { project, changed: false };
  const kept = notes.map((note) => {
    if (!fields(note)) return note;
    const { references: _references, ...rest } = note;
    return rest;
  });
  return { project: { ...project, notes: kept }, changed: true };
}

/** A bundle as this Zirbel reads it: refused when made with scenes, its notes without their references. */
export function currentBundle(raw: unknown) {
  if (!fields(raw)) return raw;
  if (madeWithScenes(raw.project))
    throw new ZirbelError(422, 'This project was made with scenes, which Zirbel no longer opens.');
  return fields(raw.project) ? { ...raw, project: withoutReferences(raw.project).project } : raw;
}

/** A release as this Zirbel reads it: refused when made with scenes. */
export function currentRelease(raw: unknown) {
  if (releaseWithScenes(raw))
    throw new ZirbelError(422, 'This release was made with scenes, which Zirbel no longer plays.');
  return raw;
}

function readObject(path: string): Fields | undefined {
  try {
    const value: unknown = JSON.parse(readFileSync(path, 'utf8'));
    return fields(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

/** Moves a file, and the repository beside it when there is one, into a folder, under a name not taken there. */
function moveInto(directory: string, file: string, id: string, repository?: string) {
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const name = existsSync(join(directory, id + '.json')) ? id + '.' + newId() : id;
  renameSync(file, join(directory, name + '.json'));
  if (repository && existsSync(repository)) renameSync(repository, join(directory, name + '.git'));
}

const jsonFiles = (directory: string) =>
  existsSync(directory) ? readdirSync(directory).filter((file) => file.endsWith('.json')) : [];

/** Sets aside the projects and releases made with scenes, and drops the other projects' note references: how many
 *  projects and releases it set aside. A file that isn't a JSON object is left to the store, which says so. */
export function setAsideOlderData(root: string) {
  let projects = 0;
  for (const file of jsonFiles(join(root, 'projects'))) {
    const path = join(root, 'projects', file);
    const project = readObject(path);
    if (!project) continue;
    const id = file.slice(0, -5);
    if (madeWithScenes(project)) {
      moveInto(join(root, 'scene-projects'), path, id, join(root, 'git', id + '.git'));
      projects++;
      continue;
    }
    const current = withoutReferences(project);
    if (current.changed) atomicWrite(path, JSON.stringify(current.project));
  }
  let releases = 0;
  for (const file of jsonFiles(join(root, 'releases'))) {
    const path = join(root, 'releases', file);
    if (!releaseWithScenes(readObject(path))) continue;
    moveInto(join(root, 'scene-releases'), path, file.slice(0, -5));
    releases++;
  }
  return { projects, releases };
}

/** The lines the editor prints at start for what it set aside. */
export function setAsideLines(root: string, counts: { projects: number; releases: number }) {
  const line = (count: number, kind: string, verb: string, folder: string) =>
    'Zirbel set aside ' +
    count +
    ' ' +
    kind +
    (count === 1 ? '' : 's') +
    ' made with scenes, which it no longer ' +
    verb +
    ', in ' +
    join(root, folder) +
    '.';
  return [
    ...(counts.projects ? [line(counts.projects, 'project', 'opens', 'scene-projects')] : []),
    ...(counts.releases ? [line(counts.releases, 'release', 'plays', 'scene-releases')] : []),
  ];
}
