// A game's stylesheets in the static player's frame: their url(…) and @import name files beside them, which the frame
// can't load by address (it has no network), so each becomes the data: URL of that file, and an imported stylesheet the
// data: URL of its own rewritten text. What isn't one of the game's files (data:, blob:, #fragments, other places) stays.

/** What a stylesheet's references become: a file's data: URL, a stylesheet's rewritten text; none where it isn't one. */
export type CssSources = {
  resource(url: string): string | undefined;
  stylesheet(url: string): string | undefined;
};

const URL_REF = /url\(\s*(["']?)([^"')]*?)\1\s*\)/gi;
const IMPORT = /@import\s+(["'])([^"']+)\1/gi;

/** A reference as an absolute address against base; none for one that names no file (data:, blob:, about:,
 *  javascript:, mailto:, a #fragment) or no address at all. The page's references too (rewrite-html.ts). */
export const absolute = (reference: string | undefined, base: string) => {
  const trimmed = reference?.trim();
  if (!trimmed || /^(?:data|blob|about|javascript|mailto):/i.test(trimmed) || trimmed.startsWith('#')) return undefined;
  try {
    return new URL(trimmed, base).href;
  } catch {
    return undefined;
  }
};

/** Every address a stylesheet at base refers to: its files (url) and the stylesheets it imports. */
export function cssReferences(text: string, base: string) {
  const urls: string[] = [];
  const imports: string[] = [];
  for (const match of text.matchAll(IMPORT)) {
    const at = absolute(match[2] ?? '', base);
    if (at) imports.push(at);
  }
  for (const match of text.matchAll(URL_REF)) {
    const at = absolute(match[2] ?? '', base);
    if (at) (/\.css(?:[?#]|$)/i.test(at) ? imports : urls).push(at);
  }
  return { urls, imports };
}

/** text with its references inlined, as far as sources has them. */
export function rewriteCss(text: string, base: string, sources: CssSources) {
  const css = (at: string) => {
    const sheet = sources.stylesheet(at);
    return sheet === undefined ? undefined : 'data:text/css;charset=utf-8,' + encodeURIComponent(sheet);
  };
  return text
    .replace(IMPORT, (all, _quote: string, reference: string) => {
      const at = absolute(reference, base);
      const inlined = at === undefined ? undefined : css(at);
      return inlined === undefined ? all : '@import url("' + inlined + '")';
    })
    .replace(URL_REF, (all, _quote: string, reference: string) => {
      const at = absolute(reference, base);
      if (at === undefined) return all;
      const inlined = /\.css(?:[?#]|$)/i.test(at) ? css(at) : sources.resource(at);
      return inlined === undefined ? all : 'url("' + inlined + '")';
    });
}
