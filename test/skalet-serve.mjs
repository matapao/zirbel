// The static app as a Skalet listener serves it, for the browser tests and for trying it by hand: the package's web/
// folder at /, and /.skalet/* passed on to Skalet's own kernel (`skalet spaces --manifest … --url play=…`) with the
// headers a Skalet front adds, as PadLink's dev server does; or, without Skalet's binary, test/skalet-stub/controls.js as
// /.skalet/controls.js, and nothing else of the host's. On a free port of this machine's loopback, or at --host and
// --port: the machine's LAN address, for phones to pair with the screen.
//   node test/skalet-serve.mjs [--skalet BINARY] [--host 192.168.1.20] [--port 5400]     (after pnpm package:skalet)
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { parseArgs } from 'node:util';

const REPO = path.resolve(import.meta.dirname, '..');
const PREFIX = '/.skalet/';
const TYPES = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
  json: 'application/json; charset=utf-8',
  svg: 'image/svg+xml',
  png: 'image/png',
  webp: 'image/webp',
  jpg: 'image/jpeg',
  woff2: 'font/woff2',
  woff: 'font/woff',
  txt: 'text/plain; charset=utf-8',
};

/** Starts the kernel for the manifest, with the listener's address: its start line, { spaces, token, … }. */
async function startKernel(binary, manifest, url) {
  const child = spawn(binary, ['spaces', '--manifest', manifest, '--url', 'play=' + url], {
    stdio: ['pipe', 'pipe', 'inherit'],
    env: { ...process.env, SKALET_EXIT_WITH_STDIN: '1' },
  });
  const first = await createInterface({ input: child.stdout })[Symbol.asyncIterator]().next();
  if (first.done) throw new Error('skalet spaces ended before it started.');
  const line = JSON.parse(first.value);
  return { child, token: line.token, base: new URL(line.spaces) };
}

/** A request's headers for the kernel: its token, the listener it came by, and where it came from. */
function forwarded(request, kernel) {
  const headers = { ...request.headers };
  for (const name of Object.keys(headers))
    if (name.startsWith('x-skalet-') || name.startsWith('x-forwarded-')) delete headers[name];
  headers['x-skalet-proxy'] = kernel.token;
  headers['x-skalet-listener'] = 'play';
  headers['x-forwarded-host'] = request.headers.host ?? '';
  headers['x-forwarded-for'] = (request.socket.remoteAddress ?? '').replace(/^::ffff:/, '');
  headers.host = kernel.base.host;
  return headers;
}

/** A file of the folder at the request's path; none outside it. */
function fileAt(root, pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return undefined;
  }
  const file = path.join(root, decoded.endsWith('/') ? decoded + 'index.html' : decoded);
  if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return undefined;
  return file;
}

/** Serves the package's pages; skalet is Skalet's binary, or none for the stub controls. */
export async function serveSkalet({
  root = path.join(REPO, 'dist-skalet/package'),
  skalet,
  host = '127.0.0.1',
  port = 0,
} = {}) {
  const web = path.join(root, 'web');
  let kernel;
  const server = http.createServer((request, response) => {
    const { pathname } = new URL(request.url ?? '/', 'http://localhost');
    if (pathname.startsWith(PREFIX) && kernel) {
      const upstream = http.request(
        {
          host: kernel.base.hostname,
          port: kernel.base.port,
          method: request.method,
          path: request.url,
          headers: forwarded(request, kernel),
        },
        (answer) => {
          response.writeHead(answer.statusCode ?? 502, answer.headers);
          answer.pipe(response);
        },
      );
      upstream.on('error', () => {
        if (!response.headersSent) response.writeHead(502);
        response.end();
      });
      request.pipe(upstream);
      return;
    }
    let file = pathname.startsWith(PREFIX) ? undefined : fileAt(web, pathname);
    if (pathname === PREFIX + 'controls.js' && !skalet) file = path.join(REPO, 'test/skalet-stub/controls.js');
    if (!file) {
      response.writeHead(404, { 'content-type': 'text/plain' });
      response.end('Not found');
      return;
    }
    response.writeHead(200, {
      'content-type': TYPES[path.extname(file).slice(1)] ?? 'application/octet-stream',
      'cache-control': 'no-store',
    });
    fs.createReadStream(file).pipe(response);
  });
  // The Spaces socket: the upgrade goes on as it came, with the kernel's headers.
  server.on('upgrade', (request, socket, head) => {
    if (!request.url?.startsWith(PREFIX) || !kernel) return socket.destroy();
    const upstream = net.connect(Number(kernel.base.port), kernel.base.hostname, () => {
      const lines = [`${request.method} ${request.url} HTTP/1.1`];
      for (const [name, value] of Object.entries(forwarded(request, kernel)))
        for (const one of Array.isArray(value) ? value : [value]) if (one !== undefined) lines.push(`${name}: ${one}`);
      upstream.write(lines.join('\r\n') + '\r\n\r\n');
      if (head?.length) upstream.write(head);
      upstream.pipe(socket);
      socket.pipe(upstream);
    });
    const end = () => {
      upstream.destroy();
      socket.destroy();
    };
    upstream.on('error', end);
    socket.on('error', end);
  });
  server.listen(port, host);
  await once(server, 'listening');
  const address = server.address();
  const url = `http://${host}:` + (typeof address === 'object' && address ? address.port : 0);
  if (skalet) kernel = await startKernel(skalet, path.join(root, 'skalet.json'), url);
  return {
    url,
    async close() {
      server.closeAllConnections();
      server.close();
      if (kernel && kernel.child.exitCode === null) {
        kernel.child.stdin.end();
        kernel.child.kill();
        await once(kernel.child, 'exit');
      }
    },
  };
}

if (import.meta.main) {
  const { values } = parseArgs({
    options: {
      skalet: { type: 'string', default: process.env.SKALET },
      host: { type: 'string', default: '127.0.0.1' },
      port: { type: 'string', default: '0' },
    },
  });
  const served = await serveSkalet({ skalet: values.skalet, host: values.host, port: Number(values.port) });
  console.log('Zirbel at ' + served.url + (values.skalet ? ' with ' + values.skalet : ' with the stub controls'));
  process.once('SIGINT', () => void served.close().then(() => process.exit(0)));
}
