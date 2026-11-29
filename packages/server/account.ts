// The per-user account folder: harness sign-ins and the threads' working folders, never in the project data folder.
import { lstatSync, mkdirSync } from 'node:fs';
import { isAbsolute } from 'node:path';
import { appHost } from './app-host.ts';

/** A folder only this user may use, made if it is missing; one that isn't private and theirs is refused. */
export function privateDirectory(directory: string) {
  mkdirSync(directory, { recursive: true, mode: 0o700 });
  const stat = lstatSync(directory);
  if (!stat.isDirectory() || (process.getuid && (stat.uid !== process.getuid() || stat.mode & 0o077)))
    throw new Error('Zirbel account storage must be a private directory owned by this user.');
}

/** The host's private folder for Zirbel, when it runs as a host's app; else ZIRBEL_ACCOUNT_DIR, else Zirbel's own in
 *  the folder this system keeps a user's app settings in (app-host.ts). */
export function accountDirectory() {
  const directory = appHost().account;
  if (!isAbsolute(directory)) throw new Error('Zirbel account storage requires an absolute path.');
  return directory;
}
