import assert from 'node:assert/strict';
import { test } from 'node:test';
import { controllerMessage } from '../packages/static/controller-host.ts';

const root = 'https://play.example/apps/demo/';
const home = 'https://home.example';
const pad = root + 'pad/#space=112233445566&invite=abc&key=' + 'a'.repeat(43);

test('the host receives only the display’s sealed pad and its withdrawal', () => {
  for (const url of [pad, '']) {
    assert.deepEqual(controllerMessage(home, root, url), {
      target: home,
      message: { type: 'webapps.controller', url },
    });
  }
  for (const target of [
    null,
    '*',
    'null',
    'http://home.example',
    home + '/',
    home + '?',
    'https://u@home.example',
    'https://play.example',
  ]) {
    assert.equal(controllerMessage(target, root, pad), undefined);
  }
  for (const link of [
    undefined,
    pad.replace(root, home + '/'),
    pad.replace('pad/', '?game=test'),
    pad.replace('pad/', 'pad/?query'),
    pad.replace('112233445566', '0'),
    pad.split('&key')[0],
    pad.slice(0, -1),
    pad + '&seat=2',
    pad.replace('abc', ''),
  ])
    assert.equal(controllerMessage(home, root, link), undefined);
});
