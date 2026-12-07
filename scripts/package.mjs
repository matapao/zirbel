// Zirbel as a package that a host running apps installs by its manifest: skalet.json beside the staged build in dist/
// (the repository's dist/, the packages its server loads at runtime and the spaces kernel's binary, as a box's image
// stages them), under package/ in a .tgz, as npm pack lays one out. Regular files and folders only, checked against the
// host's limits before anything is written. Build first (pnpm build).
//   node scripts/package.mjs [--out DIR] [--target os/arch]
// DIR is dist-package/ by default and the target this machine; the file is zirbel-<version>-<os>-<arch>.tgz.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { stageEditor } from '../pi/image/stage-editor.mjs';
import { check, checkTarball } from './package-check.mjs';

const REPO = path.resolve(import.meta.dirname, '..');
const MIB = 2 ** 20;

const { values } = parseArgs({
  options: { out: { type: 'string', default: path.join(REPO, 'dist-package') }, target: { type: 'string' } },
});
const [platform, cpu] = (values.target ?? `${process.platform}/${process.arch}`).split('/');
if (!platform || !cpu) throw new Error('--target is os/arch, as darwin/arm64 or linux/x64.');
if (!fs.existsSync(path.join(REPO, 'dist', 'server.mjs'))) throw new Error('Build Zirbel first: pnpm build.');
const { version } = JSON.parse(fs.readFileSync(path.join(REPO, 'skalet.json'), 'utf8'));

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'zirbel-package-'));
try {
  const root = path.join(work, 'package');
  fs.mkdirSync(root);
  stageEditor(path.join(root, 'dist'), REPO, { os: platform, cpu });
  fs.copyFileSync(path.join(REPO, 'skalet.json'), path.join(root, 'skalet.json'));
  const { entries, total } = check(root);
  const out = path.resolve(values.out);
  fs.mkdirSync(out, { recursive: true });
  const file = path.join(out, `zirbel-${version}-${platform}-${cpu}.tgz`);
  // No extended attributes, and on macOS none of its own metadata files beside each file.
  const flags = ['--no-xattrs', ...(process.platform === 'darwin' ? ['--no-mac-metadata'] : [])];
  execFileSync('tar', [...flags, '-czf', file, '-C', work, 'package'], {
    env: { ...process.env, COPYFILE_DISABLE: '1' },
    stdio: 'inherit',
  });
  const size = checkTarball(file);
  console.log(
    `Package: ${file} (${entries} entries, ${Math.round(total / MIB)} MB unpacked, ${Math.round(size / MIB)} MB).`,
  );
} finally {
  fs.rmSync(work, { recursive: true, force: true });
}
