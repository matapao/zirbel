// A game's index.html for the static player's frame, which has no network: every file the page names as it is parsed
// (scripts, stylesheets, pictures, sounds, icons) becomes something the frame holds. A module script becomes an inline
// module that imports the module's address, which the frame's import map holds; a classic script and any other file a
// data: URL; a stylesheet a <style> with its own references inlined (rewrite-css.ts); an inline module's specifiers
// absolute as a module file's are (rewrite-js.ts). The page's own <base> goes: the frame's document has its own. So does
// a policy of its own (a Content-Security-Policy <meta>): the frame's is the page's, and the game's, which can only add
// to it, would refuse what the page inlines (a script-src 'self', a base-uri 'none'). What isn't one of the game's files
// stays as it is, and the frame's policy refuses it as before.
//
// No DOM: a small tokenizer that knows tags, attributes, comments and the elements whose text is raw (script, style),
// so the same code runs in the page and in Node's tests.
import { absolute, cssReferences } from './rewrite-css.ts';

/** What the page's references become. resource: a file's data: URL; stylesheet: its rewritten text; module: whether
 *  the address is a module the frame's import map holds; inlineModule: an inline module's text with its specifiers
 *  made absolute (rewrite-js.ts). Each sees absolute addresses, and may say none. */
export type HtmlSources = {
  resource(url: string): string | undefined;
  stylesheet(url: string): string | undefined;
  module(url: string): boolean;
  inlineModule(text: string): string;
  style(text: string): string;
};

type Attribute = { name: string; value: string | undefined; raw: string };
type Tag = { name: string; attributes: Attribute[]; selfClosing: boolean };

const RAW_TEXT = new Set(['script', 'style', 'textarea', 'title', 'xmp', 'noembed', 'noframes', 'iframe']);
const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

/** Text with its character references as the characters (the common names, and numbers). */
export const decodeEntities = (value: string) =>
  value.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z]+);/gi, (all, entity: string) => {
    if (entity[0] === '#') {
      const code =
        entity[1] === 'x' || entity[1] === 'X' ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10);
      return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : all;
    }
    return ENTITIES[entity.toLowerCase()] ?? all;
  });
/** Text for an attribute's value in double quotes. */
// nosemgrep: javascript.audit.detect-replaceall-sanitization.detect-replaceall-sanitization -- & and " are all it needs
export const escapeAttribute = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

/** The tag that starts at html[at] ('<' and a letter), and where it ends; none where it never closes. */
function readTag(html: string, at: number): { tag: Tag; end: number } | undefined {
  let index = at + 1;
  const nameMatch = /^[A-Za-z][^\s/>]*/.exec(html.slice(index, index + 64));
  if (!nameMatch) return undefined;
  const name = nameMatch[0].toLowerCase();
  index += nameMatch[0].length;
  const attributes: Attribute[] = [];
  let selfClosing = false;
  while (index < html.length) {
    while (/\s/.test(html[index] ?? '')) index++;
    const char = html[index];
    if (char === undefined) return undefined;
    if (char === '>') return { tag: { name, attributes, selfClosing }, end: index + 1 };
    if (char === '/') {
      selfClosing = html[index + 1] === '>';
      index++;
      continue;
    }
    const start = index;
    while (index < html.length && !/[\s/>=]/.test(html[index] ?? '')) index++;
    const attributeName = html.slice(start, index).toLowerCase();
    let cursor = index;
    while (/\s/.test(html[cursor] ?? '')) cursor++;
    let value: string | undefined;
    if (html[cursor] === '=') {
      cursor++;
      while (/\s/.test(html[cursor] ?? '')) cursor++;
      const quote = html[cursor];
      if (quote === '"' || quote === "'") {
        const close = html.indexOf(quote, cursor + 1);
        if (close < 0) return undefined;
        value = decodeEntities(html.slice(cursor + 1, close));
        cursor = close + 1;
      } else {
        const begin = cursor;
        while (cursor < html.length && !/[\s>]/.test(html[cursor] ?? '')) cursor++;
        value = decodeEntities(html.slice(begin, cursor));
      }
      index = cursor;
    }
    if (attributeName) attributes.push({ name: attributeName, value, raw: html.slice(start, index) });
    else index++;
  }
  return undefined;
}

const get = (tag: Tag, name: string) => tag.attributes.find((attribute) => attribute.name === name)?.value;
const serialize = (name: string, attributes: Attribute[], selfClosing = false) =>
  '<' + name + attributes.map((attribute) => ' ' + attribute.raw).join('') + (selfClosing ? ' />' : '>');
const attribute = (name: string, value: string): Attribute => ({
  name,
  value,
  raw: name + '="' + escapeAttribute(value) + '"',
});
/** Text inside <script> or <style> may not close the element early. */
const rawSafe = (text: string, element: string) =>
  // nosemgrep: javascript.lang.security.audit.detect-non-literal-regexp.detect-non-literal-regexp -- script or style only
  text.replace(new RegExp('</(' + element + ')', 'gi'), '<\\/$1');

/** A srcset with each candidate's address a data: URL where sources has one. */
function rewriteSrcset(value: string, base: string, sources: HtmlSources) {
  return value
    .split(',')
    .map((candidate) => {
      const [reference = '', ...descriptors] = candidate.trim().split(/\s+/);
      const at = absolute(reference, base);
      const inlined = at === undefined ? undefined : sources.resource(at);
      return [inlined ?? reference, ...descriptors].join(' ');
    })
    .join(', ');
}

/** Attributes that name a file, by element. */
const FILE_ATTRIBUTES: Record<string, string[]> = {
  img: ['src'],
  source: ['src'],
  audio: ['src'],
  video: ['src', 'poster'],
  track: ['src'],
  input: ['src'],
  embed: ['src'],
  object: ['data'],
  image: ['href', 'xlink:href'],
  use: ['href', 'xlink:href'],
  feimage: ['href', 'xlink:href'],
};

/** A start tag rewritten, or replaced with an element of its own (a script or a stylesheet). raw: its own text. */
function rewriteTag(tag: Tag, raw: string, text: string | undefined, base: string, sources: HtmlSources) {
  const attributes = tag.attributes.map((item) => {
    if (item.name === 'style' && item.value !== undefined) {
      const styled = sources.style(item.value);
      return styled === item.value ? item : attribute('style', styled);
    }
    if (item.name === 'srcset' && item.value !== undefined && (tag.name === 'img' || tag.name === 'source'))
      return attribute('srcset', rewriteSrcset(item.value, base, sources));
    if (!FILE_ATTRIBUTES[tag.name]?.includes(item.name)) return item;
    const at = absolute(item.value, base);
    const inlined = at === undefined ? undefined : sources.resource(at);
    return inlined === undefined ? item : attribute(item.name, inlined);
  });
  const without = (...names: string[]) => attributes.filter((item) => !names.includes(item.name));
  if (tag.name === 'base') return '';
  if (tag.name === 'meta' && (get(tag, 'http-equiv') ?? '').trim().toLowerCase() === 'content-security-policy')
    return '';
  if (tag.name === 'script') {
    const type = (get(tag, 'type') ?? '').trim().toLowerCase();
    const module = type === 'module';
    const src = absolute(get(tag, 'src'), base);
    if (src !== undefined && module && sources.module(src))
      return (
        serialize('script', without('src', 'integrity', 'crossorigin', 'defer')) +
        'import ' +
        JSON.stringify(src) +
        ';</script>'
      );
    if (src !== undefined && !module) {
      const inlined = sources.resource(src);
      if (inlined !== undefined)
        return (
          serialize('script', [...without('src', 'integrity', 'crossorigin'), attribute('src', inlined)]) + '</script>'
        );
    }
    const body = module && text !== undefined && src === undefined ? sources.inlineModule(text) : text;
    return serialize('script', attributes) + rawSafe(body ?? '', 'script') + '</script>';
  }
  if (tag.name === 'style')
    return serialize('style', attributes) + rawSafe(sources.style(text ?? ''), 'style') + '</style>';
  if (tag.name === 'link') {
    const rel = (get(tag, 'rel') ?? '').toLowerCase().split(/\s+/);
    const href = absolute(get(tag, 'href'), base);
    if (href === undefined) return serialize('link', attributes, tag.selfClosing);
    // The import map holds every module, and a preload of one of the game's files would only go to the network.
    if (
      rel.includes('modulepreload') ||
      rel.includes('preload') ||
      rel.includes('prefetch') ||
      rel.includes('manifest')
    )
      return '';
    if (rel.includes('stylesheet')) {
      const sheet = sources.stylesheet(href);
      if (sheet === undefined) return serialize('link', attributes, tag.selfClosing);
      const kept = attributes.filter((item) => item.name === 'media' || item.name === 'id' || item.name === 'title');
      return (
        serialize('style', [...kept, attribute('data-href', get(tag, 'href') ?? '')]) +
        rawSafe(sheet, 'style') +
        '</style>'
      );
    }
    const inlined = sources.resource(href);
    return serialize(
      'link',
      inlined === undefined ? attributes : [...without('href'), attribute('href', inlined)],
      tag.selfClosing,
    );
  }
  return attributes.every((item, index) => item === tag.attributes[index])
    ? raw
    : serialize(tag.name, attributes, tag.selfClosing);
}

/** The page with its references rewritten by sources; base is the address of the game's folder, its own place. */
export function rewriteHtml(html: string, base: string, sources: HtmlSources) {
  const lower = html.toLowerCase();
  let out = '';
  let index = 0;
  while (index < html.length) {
    const open = html.indexOf('<', index);
    if (open < 0) break;
    out += html.slice(index, open);
    if (html.startsWith('<!--', open)) {
      const close = html.indexOf('-->', open + 4);
      const end = close < 0 ? html.length : close + 3;
      out += html.slice(open, end);
      index = end;
      continue;
    }
    const read = /[A-Za-z]/.test(html[open + 1] ?? '') ? readTag(html, open) : undefined;
    if (!read) {
      // An end tag, a doctype or a lone '<': as it is.
      const close = /[!/?]/.test(html[open + 1] ?? '') ? html.indexOf('>', open) : -1;
      const end = close < 0 ? open + 1 : close + 1;
      out += html.slice(open, end);
      index = end;
      continue;
    }
    const { tag, end } = read;
    const raw = html.slice(open, end);
    if (RAW_TEXT.has(tag.name) && !tag.selfClosing) {
      const closeAt = lower.indexOf('</' + tag.name, end);
      const textEnd = closeAt < 0 ? html.length : closeAt;
      const closeEnd = closeAt < 0 ? html.length : html.indexOf('>', closeAt) + 1 || html.length;
      const text = html.slice(end, textEnd);
      if (tag.name === 'script' || tag.name === 'style') out += rewriteTag(tag, raw, text, base, sources);
      else out += raw + text + html.slice(textEnd, closeEnd);
      index = closeEnd;
      continue;
    }
    out += rewriteTag(tag, raw, undefined, base, sources);
    index = end;
  }
  return out + html.slice(index);
}

/** Every address the page refers to as it is parsed: files, stylesheets and module scripts, absolute; and the text of
 *  its inline module scripts. */
export function htmlReferences(html: string, base: string) {
  const files = new Set<string>();
  const stylesheets = new Set<string>();
  const modules = new Set<string>();
  const inline: string[] = [];
  rewriteHtml(html, base, {
    resource: (url) => void files.add(url),
    stylesheet: (url) => void stylesheets.add(url),
    module: (url) => {
      modules.add(url);
      return true;
    },
    inlineModule: (text) => {
      inline.push(text);
      return text;
    },
    style: (text) => {
      const found = cssReferences(text, base);
      for (const url of found.urls) files.add(url);
      for (const url of found.imports) stylesheets.add(url);
      return text;
    },
  });
  return { files: [...files], stylesheets: [...stylesheets], modules: [...modules], inline };
}
