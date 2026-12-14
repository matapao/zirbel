// The player as WebApps serves it, for the browser tests: a shell of its own (WEBAPPS=, its binary), on a data folder
// of its own and a free port, with the app installed from dist-webapps-test/zirbel (pnpm test:webapps builds it). Its
// address is the app's: http://zirbel.localhost:<port>/apps/zirbel, which the browser reaches on this computer.
import { execFileSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';

const free = () =>
  new Promise((resolve, reject) => {
    const server = net.createServer().listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
    server.on('error', reject);
  });

/** A shell serving the app at app (a folder with its app.json), until close(). */
export async function serveWebApps({ binary, app }) {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'zirbel-webapps-'));
  execFileSync(binary, ['install', '-data', data, app], { stdio: 'ignore' });
  const port = await free();
  const child = spawn(binary, ['serve', '-data', data, '-addr', '127.0.0.1:' + port], {
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    let said = '';
    const hear = (chunk) => {
      said += chunk;
      // Serving: newer shells say where their MCP server is and print no token; older ones print the home's link.
      if (said.includes(`127.0.0.1:${port}/mcp`) || said.includes('/#token=')) resolve();
    };
    child.stdout.on('data', hear);
    child.stderr.on('data', hear);
    child.on('exit', (code) => reject(new Error('webapps-shell stopped (' + code + '): ' + said)));
  });
  return {
    url: `http://zirbel.localhost:${port}/apps/zirbel`,
    async close() {
      child.kill();
      await new Promise((resolve) => (child.exitCode === null ? child.on('exit', resolve) : resolve()));
      fs.rmSync(data, { recursive: true, force: true });
    },
  };
}
