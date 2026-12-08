// The LAN player listener behind a proxy that ends TLS at a public https origin (packages/server/public-url.ts): the
// front it takes, and a request as it was sent to the public origin. Both hosts' listeners: public-url.contract.test.ts.
import assert from 'node:assert/strict';
import type { IncomingMessage } from 'node:http';
import { test } from 'node:test';
import { clientAddress } from '../packages/server/app-host.ts';
import { asPublic, readPublicFront } from '../packages/server/public-url.ts';

test('a public front is an https origin alone, with a header’s name', () => {
  assert.equal(readPublicFront(undefined), undefined);
  assert.equal(readPublicFront(''), undefined);
  const front = readPublicFront('HTTPS://Games.Example:443/', 'Fly-Client-IP');
  assert.deepEqual([front?.url.origin, front?.address], ['https://games.example', 'fly-client-ip']);
  assert.equal(readPublicFront('https://games.example:8443')?.url.host, 'games.example:8443');
  for (const input of [
    'http://games.example',
    'https://games.example/play',
    'https://a@games.example',
    'https://games.example/?x',
    'games.example',
  ])
    assert.throws(() => readPublicFront(input), /public URL must be an https origin/);
  assert.throws(() => readPublicFront('https://games.example', 'Fly Client IP'), /must be a header’s name/);
  assert.throws(() => readPublicFront(undefined, 'Fly-Client-IP'), /give a public URL/);
});

const sent = (headers: Record<string, string>, url = '/lobby/state') =>
  ({ url, headers: { ...headers }, socket: { remoteAddress: '172.16.0.2' } }) as unknown as IncomingMessage;

test('a request naming the public host is taken as sent to the public origin', () => {
  const front = readPublicFront('https://games.example', 'Fly-Client-IP');
  const request = sent({ host: 'Games.Example', origin: 'https://games.example', 'fly-client-ip': ' 203.0.113.9' });
  assert.equal(asPublic(request, front)?.href, 'https://games.example/lobby/state');
  // Its Origin is the listener's own for the checks, and its address the one the proxy's header names.
  assert.deepEqual([request.headers.origin, clientAddress(request)], ['http://games.example', '203.0.113.9']);
  const other = sent({ host: 'games.example', origin: 'https://evil.example', 'fly-client-ip': 'somewhere' });
  asPublic(other, front);
  assert.deepEqual([other.headers.origin, clientAddress(other)], ['https://evil.example', '172.16.0.2']);
  const unnamed = sent({ host: 'games.example', 'fly-client-ip': '203.0.113.9' });
  asPublic(unnamed, readPublicFront('https://games.example'));
  assert.equal(clientAddress(unnamed), '172.16.0.2');
  // Any other host, or no public URL, is the listener's own to check.
  assert.equal(asPublic(sent({ host: 'games.example:4174' }), front), undefined);
  assert.equal(asPublic(sent({ host: 'games.example' }), undefined), undefined);
  assert.throws(() => asPublic(sent({ host: 'games.example' }, '//evil.example/'), front), /Invalid request URL/);
});
