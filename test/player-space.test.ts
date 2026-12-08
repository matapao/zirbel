// The space a player page's address names (packages/web/player-space.ts): Skalet's links to an app's own page, with
// join. before each key, and the skalet. ones it wrote before, one form a link; plain keys are the page's own.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spaceLink } from '../packages/web/player-space.ts';

const SPACE = '0123456789ab';
const INVITE = 'AAAAAAAAAAAAAAAAAAAAAA';
const TICKET = 'BBBBBBBBBBBBBBBBBBBBBB';

test('a page reads a space from join. keys, as Skalet links to an app’s own page now', () => {
  assert.deepEqual(spaceLink('#join.space=' + SPACE + '&join.invite=' + INVITE), { space: SPACE, invite: INVITE });
  assert.deepEqual(spaceLink('#join.space=' + SPACE + '&join.ticket=' + TICKET + '&join.seat=2'), {
    space: SPACE,
    ticket: TICKET,
  });
  // One form a link: with any join. key, the skalet. ones are not read.
  assert.deepEqual(spaceLink('#join.space=' + SPACE + '&skalet.ticket=' + TICKET), { space: SPACE });
  assert.equal(spaceLink('#join.ticket=' + TICKET + '&skalet.space=' + SPACE), undefined);
});

test('a page reads a space from skalet. keys, as Skalet wrote them before', () => {
  assert.deepEqual(spaceLink('#skalet.space=' + SPACE + '&skalet.invite=' + INVITE), { space: SPACE, invite: INVITE });
  assert.deepEqual(spaceLink('skalet.space=' + SPACE + '&skalet.ticket=' + TICKET), { space: SPACE, ticket: TICKET });
  assert.deepEqual(spaceLink('#skalet.space=' + SPACE + '&skalet.ticket=short'), { space: SPACE });
  assert.equal(spaceLink('#skalet.space=kitchen&skalet.invite=' + INVITE), undefined);
});

test('a page whose own address says space= is not taken for a space', () => {
  for (const hash of [
    '#space=kitchen',
    '#space=' + SPACE + '&invite=' + INVITE,
    '#space=' + SPACE + '&ticket=' + TICKET,
  ])
    assert.equal(spaceLink(hash), undefined, hash);
  assert.equal(spaceLink('#seat=' + TICKET), undefined);
  assert.equal(spaceLink(''), undefined);
});
