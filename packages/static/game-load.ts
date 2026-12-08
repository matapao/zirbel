// A bundled game's document for its frame (frame-document.ts), gathered by the page from the static player's own
// folder: the game's page, every module the game may import (its own .js and .mjs files, three.js and the addons they
// import from the runtime folder, and a net game's net module and spaces SDK from the host), each with its specifiers
// made absolute (rewrite-js.ts), and the files its page and stylesheets name as they are parsed (rewrite-html.ts,
// rewrite-css.ts). The rest of the game's files wait for the frame to ask (fileAnswer), as its game reads them.
import type { Controls } from '../sdk/controls.ts';
import type { Looks } from '../sdk/looks.ts';
import type { Screen } from '../sdk/screen.ts';
import { RUNTIME_PATH } from '../web/frame-files.ts';
import { dataUrl, frameDocument, typeOf, withoutQuery, type Sound } from './frame-document.ts';
import { cssReferences, rewriteCss } from './rewrite-css.ts';
import { htmlReferences } from './rewrite-html.ts';
import { rewriteModule, runtimeResolver } from './rewrite-js.ts';

/** A game as the catalog lists it (catalog.ts), with its stage, back, madeBy and credits where its zirbel.json gives
 *  them (sdk/looks.ts). */
export type CatalogGame = Pick<Looks, 'stage' | 'back' | 'madeBy' | 'credits'> & {
  id: string;
  title: string;
  /** The cover's hue, 0 to 360; its picture beside index.html, if it has one, and the point of it a crop keeps. */
  hue: number;
  cover?: string;
  focus?: [number, number];
  maxPlayers: number;
  net?: true;
  shared?: true;
  adapter?: string;
  controls?: Controls;
  /** Split screen: how many may play on one screen, a pane each; split false, never in a pane beside other games, and a
   *  number, in that many of them at once at most. */
  screen?: Screen;
  split?: false | number;
  /** Every file besides index.html, by path, with its size. */
  files: Record<string, number>;
};

/** Where the page reads from: the game's folder and the runtime folder (each ending in /), the host's origin, and how
 *  a file's bytes are read. */
export type Place = { base: string; runtime: string; origin: string; read(url: string): Promise<Uint8Array> };

/** A file of the app's, as bytes. */
async function read(url: string) {
  const response = await fetch(url, { credentials: 'same-origin' });
  if (!response.ok) throw new Error('Could not read ' + url + ' (' + response.status + ').');
  return new Uint8Array(await response.arrayBuffer());
}
/** Where a game of the app at root is: its folder, games/<id>/, and the runtime's beside it. */
export const placeOf = (root: string, game: Pick<CatalogGame, 'id'>): Place => ({
  base: root + 'games/' + encodeURIComponent(game.id) + '/',
  runtime: root + 'runtime/',
  origin: location.origin,
  read,
});

const decoder = new TextDecoder();
const text = (bytes: Uint8Array) => decoder.decode(bytes);

/** The game's path at url, where it is one of its files (its query and fragment aside, as a server reads them, so a
 *  page's main.js?v=2 is main.js); none otherwise. */
const gamePath = (game: CatalogGame, place: Place, url: string) => {
  if (!url.startsWith(place.base)) return undefined;
  const path = withoutQuery(url.slice(place.base.length));
  return Object.prototype.hasOwnProperty.call(game.files, path) ? path : undefined;
};
const isRuntime = (place: Place, url: string) => {
  const path = url.slice(place.runtime.length);
  return (
    url.startsWith(place.runtime) && (path === 'three.module.js' || RUNTIME_PATH.test(path)) && !url.includes('..')
  );
};

/** A stylesheet's text with its references inlined, reading what it needs (and the stylesheets it imports). */
async function inlinedCss(url: string, source: string, known: (url: string) => boolean, place: Place) {
  const resources = new Map<string, string>();
  const sheets = new Map<string, string>([[url, source]]);
  const queue = [url];
  while (queue.length) {
    const at = queue.shift() ?? '';
    const found = cssReferences(sheets.get(at) ?? '', at);
    await Promise.all([
      ...found.urls
        .filter((ref) => known(ref) && !resources.has(ref))
        .map(async (ref) => {
          resources.set(ref, '');
          resources.set(ref, dataUrl(typeOf(ref), await place.read(ref)));
        }),
      ...found.imports
        .filter((ref) => known(ref) && !sheets.has(ref))
        .map(async (ref) => {
          sheets.set(ref, '');
          sheets.set(ref, text(await place.read(ref)));
          queue.push(ref);
        }),
    ]);
  }
  const done = new Map<string, string>();
  const rewrite = (at: string, trail: string[]): string | undefined => {
    const own = sheets.get(at);
    if (own === undefined || trail.includes(at)) return undefined;
    const cached = done.get(at);
    if (cached !== undefined) return cached;
    const result = rewriteCss(own, at, {
      resource: (ref) => resources.get(ref) || undefined,
      stylesheet: (ref) => rewrite(ref, [...trail, at]),
    });
    done.set(at, result);
    return result;
  };
  return rewrite(url, []) ?? source;
}

/** The frame's document for a game: key is its own, sdk the frame's SDK (game-sdk.js); net, the host's modules a net game
 *  imports (/.skalet/net.js and /.skalet/spaces.js, by address), where the page could read them; sound, whether it is
 *  heard (frame-document.ts). */
export async function loadGame(
  game: CatalogGame,
  place: Place,
  sdk: string,
  key: string,
  net: ReadonlyMap<string, string> = new Map(),
  sound: Sound = true,
) {
  const html = text(await place.read(place.base + 'index.html'));
  const known = (url: string) => gamePath(game, place, url) !== undefined;
  const resolve = runtimeResolver(place.runtime);
  const loadable = (url: string) => known(url) || isRuntime(place, url) || net.has(url);

  // Every module: the game's scripts, the page's module scripts by the address it names them (main.js?v=2 too), then
  // what they import, as far as the page can read it, a wave at a time (modules may import each other in a cycle).
  const modules = new Map<string, string>();
  const references = htmlReferences(html, place.base);
  const inline = references.inline.map((source) => rewriteModule(source, place.base, resolve));
  let wave = [
    ...Object.keys(game.files)
      .filter((path) => /\.m?js$/.test(path))
      .map((path) => place.base + path),
    ...references.modules.filter(loadable),
    ...inline.flatMap(({ deps }) => deps.filter(loadable)),
  ];
  while (wave.length) {
    const fresh = [...new Set(wave)].filter((url) => !modules.has(url));
    for (const url of fresh) modules.set(url, '');
    const found = await Promise.all(
      fresh.map(async (url) => {
        const rewritten = rewriteModule(net.get(url) ?? text(await place.read(url)), url, resolve);
        modules.set(url, rewritten.source);
        return rewritten.deps.filter(loadable);
      }),
    );
    wave = found.flat();
  }

  // What the page names as it is parsed: files as data: URLs, stylesheets inlined.
  const resources = new Map<string, string>();
  const stylesheets = new Map<string, string>();
  await Promise.all([
    ...references.files
      .filter(known)
      .map(async (url) => resources.set(url, dataUrl(typeOf(url), await place.read(url)))),
    ...references.stylesheets
      .filter(known)
      .map(async (url) => stylesheets.set(url, await inlinedCss(url, text(await place.read(url)), known, place))),
  ]);
  const cssSources = {
    resource: (url: string) => resources.get(url),
    stylesheet: (url: string) => stylesheets.get(url),
  };
  const fromInline = new Map(references.inline.map((source, index) => [source, inline[index]?.source ?? source]));
  return frameDocument({
    key,
    base: place.base,
    runtime: place.runtime,
    html,
    sources: {
      ...cssSources,
      module: (url) => modules.has(url),
      inlineModule: (source) => fromInline.get(source) ?? rewriteModule(source, place.base, resolve).source,
      style: (css) => rewriteCss(css, place.base, cssSources),
    },
    modules,
    files: Object.keys(game.files),
    sdk,
    controls: game.controls,
    sound,
    adapter: game.adapter === undefined ? undefined : place.base + game.adapter,
  });
}

/** A file the frame asks for: the game's (a stylesheet with its references inlined) or the runtime's. */
export async function fileAnswer(game: CatalogGame, place: Place, kind: unknown, path: unknown) {
  if (typeof path !== 'string') throw new Error('No such file.');
  const url = (kind === 'runtime' ? place.runtime : place.base) + path;
  const known = (at: string) => gamePath(game, place, at) !== undefined;
  if (kind === 'game' ? !known(url) : kind !== 'runtime' || !isRuntime(place, url)) throw new Error('No such file.');
  const bytes = await place.read(url);
  if (kind === 'game' && path.endsWith('.css')) {
    const css = await inlinedCss(url, text(bytes), known, place);
    return { bytes: new TextEncoder().encode(css), type: typeOf(path) };
  }
  return { bytes, type: typeOf(path) };
}
