// Split screen on the static player (packages/static/): the grid a screen splits into for a count of panes and a game's
// orientation (pane-grid.ts), zirbel.json's screen (sdk/screen.ts) as the catalog reads it, the frame's document of a
// pane that isn't heard (frame-document.ts), and the pairing for one seat, a pane's (controls.ts).
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { forPhone, screenOf, splitOf } from '../packages/sdk/screen.ts';
import { splitAsked, splitSearch } from '../packages/static/split-address.ts';
import { readCatalog } from '../packages/static/catalog.ts';
import { seatPairing } from '../packages/static/controls.ts';
import { frameDocument } from '../packages/static/frame-document.ts';
import { paneGrid, type Grid } from '../packages/static/pane-grid.ts';
import { linkKeys, playLink } from '../packages/static/space-link.ts';

/** A grid as rows of text: each cell as [column, row, columns, rows]. */
const cells = (grid: Grid) => [grid.columns, grid.rows, grid.cells.map((c) => [c.column, c.row, c.columns, c.rows])];

test('a screen splits into rows of panes as close to the game’s shape as they can be, none empty', () => {
  // On a 16:9 screen, for a landscape game: one; two above each other; three with the last wide; four in a square.
  assert.deepEqual(cells(paneGrid(1, 1920, 1080)), [1, 1, [[1, 1, 1, 1]]]);
  assert.deepEqual(cells(paneGrid(2, 1920, 1080)), [
    1,
    2,
    [
      [1, 1, 1, 1],
      [1, 2, 1, 1],
    ],
  ]);
  assert.deepEqual(cells(paneGrid(3, 1920, 1080)), [
    2,
    2,
    [
      [1, 1, 1, 1],
      [2, 1, 1, 1],
      [1, 2, 2, 1],
    ],
  ]);
  assert.deepEqual(cells(paneGrid(4, 1280, 800)), [
    2,
    2,
    [
      [1, 1, 1, 1],
      [2, 1, 1, 1],
      [1, 2, 1, 1],
      [2, 2, 1, 1],
    ],
  ]);
  // Five: three above, two below them, wider; on a squarer screen, two columns of three and two (P1 to P3 down the first).
  assert.deepEqual(cells(paneGrid(5, 1920, 1080)), [
    6,
    2,
    [
      [1, 1, 2, 1],
      [3, 1, 2, 1],
      [5, 1, 2, 1],
      [1, 2, 3, 1],
      [4, 2, 3, 1],
    ],
  ]);
  assert.deepEqual(cells(paneGrid(5, 1280, 800)), [
    2,
    6,
    [
      [1, 1, 1, 2],
      [1, 3, 1, 2],
      [1, 5, 1, 2],
      [2, 1, 1, 3],
      [2, 4, 1, 3],
    ],
  ]);
  // A portrait game's two panes stand side by side; on a portrait screen, a landscape game's are stacked.
  assert.deepEqual(cells(paneGrid(2, 1920, 1080, 'portrait')), [
    2,
    1,
    [
      [1, 1, 1, 1],
      [2, 1, 1, 1],
    ],
  ]);
  assert.deepEqual(cells(paneGrid(3, 800, 1280)), [
    1,
    3,
    [
      [1, 1, 1, 1],
      [1, 2, 1, 1],
      [1, 3, 1, 1],
    ],
  ]);
  // Every count from 1 to 8 fills the grid: the cells cover it once each.
  const screens: [number, number][] = [
    [1920, 1080],
    [1280, 800],
    [800, 1280],
    [3440, 1440],
  ];
  for (const [width, height] of screens)
    for (let count = 1; count <= 8; count++) {
      const grid = paneGrid(count, width, height);
      assert.equal(grid.cells.length, count);
      const covered = new Set<string>();
      for (const cell of grid.cells)
        for (let x = cell.column; x < cell.column + cell.columns; x++)
          for (let y = cell.row; y < cell.row + cell.rows; y++) {
            assert.ok(!covered.has(x + ' ' + y), 'a cell holds one pane');
            covered.add(x + ' ' + y);
          }
      assert.equal(covered.size, grid.columns * grid.rows, `${count} on ${width}×${height} leaves no cell empty`);
    }
  // Out of range: one pane at least, eight at most; a screen of no size is taken as 16:9.
  assert.equal(paneGrid(0, 0, 0).cells.length, 1);
  assert.equal(paneGrid(12, 1920, 1080).cells.length, 8);
});

test("zirbel.json's screen: up to 8 on one screen, never more than its players, and its orientation", () => {
  assert.deepEqual(screenOf({ screen: { players: 4 } }, 4), { players: 4 });
  assert.deepEqual(screenOf({ screen: { players: 4, orientation: 'portrait' } }, 2), {
    players: 2,
    orientation: 'portrait',
  });
  assert.deepEqual(screenOf({ screen: { players: 12, orientation: 'landscape' } }, 16), { players: 8 });
  for (const wrong of [
    {},
    { screen: 1 },
    { screen: { players: 1 } },
    { screen: { players: 2.5 } },
    { screen: { players: '2' } },
    null,
  ])
    assert.equal(screenOf(wrong, 4), undefined);
  assert.equal(screenOf({ screen: { players: 4 } }, 1), undefined, 'a game for one');
  // Any game plays in every pane of a split screen, but one whose screen.split is false (in none), or a number 1 to 3
  // (in that many at once).
  for (const json of [
    undefined,
    {},
    { screen: { players: 4 } },
    { screen: { split: true } },
    { screen: 'no' },
    { screen: { split: 0 } },
    { screen: { split: 4 } },
    { screen: { split: 1.5 } },
    { screen: { split: '2' } },
  ])
    assert.equal(splitOf(json), undefined, JSON.stringify(json));
  assert.equal(splitOf({ screen: { split: false } }), false);
  assert.equal(splitOf({ screen: { players: 4, split: false } }), false);
  assert.equal(splitOf({ screen: { split: 1 } }), 1);
  assert.equal(splitOf({ screen: { players: 2, split: 3 } }), 3);
});

test('the phone limit is an optional whole number within the local player count', () => {
  const read = (phonePlayers: unknown) => screenOf({ screen: { players: 4, phonePlayers } }, 3);
  for (const wrong of [undefined, null, true, 0, -1, 1.5, '2', 4]) assert.deepEqual(read(wrong), { players: 3 });
  assert.deepEqual(read(1), { players: 3, phonePlayers: 1 });
  assert.deepEqual(read(3), { players: 3, phonePlayers: 3 });
  assert.deepEqual(screenOf({ screen: { players: 1, phonePlayers: 1 } }, 1), { players: 1, phonePlayers: 1 });
  const plain = { screen: { players: 4 }, split: 2 };
  assert.equal(forPhone(plain), plain);
  assert.deepEqual(forPhone({}), {});
  const shared = { screen: { players: 4, phonePlayers: 2 }, split: false as const };
  assert.deepEqual(forPhone(shared), { screen: { players: 2, phonePlayers: 2 }, split: false });
  assert.equal(shared.screen.players, 4);
});

test('the bundled games use one view per phone and keep their full room sizes', () => {
  const games = readCatalog(join(import.meta.dirname, '../games'));
  for (const [id, maxPlayers] of Object.entries({ derby: 8, drifting: 6, 'kattene-hopper': 4 })) {
    const game = games.find((item) => item.id === id);
    assert.ok(game, id);
    const phone = forPhone(game);
    assert.equal(phone.screen?.players, 1);
    assert.equal(phone.split, false);
    assert.equal(phone.maxPlayers, maxPlayers);
    assert.equal(phone.net, true);
    assert.equal(game.screen?.players, 4);
    assert.equal(game.split, undefined);
  }
});

test('the catalog carries a game’s screen and in how many panes of a split screen it plays, and a pane’s document says whether it is heard', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'zirbel-screen-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path: string, text: string) => {
    await mkdir(join(root, path, '..'), { recursive: true });
    await writeFile(join(root, path), text);
  };
  await write('race/index.html', '<title>Race</title>');
  await write('race/zirbel.json', JSON.stringify({ players: { max: 3 }, screen: { players: 4 } }));
  await write('solo/index.html', '<title>Solo</title>');
  await write('solo/zirbel.json', JSON.stringify({ screen: { players: 4 } }));
  await write('whole/index.html', '<title>Whole</title>');
  await write('whole/zirbel.json', JSON.stringify({ players: { max: 2 }, screen: { players: 2, split: false } }));
  await write('heavy/index.html', '<title>Heavy</title>');
  await write('heavy/zirbel.json', JSON.stringify({ screen: { split: 2 } }));
  assert.deepEqual(
    readCatalog(root).map((game) => [game.id, game.screen, game.split]),
    [
      ['heavy', undefined, 2],
      ['race', { players: 3 }, undefined],
      ['solo', undefined, undefined],
      ['whole', { players: 2 }, false],
    ],
  );
  const input = {
    key: 'k1',
    base: 'http://tv.test/games/race/',
    runtime: 'http://tv.test/runtime/',
    html: '<title>Race</title>',
    sources: {
      resource: () => undefined,
      stylesheet: () => undefined,
      module: () => false,
      inlineModule: (source: string) => source,
      style: (css: string) => css,
    },
    modules: new Map<string, string>(),
    files: [],
    sdk: '',
  };
  assert.match(frameDocument({ ...input, sound: false }).html, /id="zirbel-assets" data-key="k1" data-sound="off">/);
  assert.doesNotMatch(frameDocument(input).html, /data-sound/);
  // A split library's pane, whose sound the page switches: heard or not as it starts.
  assert.match(frameDocument({ ...input, sound: 'off' }).html, /data-key="k1" data-sound="off">/);
  assert.match(frameDocument({ ...input, sound: 'on' }).html, /data-key="k1" data-sound="on">/);
});

test("a pane's pairing asks for its seat: the host's own, else the link with the seat in the link's own keys", () => {
  const pairing = { link: 'http://tv.test/pad/#space=0123456789ab&invite=x', code: 'K7Q2' };
  assert.deepEqual(seatPairing({ pairing }, 3), { link: pairing.link + '&seat=3', code: 'K7Q2' });
  // A controller page reads one form of keys per link: the seat goes in the form the space's key has.
  for (const keys of ['', 'join.']) {
    const link = 'http://tv.test/pad#' + keys + 'space=0123456789ab&' + keys + 'invite=x';
    assert.deepEqual(seatPairing({ pairing: { link, code: null } }, 4), {
      link: link + '&' + keys + 'seat=4',
      code: null,
    });
  }
  assert.deepEqual(seatPairing({ pairing: { link: 'http://tv.test/c', code: null } }, 2), {
    link: 'http://tv.test/c#seat=2',
    code: null,
  });
  assert.equal(seatPairing({ pairing: null }, 2), null);
  const own = { link: 'http://tv.test/own', code: 'ABCD' };
  assert.deepEqual(seatPairing({ pairing, pairingFor: (seat) => (seat === 2 ? own : null) }, 2), own);
});

test("a net game's link for other screens: the host's pageLink to ?game=<id>, else join.space=…", () => {
  const opened = 'https://play.test/pad#space=0123456789ab&invite=i1';
  const asked: string[][] = [];
  const pageLink = (link: string, path: string) => (
    asked.push([link, path]),
    'https://play.test' + path + '#join.space=x'
  );
  assert.equal(playLink(opened, 'derby 2', { pageLink }), 'https://play.test/?game=derby%202#join.space=x');
  assert.deepEqual(asked, [[opened, '/?game=derby%202']]);
  // Without the host's pageLink: join.space=…, as this page reads it, whichever form its link had.
  for (const keys of ['', 'join.'])
    assert.equal(
      playLink('https://play.test/pad#' + keys + 'space=0123456789ab&' + keys + 'invite=i1&level=2', 'derby'),
      'https://play.test/?game=derby#join.space=0123456789ab&join.invite=i1',
    );
  // An app a host serves under a path links to its own page there.
  const g = globalThis as { location?: { href: string } };
  g.location = { href: 'https://play.test/apps/zirbel/?game=derby' };
  try {
    assert.equal(
      playLink('https://play.test/apps/zirbel/pad/#space=0123456789ab&invite=i1', 'derby'),
      'https://play.test/apps/zirbel/?game=derby#join.space=0123456789ab&join.invite=i1',
    );
  } finally {
    delete g.location;
  }
  assert.equal(linkKeys('https://play.test/#space=0123456789ab&join.space=ba9876543210')?.keys, '');
  assert.equal(linkKeys('https://play.test/#level=2'), undefined);
});

test("the split screen's address: its panes, each pane's game and whose session it joined, which a reload reads back", () => {
  assert.equal(
    splitSearch(4, [{ id: 'derby' }, undefined, { id: 'kattene-hopper' }]),
    '?split=4&p1=derby&p3=kattene-hopper',
  );
  assert.equal(splitSearch(3, [{ id: 'derby' }, { id: 'derby', joins: 1 }]), '?split=3&p1=derby&p2=derby@1');
  assert.equal(splitSearch(2, []), '?split=2');
  const read = (search: string) => splitAsked(new URLSearchParams(search));
  assert.deepEqual(read('?split=4&p1=derby&p3=kattene-hopper'), {
    count: 4,
    picks: [{ id: 'derby' }, undefined, { id: 'kattene-hopper' }, undefined],
  });
  assert.deepEqual(read('?split=3&p1=derby&p2=derby@1&p3=derby@1'), {
    count: 3,
    picks: [{ id: 'derby' }, { id: 'derby', joins: 1 }, { id: 'derby', joins: 1 }],
  });
  // A pane joins only an earlier pane's session; a pane past the count is none of its; a count out of 2 to 4, or none,
  // asks.
  assert.deepEqual(read('?split=2&p1=derby@1&p2=derby@3').picks, [{ id: 'derby' }, { id: 'derby' }]);
  assert.deepEqual(read('?split=2&p3=derby'), { count: 2, picks: [undefined, undefined] });
  for (const search of ['?split', '?split=1', '?split=5', '?split=2.5', '?split=x'])
    assert.deepEqual(read(search), { picks: [] });
});
