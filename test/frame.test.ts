// The static player's game frame as the page builds it (packages/static/): module specifiers made absolute
// (rewrite-js.ts), stylesheets and pages with their files inlined as data: URLs (rewrite-css.ts, rewrite-html.ts), the
// frame's document with its policy, import map and SDK (frame-document.ts), a game gathered from its folder
// (game-load.ts), and the library's catalog read from folders of games (catalog.ts).
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { catalogGame, pageTitle, readCatalog } from '../packages/static/catalog.ts';
import { hueOf } from '../packages/sdk/looks.ts';
import { dataUrl, frameDocument, framePolicy, moduleUrl } from '../packages/static/frame-document.ts';
import { fileAnswer, loadGame, type CatalogGame, type Place } from '../packages/static/game-load.ts';
import { cssReferences, rewriteCss } from '../packages/static/rewrite-css.ts';
import { htmlReferences, rewriteHtml, type HtmlSources } from '../packages/static/rewrite-html.ts';
import { moduleSpecifiers, rewriteModule, runtimeResolver } from '../packages/static/rewrite-js.ts';

const BASE = 'http://tv.test/games/demo/';
const RUNTIME = 'http://tv.test/runtime/';
const resolve = runtimeResolver(RUNTIME);
const decode = (url: string) => Buffer.from(url.slice(url.indexOf(',') + 1), 'base64').toString('utf8');

test("a module's specifiers become addresses: relative ones against the module, three and its addons the runtime's", () => {
  const source = [
    "import * as THREE from 'three';",
    "import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';",
    "export { a } from './lib/a.js';",
    'import "../shared/b.mjs";',
    "const later = () => import('./levels/one.js');",
    'const icon = new URL("./icon.png", import.meta.url);',
    "import { other } from 'lodash';",
  ].join('\n');
  const url = BASE + 'src/main.js';
  assert.deepEqual(moduleSpecifiers(source), [
    'three',
    'three/addons/loaders/GLTFLoader.js',
    './lib/a.js',
    '../shared/b.mjs',
    'lodash',
    './levels/one.js',
  ]);
  const { source: rewritten, deps } = rewriteModule(source, url, resolve);
  assert.match(rewritten, /from 'http:\/\/tv\.test\/runtime\/three\.module\.js'/);
  assert.match(rewritten, /from 'http:\/\/tv\.test\/runtime\/three\/addons\/loaders\/GLTFLoader\.js'/);
  assert.match(rewritten, /from 'http:\/\/tv\.test\/games\/demo\/src\/lib\/a\.js'/);
  assert.match(rewritten, /import "http:\/\/tv\.test\/games\/demo\/shared\/b\.mjs"/);
  assert.match(rewritten, /import\('http:\/\/tv\.test\/games\/demo\/src\/levels\/one\.js'\)/);
  assert.match(rewritten, /new URL\("\.\/icon\.png", "http:\/\/tv\.test\/games\/demo\/src\/main\.js"\)/);
  assert.match(rewritten, /from 'lodash'/, 'a bare specifier the player has none for stays as it is');
  assert.equal(deps.length, 5);
  assert.equal(resolve('three/addons/../../secret.js', url), undefined);
});

test('a stylesheet takes its files as data: URLs and its imports inline; a file it lacks keeps its address', () => {
  const css =
    "@import 'more.css';\n@font-face { src: url(fonts/a.woff2) format('woff2'); }\nbody { background: url(\"bg.png\") }\n.x { background: url(gone.png) }";
  const at = BASE + 'style.css';
  const found = cssReferences(css, at);
  assert.deepEqual(found.imports, [BASE + 'more.css']);
  assert.deepEqual(found.urls.sort(), [BASE + 'bg.png', BASE + 'fonts/a.woff2', BASE + 'gone.png']);
  const out = rewriteCss(css, at, {
    resource: (url) => (url.endsWith('gone.png') ? undefined : 'data:x/y;base64,' + url.length),
    stylesheet: (url) => (url === BASE + 'more.css' ? 'p { color: red }' : undefined),
  });
  assert.match(out, /@import url\("data:text\/css;charset=utf-8,p%20%7B%20color%3A%20red%20%7D"\)/);
  assert.match(out, /src: url\("data:x\/y;base64,39"\) format\('woff2'\)/);
  assert.match(out, /background: url\("data:x\/y;base64,32"\)/);
  assert.match(out, /\.x \{ background: url\(gone\.png\) \}/);
});

const sources = (modules: string[]): HtmlSources => ({
  resource: (url) => (url.endsWith('.png') ? 'data:image/png;base64,AA==' : undefined),
  stylesheet: (url) => (url.endsWith('app.css') ? 'body{margin:0}' : undefined),
  module: (url) => modules.includes(url),
  inlineModule: (text) => text.replace('./x.js', BASE + 'x.js'),
  style: (text) => text.replace('pic.png', 'data:image/png;base64,AA=='),
});

test("a page's references become what the frame holds: modules by address, stylesheets and pictures inline, its <base> and policy gone", () => {
  const html = [
    '<!doctype html><html><head><base href="https://elsewhere.test/">',
    '<meta http-equiv="Content-Security-Policy" content="script-src \'self\'; base-uri \'none\'">',
    '<meta name="theme-color" content="#07081a">',
    '<link rel="modulepreload" href="./assets/main.js">',
    '<script type="module" crossorigin src="./assets/main.js"></script>',
    '<link rel="stylesheet" crossorigin href="./assets/app.css">',
    '<script type="module">import "./x.js";</script>',
    '<style>body { background: url(pic.png) }</style>',
    '</head><body><img src="pic.png" srcset="pic.png 1x, big.png 2x" alt="">',
    '<div style="background: url(pic.png)"></div></body></html>',
  ].join('');
  const references = htmlReferences(html, BASE);
  assert.ok(references.modules.includes(BASE + 'assets/main.js'));
  assert.ok(references.stylesheets.includes(BASE + 'assets/app.css'));
  assert.ok(references.files.includes(BASE + 'pic.png'));
  assert.ok(references.files.includes(BASE + 'big.png'));
  assert.deepEqual(references.inline, ['import "./x.js";']);
  const page = rewriteHtml(html, BASE, sources([BASE + 'assets/main.js']));
  assert.doesNotMatch(page, /<base|modulepreload|Content-Security-Policy/);
  assert.match(page, /<meta name="theme-color" content="#07081a">/, 'other <meta>s stay');
  assert.match(page, /<script type="module"[^>]*>import "http:\/\/tv\.test\/games\/demo\/assets\/main\.js";<\/script>/);
  assert.match(page, /<style[^>]*>body\{margin:0\}<\/style>/);
  assert.match(page, /import "http:\/\/tv\.test\/games\/demo\/x\.js";/);
  assert.match(page, /<img src="data:image\/png;base64,AA=="/);
  assert.match(page, /style="background: url\(data:image\/png;base64,AA==\)"/);
});

test("the frame's document: its policy first, a <base> at the game's folder, the import map, then the SDK and the page", () => {
  const policy = framePolicy(BASE);
  assert.equal(
    policy,
    "default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' data: blob:; style-src 'unsafe-inline' data: blob:; " +
      'img-src data: blob:; media-src data: blob:; font-src data: blob:; connect-src data: blob:; worker-src blob:; ' +
      "frame-src 'none'; form-action 'none'; base-uri " +
      BASE,
  );
  const modules = new Map([[BASE + 'main.js', 'console.log("</script>")']]);
  const built = frameDocument({
    key: 'k1',
    base: BASE,
    runtime: RUNTIME,
    html: '\uFEFF<!DOCTYPE html><title>Demo</title><script type="module" src="main.js"></script>',
    sources: sources([BASE + 'main.js']),
    modules,
    files: ['data/level.json'],
    sdk: 'window.zirbel = {}; "</script>";',
    controls: { keys: { a: 'Space' } },
    adapter: BASE + 'main.js',
  });
  assert.equal(built.policy, policy);
  const html = built.html;
  assert.ok(html.startsWith('<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src'));
  assert.equal(html.match(/<!doctype/gi)?.length, 1, "the game's own doctype goes");
  const order = [
    '<base href="' + BASE + '">',
    'type="importmap"',
    'id="zirbel-assets" data-key="k1"',
    'id="zirbel-controls"',
    'id="zirbel-files"',
    'window.zirbel',
    '<title>Demo',
  ];
  const at = order.map((part) => html.indexOf(part));
  assert.ok(
    at.every((index, i) => index > 0 && (i === 0 || index > (at[i - 1] ?? 0))),
    JSON.stringify(at),
  );
  assert.match(html, /"<\\\/script>";<\/script>/, "the SDK can't close its element");
  const map = JSON.parse(/<script type="importmap">(.*?)<\/script>/.exec(html)?.[1] ?? '{}') as {
    imports: Record<string, string>;
  };
  assert.equal(map.imports[BASE + 'main.js'], moduleUrl('console.log("</script>")'));
  assert.equal(decode(map.imports[BASE + 'main.js'] ?? ''), 'console.log("</script>")');
  assert.doesNotMatch(/<script type="importmap">.*?<\/script>/.exec(html)?.[0] ?? '', /<\/script>.*<\/script>/);
  assert.deepEqual(JSON.parse(/id="zirbel-files">(.*?)<\/script>/.exec(html)?.[1] ?? ''), {
    base: BASE,
    runtime: RUNTIME,
    files: ['data/level.json'],
  });
  assert.ok(html.endsWith('<script type="module">import "' + BASE + 'main.js";</script>'), 'the adapter last');
  assert.equal(dataUrl('image/png', new Uint8Array([0, 255])), 'data:image/png;base64,AP8=');
});

/** A game's folder as the page reads it: files by address, whose query and fragment a server leaves aside. */
function folder(files: Record<string, string>): Place {
  return {
    base: BASE,
    runtime: RUNTIME,
    origin: 'http://tv.test',
    read: async (address) => {
      const url = address.replace(/[?#][\s\S]*$/, '');
      const path = url.startsWith(RUNTIME) ? 'runtime:' + url.slice(RUNTIME.length) : url.slice(BASE.length);
      const text = url.startsWith(BASE) || url.startsWith(RUNTIME) ? files[path] : undefined;
      if (text === undefined) throw new Error('No ' + url);
      return new TextEncoder().encode(text);
    },
  };
}

test('a game gathered from its folder: every module it may import, its page inline, the rest of its files on request', async () => {
  const files = {
    'index.html': '<link rel="stylesheet" href="app.css"><script type="module" src="a.js"></script>',
    'app.css': '@font-face { src: url(font.woff2) } body { background: url(bg.png) }',
    'font.woff2': 'FONT',
    'bg.png': 'PNG',
    'a.js': "import { b } from './b.js'; import * as THREE from 'three'; import 'three/addons/x.js';",
    'b.js': "import './a.js'; export const b = 1;",
    'model.gltf': '{"buffers":[{"uri":"model.bin"}]}',
    'runtime:three.module.js': 'export const REVISION = "187";',
    'runtime:three/addons/x.js': "import 'three';",
  };
  const game: CatalogGame = {
    id: 'demo',
    title: 'Demo',
    hue: 200,
    maxPlayers: 1,
    files: { 'app.css': 1, 'font.woff2': 1, 'bg.png': 1, 'a.js': 1, 'b.js': 1, 'model.gltf': 1 },
  };
  const place = folder(files);
  const { html } = await loadGame(game, place, 'window.zirbel={};', 'key');
  const map = JSON.parse(/<script type="importmap">(.*?)<\/script>/.exec(html)?.[1] ?? '{}') as {
    imports: Record<string, string>;
  };
  assert.deepEqual(Object.keys(map.imports).sort(), [
    BASE + 'a.js',
    BASE + 'b.js',
    RUNTIME + 'three.module.js',
    RUNTIME + 'three/addons/x.js',
  ]);
  assert.match(
    decode(map.imports[BASE + 'b.js'] ?? ''),
    /import 'http:\/\/tv\.test\/games\/demo\/a\.js'/,
    'modules that import each other',
  );
  assert.match(html, new RegExp('url\\("?' + 'data:font/woff2;base64,' + btoa('FONT')));
  assert.match(html, new RegExp('data:image/png;base64,' + btoa('PNG')));
  const asked = await fileAnswer(game, place, 'game', 'model.gltf');
  assert.equal(new TextDecoder().decode(asked.bytes), files['model.gltf']);
  assert.equal(asked.type, 'model/gltf+json');
  const sheet = await fileAnswer(game, place, 'game', 'app.css');
  assert.match(new TextDecoder().decode(sheet.bytes), /data:image\/png;base64/);
  await assert.rejects(fileAnswer(game, place, 'game', 'index.html'));
  await assert.rejects(fileAnswer(game, place, 'game', '../secret.txt'));
  await assert.rejects(fileAnswer(game, place, 'runtime', '../package.json'));
  assert.equal((await fileAnswer(game, place, 'runtime', 'three/addons/x.js')).type, 'text/javascript; charset=utf-8');
});

test("a game's files named with a query or a fragment are its files, as a server reads them", async () => {
  const files = {
    'index.html': [
      '<link rel="stylesheet" href="app.css?v=2">',
      '<script src="old.js?v=2"></script>',
      '<script type="module" src="main.js?v=3"></script>',
      '<img src="pic.png?v=1#top" alt="">',
    ].join(''),
    'app.css': 'body { background: url(bg.png?v=4) }',
    'bg.png': 'BG',
    'pic.png': 'PIC',
    'old.js': 'window.old = 1;',
    'main.js': "import './b.js?x=1'; export const main = 1;",
    'b.js': 'export const b = 1;',
  };
  const game: CatalogGame = {
    id: 'demo',
    title: 'Demo',
    hue: 200,
    maxPlayers: 1,
    files: { 'app.css': 1, 'bg.png': 1, 'pic.png': 1, 'old.js': 1, 'main.js': 1, 'b.js': 1 },
  };
  const { html } = await loadGame(game, folder(files), 'window.zirbel={};', 'key');
  assert.match(html, new RegExp('<script src="data:text/javascript;charset=utf-8;base64,' + btoa('window.old = 1;')));
  assert.match(html, new RegExp('<img src="data:image/png;base64,' + btoa('PIC')));
  assert.match(
    html,
    new RegExp('<style data-href="app\\.css\\?v=2">body \\{ background: url\\("data:image/png;base64,' + btoa('BG')),
  );
  assert.match(html, /<script type="module">import "http:\/\/tv\.test\/games\/demo\/main\.js\?v=3";<\/script>/);
  const map = JSON.parse(/<script type="importmap">(.*?)<\/script>/.exec(html)?.[1] ?? '{}') as {
    imports: Record<string, string>;
  };
  assert.ok(map.imports[BASE + 'main.js?v=3'] && map.imports[BASE + 'b.js?x=1'], Object.keys(map.imports).join(' '));
});

test('the catalog reads each game from its folder: title, players, keys and files, and fails on a file it could not serve', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'zirbel-catalog-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path: string, text: string) => {
    await mkdir(join(root, path, '..'), { recursive: true });
    await writeFile(join(root, path), text);
  };
  await write('solo/index.html', '<title>Solo &amp; Co</title>');
  await write('solo/assets/a.js', '');
  await write('solo/.DS_Store', '');
  const described = JSON.stringify({ controls: { keys: { a: 'Space' } } });
  await write('solo/zirbel.json', described);
  await write('race/index.html', '<title>Race</title>');
  await write('race/zirbel.json', JSON.stringify({ players: { max: 6 } }));
  await write('room/index.html', '<title>Room</title>');
  await write('room/.zirbel/game.json', JSON.stringify({ maxPlayers: 3 }));
  assert.deepEqual(
    readCatalog(root).map((game) => [game.id, game.title, game.maxPlayers, game.net ?? false, game.shared ?? false]),
    [
      ['race', 'Race', 6, true, false],
      ['room', 'Room', 3, false, true],
      ['solo', 'Solo & Co', 1, false, false],
    ],
  );
  const solo = catalogGame('solo', join(root, 'solo'));
  assert.deepEqual(solo.files, { 'assets/a.js': 0, 'zirbel.json': described.length });
  assert.deepEqual(solo.controls, { keys: { a: 'Space' } });
  await write('bad/index.html', '');
  await write('bad/run.exe', '');
  assert.throws(() => readCatalog(root), /run\.exe/);
  assert.throws(() => catalogGame('Bad Name', join(root, 'solo')), /folder is named/);
  assert.equal(pageTitle('<TITLE>\n  A  &#x41;&#66;\n</TITLE>'), 'A AB');
  assert.deepEqual(readCatalog(join(root, 'none')), []);
});

test("a game's looks: its picture beside index.html, and zirbel.json's title, cover, stage, back and credits, checked", async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'zirbel-cover-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const write = async (path: string, text: string) => {
    await mkdir(join(root, path, '..'), { recursive: true });
    await writeFile(join(root, path), text);
  };
  await write('one/plain/index.html', '<title>Plain</title>');
  const plain = catalogGame('plain', join(root, 'one/plain'));
  assert.equal(plain.hue, hueOf('plain'));
  assert.equal(plain.cover, undefined);
  assert.equal(plain.focus, undefined);
  assert.notEqual(hueOf('plain'), hueOf('plane'));
  await write('one/art/index.html', '<title>Page title</title>');
  await write('one/art/cover.jpg', 'JPG');
  await write('one/art/cover.png', 'PNG');
  await write('one/art/zirbel.json', JSON.stringify({ title: ' Art ', cover: { hue: 42.4, focus: [0.25, 1] } }));
  const art = catalogGame('art', join(root, 'one/art'));
  assert.deepEqual([art.title, art.hue, art.cover, art.focus], ['Art', 42, 'cover.png', [0.25, 1]]);
  assert.deepEqual([art.stage, art.back, art.madeBy, art.credits], [undefined, undefined, undefined, undefined]);
  const credits = [
    { work: 'Song', artist: 'Bo', slot: 'Music', license: 'CC-BY-4.0', url: 'https://example.com/song' },
    { work: 'Font' },
  ];
  await write(
    'one/art/zirbel.json',
    JSON.stringify({ stage: 'alpha', back: [' One. ', 'Two.'], madeBy: ' Ada ', credits, extra: true }),
  );
  const told = catalogGame('art', join(root, 'one/art'));
  assert.deepEqual(
    [told.title, told.stage, told.back, told.madeBy, told.credits],
    ['Page title', 'alpha', ['One.', 'Two.'], { name: 'Ada' }, credits],
  );
  const maker = { name: 'bestrand', url: 'https://github.com/bestrand' };
  await write('one/art/zirbel.json', JSON.stringify({ madeBy: { ...maker, extra: true } }));
  assert.deepEqual(catalogGame('art', join(root, 'one/art')).madeBy, maker);
  await write('one/art/zirbel.json', JSON.stringify({ madeBy: { name: ' Ada ' } }));
  assert.deepEqual(catalogGame('art', join(root, 'one/art')).madeBy, { name: 'Ada' });
  for (const [described, wrong] of [
    [{ title: '' }, /title is 1 to 80/],
    [{ title: 'x'.repeat(81) }, /title is 1 to 80/],
    [{ cover: { hue: 400 } }, /cover\.hue/],
    [{ cover: 'red' }, /cover\.hue/],
    [{ cover: { focus: [0.5] } }, /cover\.focus/],
    [{ cover: { focus: [0.5, 2] } }, /cover\.focus/],
    [{ stage: 'gold' }, /stage is alpha, beta or released/],
    [{ back: [] }, /back is 1 to 6 lines/],
    [{ back: ['x'.repeat(301)] }, /back is 1 to 6 lines/],
    [{ back: 'One line' }, /back is 1 to 6 lines/],
    [{ madeBy: ' ' }, /madeBy is a name of 1 to 120/],
    [{ madeBy: { url: 'https://example.com' } }, /madeBy is a name of 1 to 120/],
    [{ madeBy: { name: 'Ada', url: 'http://example.com' } }, /madeBy is a name of 1 to 120/],
    [{ credits: [{ artist: 'Bo' }] }, /credits is 1 to 40 works/],
    [{ credits: [{ work: 'Song', url: 'http://example.com' }] }, /credits is 1 to 40 works/],
    [{ credits: [{ work: 'Song', license: 7 }] }, /credits is 1 to 40 works/],
  ] as const) {
    await write('one/art/zirbel.json', JSON.stringify(described));
    assert.throws(() => catalogGame('art', join(root, 'one/art')), wrong);
  }
  await write('one/art/zirbel.json', '{ "title": "Art", }');
  assert.throws(() => catalogGame('art', join(root, 'one/art')), /games\/art\/zirbel\.json is not JSON/);
  await write('one/art/zirbel.json', '{}');
  await write('two/other/index.html', '<title>Another</title>');
  assert.deepEqual(
    readCatalog(join(root, 'one'), join(root, 'two')).map((game) => game.id),
    ['other', 'art', 'plain'],
  );
  await write('two/plain/index.html', '');
  assert.throws(() => readCatalog(join(root, 'one'), join(root, 'two')), /Two games are named plain/);
});
