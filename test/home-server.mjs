// The public home and the app have separate HTTPS origins. Terminate TLS on loopback and
// forward only the installed app's files and room socket to the test shell, as its relay does.
import { execFileSync } from 'node:child_process';
import { createHash, X509Certificate } from 'node:crypto';
import { once } from 'node:events';
import { get } from 'node:http';
import { createServer } from 'node:https';
import { connect } from 'node:net';

export async function homeServer(t, installed) {
  const app = new URL(installed);
  const pair = execFileSync(
    'openssl',
    [
      'req',
      '-x509',
      '-newkey',
      'rsa:2048',
      '-nodes',
      '-days',
      '1',
      '-subj',
      '/CN=localhost',
      '-addext',
      'subjectAltName=IP:127.0.0.1,DNS:localhost',
      '-keyout',
      '-',
      '-out',
      '-',
    ],
    { stdio: ['ignore', 'pipe', 'ignore'] },
  );
  const server = createServer({ key: pair, cert: pair }, (req, res) => {
    if (req.headers.host === home.host && req.url === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(
        '<style>iframe{position:fixed;inset:0;width:100%;height:100%;border:0}</style><iframe allow="gamepad; autoplay"></iframe>',
      );
      return;
    }
    if (
      req.headers.host !== display.host ||
      !(req.url.startsWith(app.pathname + '/') || req.url === '/.webapps/rooms.js')
    ) {
      res.writeHead(404).end();
      return;
    }
    get({ host: '127.0.0.1', port: app.port, path: req.url, headers: { host: app.host } }, (reply) => {
      res.writeHead(reply.statusCode, { ...reply.headers, 'webapps-home': home.origin });
      reply.pipe(res);
    }).on('error', () => res.destroy());
  });
  server.on('upgrade', (req, socket, head) => {
    if (req.headers.host !== display.host || req.headers.origin !== display.origin || req.url !== '/.webapps/rooms')
      return socket.destroy();
    const relay = connect(Number(app.port), '127.0.0.1');
    relay.on('error', () => socket.destroy());
    socket.on('error', () => relay.destroy());
    socket.on('close', () => relay.destroy());
    relay.on('close', () => socket.destroy());
    const headers = { ...req.headers, host: app.host, origin: app.origin };
    relay.write(
      [
        'GET /.webapps/rooms HTTP/1.1',
        ...Object.entries(headers).map(([name, value]) => name + ': ' + value),
        '',
        '',
      ].join('\r\n'),
    );
    relay.write(head);
    socket.pipe(relay).pipe(socket);
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => server.close());
  const { port } = server.address();
  const home = new URL('https://localhost:' + port);
  const display = new URL('https://127.0.0.1:' + port + app.pathname + '/');
  const cert = new X509Certificate(pair.subarray(pair.indexOf('-----BEGIN CERTIFICATE-----')));
  const spki = createHash('sha256')
    .update(cert.publicKey.export({ format: 'der', type: 'spki' }))
    .digest('base64');
  return { home: home.href, display: display.href, spki };
}
