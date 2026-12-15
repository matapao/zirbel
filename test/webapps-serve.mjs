// Browser tests install Zirbel into a fresh WebApps profile on a free loopback port.
// The shell assigns the app's origin. Only the fixture handles the profile's credentials.
import { execFileSync, spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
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

async function appURL(port, owner) {
  const response = await fetch(`http://127.0.0.1:${port}/shell/apps`, {
    headers: { Authorization: 'Bearer ' + owner },
    redirect: 'error',
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error('WebApps could not list installed apps (' + response.status + ')');
  const list = await response.json().catch(() => null);
  const app = Array.isArray(list?.apps) && list.apps.find((entry) => entry?.id === 'zirbel');
  // The returned address can include an app token. Never print it or forward it to a test.
  const url = URL.parse(app?.url);
  if (
    url?.protocol !== 'http:' ||
    !/^zirbel(?:\.[a-f0-9]{32})?\.localhost$/.test(url.hostname) ||
    url.port !== String(port) ||
    url.username ||
    url.password
  )
    throw new Error('WebApps did not return a local Zirbel origin');
  return url.origin + '/apps/zirbel';
}

/** A shell serving the app at app (a folder with its app.json), until close(). */
export async function serveWebApps({ binary, app }) {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'zirbel-webapps-'));
  let child;
  async function close() {
    if (child?.pid && child.exitCode === null && child.signalCode === null) {
      child.kill();
      await once(child, 'exit');
    }
    fs.rmSync(data, { recursive: true, force: true });
  }
  try {
    execFileSync(binary, ['install', '-data', data, app], { stdio: 'ignore' });
    const port = await free();
    const owner = randomBytes(32).toString('hex');
    child = spawn(binary, ['serve', '-data', data, '-addr', '127.0.0.1:' + port], {
      env: { ...process.env, WEBAPPS_SHELL_APPROVER_TOKEN: owner },
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('WebApps startup timed out')), 15000);
      let said = '';
      const hear = (chunk) => {
        said = (said + chunk).slice(-2048);
        // Older shells print a private link instead of the MCP address.
        if (!said.includes(`127.0.0.1:${port}/mcp`) && !said.includes('/#token=')) return;
        clearTimeout(timeout);
        child.stdout.off('data', hear);
        child.stderr.off('data', hear);
        resolve();
      };
      child.stdout.on('data', hear);
      child.stderr.on('data', hear);
      child.once('error', reject);
      child.once('close', (code) => {
        clearTimeout(timeout);
        reject(new Error('WebApps stopped (' + code + ')'));
      });
    });
    return { url: await appURL(port, owner), close };
  } catch (error) {
    await close();
    throw error;
  }
}
