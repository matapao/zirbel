// The game's document in the static player's frame, built in the page as the hosts' game-page.ts built it on the
// server: an iframe sandboxed to an opaque origin (allow-scripts, allow-pointer-lock), whose srcdoc is this document.
// Nothing in it reaches the network: the policy allows data: and blob: alone, and the game's files come as data:
// URLs (its modules through the import map, what its page names as it is parsed inline in the page) or, for the rest,
// from the page around it over the SDK's port, as the frame's file shim asks for them (packages/web/frame-files.ts).
//
// In order: the policy, the character set and viewport, a <base> at the game's folder (so relative addresses name the
// game's files, and the shim knows them), the import map, the game's assets (and whether it is heard) and keys, the
// list of the files the page hands over, the SDK (game-sdk.js), then the game's page, then a net game's adapter as a
// module.
import type { Controls } from '../sdk/controls.ts';
import { GAME_FILE_TYPES } from '../sdk/file-types.ts';
import { escapeAttribute, rewriteHtml, type HtmlSources } from './rewrite-html.ts';

/** Whether the game is heard: true, as any game is; false, heard nowhere (a split screen's panes but P1's); 'on' or
 *  'off', heard or not as the page switches it (zirbel.sound: a split library's panes). game-mute.ts in the frame. */
export type Sound = boolean | 'on' | 'off';

export type FrameInput = {
  /** The document's own key, which its SDK names when it opens its port: the page takes no other document's. */
  key: string;
  /** The game's folder (ending in /) and the static player's runtime folder (three.js and its addons). */
  base: string;
  runtime: string;
  /** index.html as the game wrote it, and what its references become (gathered by the page, rewrite-html.ts). */
  html: string;
  sources: HtmlSources;
  /** Every module the frame may import, by address, its specifiers already absolute (rewrite-js.ts). */
  modules: ReadonlyMap<string, string>;
  /** The game's files the page hands over when the frame asks, by path. */
  files: readonly string[];
  /** game-sdk.js, as built. */
  sdk: string;
  assets?: Readonly<Record<string, string>> | undefined;
  controls?: Controls | undefined;
  registerObjects?: boolean | undefined;
  sound?: Sound | undefined;
  /** A net game's adapter, the address of one of its modules. */
  adapter?: string | undefined;
};

/** An address or a path without its query and fragment, as a server reads it. */
export const withoutQuery = (address: string) => address.replace(/[?#][\s\S]*$/, '');

/** The type a path's extension gives, as the hosts serve it (a query or a fragment after it aside). */
export const typeOf = (path: string) => {
  const file = withoutQuery(path);
  return GAME_FILE_TYPES[file.slice(file.lastIndexOf('.') + 1).toLowerCase()] ?? 'application/octet-stream';
};

/** Bytes as base64, a piece at a time (a large file as one call's arguments would be too many). */
function base64(bytes: Uint8Array) {
  let text = '';
  for (let at = 0; at < bytes.length; at += 0x8000)
    text += String.fromCharCode(...bytes.subarray(at, Math.min(bytes.length, at + 0x8000)));
  return btoa(text);
}

/** A file as a data: URL of its type. */
export const dataUrl = (type: string, bytes: Uint8Array) =>
  'data:' + type.replace(/\s+/g, '') + ';base64,' + base64(bytes);

const encoder = new TextEncoder();
/** A module's text as a data: URL. */
export const moduleUrl = (source: string) => dataUrl('text/javascript;charset=utf-8', encoder.encode(source));

/** JSON for a <script> element's text: no '<', so nothing in it closes the element. */
const json = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c');

/** The frame's policy: no network, and nothing loaded but what the document holds. base: the game's folder, its <base>.
 *  blob: is what the file shim gives an element for one of the game's files, a stylesheet's <link> too. */
export function framePolicy(base: string) {
  return [
    "default-src 'none'",
    "script-src 'unsafe-inline' 'wasm-unsafe-eval' data: blob:",
    "style-src 'unsafe-inline' data: blob:",
    'img-src data: blob:',
    'media-src data: blob:',
    'font-src data: blob:',
    'connect-src data: blob:',
    'worker-src blob:',
    "frame-src 'none'",
    "form-action 'none'",
    'base-uri ' + base,
  ].join('; ');
}

/** The frame's document and its policy (which the document carries itself, first of all). */
export function frameDocument(input: FrameInput) {
  const policy = framePolicy(input.base);
  const imports: Record<string, string> = {};
  for (const [address, source] of input.modules) imports[address] = moduleUrl(source);
  const page = rewriteHtml(input.html.replace(/^\uFEFF?\s*<!doctype\s+html\s*>/i, ''), input.base, input.sources);
  const head =
    '<!doctype html><meta http-equiv="Content-Security-Policy" content="' +
    escapeAttribute(policy) +
    '"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<base href="' +
    escapeAttribute(input.base) +
    '"><script type="importmap">' +
    json({ imports }) +
    '</script><script type="application/json" id="zirbel-assets" data-key="' +
    escapeAttribute(input.key) +
    '"' +
    (input.registerObjects === false ? ' data-registration="off"' : '') +
    (input.sound === undefined || input.sound === true
      ? ''
      : ' data-sound="' + (input.sound === 'on' ? 'on' : 'off') + '"') +
    '>' +
    json(input.assets ?? {}) +
    '</script>' +
    (input.controls
      ? '<script type="application/json" id="zirbel-controls">' + json(input.controls) + '</script>'
      : '') +
    '<script type="application/json" id="zirbel-files">' +
    json({ base: input.base, runtime: input.runtime, files: input.files }) +
    '</script><script>' +
    input.sdk.replace(/<\/(script)/gi, '<\\/$1') +
    '</script>';
  const adapter =
    input.adapter && input.modules.has(input.adapter)
      ? '<script type="module">import ' + JSON.stringify(input.adapter) + ';</script>'
      : '';
  return { policy, html: head + page + adapter };
}
