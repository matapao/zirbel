// What a host running apps takes of a package (scripts/package-webapps.mjs): regular files and
// folders only, within its limits on entries, one file, all files unpacked, a path and its depth.
import fs from 'node:fs';
import path from 'node:path';

const MIB = 2 ** 20;
const LIMITS = { entries: 20_000, file: 100 * MIB, total: 512 * MIB, path: 240, depth: 32 };

/** Every entry under root, checked as the host checks a package: its entries and bytes unpacked. */
export function check(root) {
  let entries = 0;
  let total = 0;
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const name = path.relative(root, full).split(path.sep).join('/');
      entries += 1;
      if (name.length > LIMITS.path) throw new Error(`${name}: a path over ${LIMITS.path} characters.`);
      if (name.split('/').length > LIMITS.depth) throw new Error(`${name}: more than ${LIMITS.depth} folders deep.`);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        const size = fs.statSync(full).size;
        if (size > LIMITS.file) throw new Error(`${name}: over ${LIMITS.file} bytes.`);
        total += size;
      } else throw new Error(`${name}: a link or a special file, which a package can't hold.`);
    }
  };
  walk(root);
  if (entries > LIMITS.entries) throw new Error(`The package holds ${entries} entries, over ${LIMITS.entries}.`);
  if (total > LIMITS.total) throw new Error(`The package is ${total} bytes unpacked, over ${LIMITS.total}.`);
  return { entries, total };
}
