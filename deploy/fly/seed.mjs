// Seeds a data folder with the built games given, each offered in the lobby, through the editor's own API: the Go host
// runs as the editor on loopback in this build alone, imports each folder as a game (POST /api/projects/import-game,
// leaving out its hidden files as the Library does), publishes it as a release that may only be played, offers that
// in the lobby (POST /api/lobby/offer), and stops. The image then serves that folder with --host-only, which has no
// editor at all. A release plays only on the runtime that made it, so the host given is the image's own.
// Usage: node deploy/fly/seed.mjs <zirbel-host> <data folder> <game folder>...
import { spawn } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createInterface } from 'node:readline';

const [host, data, ...games] = process.argv.slice(2);
if (!host || !data || !games.length) throw new Error('Usage: node deploy/fly/seed.mjs <zirbel-host> <data> <game>...');

/** A built folder as the import takes it: every file that isn't hidden by its path, in base64; its title from its own
 *  zirbel.json when it has one. */
function folder(root) {
  const files = {};
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    const path = relative(root, join(entry.parentPath, entry.name)).split(sep).join('/');
    if (!entry.isFile() || path.split('/').some((part) => part.startsWith('.'))) continue;
    files[path] = readFileSync(join(root, path)).toString('base64');
  }
  let title;
  try {
    title = JSON.parse(readFileSync(join(root, 'zirbel.json'), 'utf8')).title;
  } catch {
    title = undefined;
  }
  return typeof title === 'string' ? { title, files } : { files };
}

const editor = spawn(host, ['--data', data, '--port', '0', '--player-port', '0'], {
  stdio: ['ignore', 'pipe', 'inherit'],
});
const started = await new Promise((resolve, reject) => {
  editor.once('exit', (code) => reject(new Error('The editor ended before it listened (' + code + ').')));
  createInterface({ input: editor.stdout }).on('line', (line) => {
    const said = JSON.parse(line);
    if (typeof said.editor === 'string') resolve(said.editor);
  });
});

// fetch says it is a browser's (Sec-Fetch-Mode), so it names the editor's own origin, as the editor's page does.
async function post(path, value) {
  const response = await fetch(started + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: started },
    body: JSON.stringify(value),
  });
  const answer = await response.json();
  if (!response.ok) throw new Error(path + ': ' + response.status + ' ' + JSON.stringify(answer));
  return answer;
}

try {
  for (const game of games) {
    const project = await post('/api/projects/import-game', folder(game));
    const release = await post('/api/projects/' + project.id + '/release', {
      branch: 'main',
      permissions: { play: true, download: false, remix: false },
    });
    const lobby = await post('/api/lobby/offer', { release: release.releaseId, offered: true });
    console.log(JSON.stringify({ game, title: release.title, release: release.releaseId, offered: lobby.offered }));
  }
} finally {
  editor.kill('SIGTERM');
  await new Promise((resolve) => (editor.exitCode === null ? editor.once('exit', resolve) : resolve()));
}
