// A fake of the front a host that runs apps puts before each of an app's listeners, as the host's own does: it answers
// /.skalet/* itself (here its two modules, naming the front), and passes everything else, requests and WebSockets, to
// the listener's backend with the backend's own Host, an Origin of the front's own made the backend's, the host the
// browser named (x-forwarded-host), where it came from (x-forwarded-for), the run's proxy token and the listener it is,
// and none of those a client sent. A test names where a request comes from with x-test-from, which goes no further.
import { createServer, request as outbound, type IncomingMessage } from 'node:http';
import { connect } from 'node:net';
import type { TestContext } from 'node:test';

type Front = { backend: number; token: string; audience: 'owner' | 'lan'; listener: string };

function headersFor(request: IncomingMessage, front: Front): Record<string, string> {
  const own = 'http://' + (request.headers.host ?? '');
  const service = 'http://127.0.0.1:' + front.backend;
  const headers: Record<string, string> = {};
  for (const [name, value] of Object.entries(request.headers)) {
    if (value === undefined || name === 'host' || name === 'forwarded' || name === 'x-test-from') continue;
    if (name.startsWith('x-skalet-') || name.startsWith('x-forwarded-')) continue;
    headers[name] = Array.isArray(value) ? value.join(', ') : value;
  }
  if (headers.origin === own) headers.origin = service;
  const from = request.headers['x-test-from'];
  return {
    ...headers,
    host: '127.0.0.1:' + front.backend,
    'x-forwarded-host': request.headers.host ?? '',
    'x-forwarded-for': typeof from === 'string' ? from : (request.socket.remoteAddress ?? '').replace(/^::ffff:/, ''),
    'x-forwarded-proto': 'http',
    'x-skalet-proxy': front.token,
    'x-skalet-audience': front.audience,
    'x-skalet-listener': front.listener,
  };
}

/** A front for the backend on 127.0.0.1, open until the test ends: its port, and its address on loopback. */
export async function fakeFront(t: TestContext, front: Front) {
  const server = createServer((request, response) => {
    const path = new URL(request.url ?? '/', 'http://front').pathname;
    if (path === '/.skalet' || path.startsWith('/.skalet/')) {
      const module = path === '/.skalet/net.js' || path === '/.skalet/spaces.js';
      response.writeHead(module ? 200 : 404, {
        'content-type': 'text/javascript; charset=utf-8',
        'access-control-allow-origin': '*',
      });
      response.end(module ? 'export const front = ' + JSON.stringify(front.audience + path) + ';\n' : '');
      return;
    }
    const out = outbound(
      {
        host: '127.0.0.1',
        port: front.backend,
        method: request.method,
        path: request.url,
        headers: headersFor(request, front),
      },
      (answer) => {
        response.writeHead(answer.statusCode ?? 502, answer.headers);
        answer.pipe(response);
      },
    );
    out.on('error', () => {
      response.writeHead(502);
      response.end();
    });
    request.pipe(out);
  });
  server.on('upgrade', (request: IncomingMessage, socket, head: Buffer) => {
    const upstream = connect(front.backend, '127.0.0.1', () => {
      let text = request.method + ' ' + request.url + ' HTTP/1.1\r\n';
      for (const [name, value] of Object.entries(headersFor(request, front))) text += name + ': ' + value + '\r\n';
      upstream.write(text + '\r\n');
      if (head.length) upstream.write(head);
      upstream.pipe(socket);
      socket.pipe(upstream);
    });
    upstream.on('error', () => socket.destroy());
    socket.on('error', () => upstream.destroy());
  });
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  const address = server.address();
  const port = address && typeof address === 'object' ? address.port : 0;
  return { port, url: 'http://127.0.0.1:' + port };
}

/** What a host that runs apps always gives an app besides its folders, listeners and token: that it started it, the
 *  app's id and version and its own, and the app's installed folder. */
export const hostIdentity = (dir: string) => ({
  SKALET_APP_ID: 'zirbel',
  SKALET_APP_VERSION: '0.1.0',
  SKALET_VERSION: '0.1.1',
  SKALET_APP_DIR: dir,
});

/** Ports free on loopback now, for the backends a host gives its apps (as the host itself picks them). */
export async function freePorts(count: number) {
  const ports: number[] = [];
  const servers = [];
  for (let i = 0; i < count; i++) {
    const server = createServer();
    await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
    const address = server.address();
    ports.push(address && typeof address === 'object' ? address.port : 0);
    servers.push(server);
  }
  await Promise.all(servers.map((server) => new Promise((resolve) => server.close(resolve))));
  return ports;
}
