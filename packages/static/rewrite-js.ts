// A game's modules in the static player's frame (frame-document.ts): every module is a data: URL there, and a data: URL
// is no base for a relative address, so each module's own import specifiers are made absolute first. A specifier the
// browser would resolve against the module's address (./, ../, /) becomes that address resolved against the module's
// place in the game's folder; a bare one ('three', 'three/addons/…') becomes the address the static player keeps it at.
// The frame's import map then maps each of those addresses to its module's data: URL. import.meta.url becomes the
// module's place too, so new URL('./x.png', import.meta.url) names a file of the game, which the frame's file shim
// (packages/web/frame-files.ts) hands over.
//
// Specifiers are found by their shape, not by parsing the module: `from '…'`, `import '…'` and `import('…')` with a
// literal. A string that merely looks so (in a comment, in a text) is rewritten too, which changes nothing a game reads.

/** Where a specifier goes: an absolute URL, or none for one the module keeps as it is. */
export type Resolve = (specifier: string, from: string) => string | undefined;

const STATIC = /(\bfrom\s*|\bimport\s*)(["'])([^"'\n]*)\2/g;
const DYNAMIC = /(\bimport\s*\(\s*)(["'`])([^"'`\n$]*)\2(\s*[,)])/g;
const META = /\bimport\.meta\.url\b/g;

/** Whether a specifier is one the browser resolves against the module's own address. */
const isRelative = (specifier: string) =>
  specifier.startsWith('./') ||
  specifier.startsWith('../') ||
  (specifier.startsWith('/') && !specifier.startsWith('//'));

/** Every import specifier written as a literal in source: static imports, re-exports and dynamic imports. */
export function moduleSpecifiers(source: string) {
  const found: string[] = [];
  for (const match of source.matchAll(STATIC)) found.push(match[3] ?? '');
  for (const match of source.matchAll(DYNAMIC)) found.push(match[3] ?? '');
  return found.filter((specifier) => specifier.length > 0);
}

/** The module at url with its specifiers absolute (deps: each address it now imports) and import.meta.url its place. */
export function rewriteModule(source: string, url: string, resolve: Resolve) {
  const deps = new Set<string>();
  const swap = (specifier: string) => {
    const to = resolve(specifier, url);
    if (to === undefined) return specifier;
    deps.add(to);
    return to;
  };
  const rewritten = source
    .replace(STATIC, (_all, before: string, quote: string, specifier: string) =>
      specifier ? before + quote + swap(specifier) + quote : _all,
    )
    .replace(DYNAMIC, (_all, before: string, quote: string, specifier: string, after: string) =>
      specifier ? before + quote + swap(specifier) + quote + after : _all,
    )
    .replace(META, JSON.stringify(url));
  return { source: rewritten, deps: [...deps] };
}

/** Resolves specifiers for the static player: relative ones against the module's address, 'three' and
 *  'three/addons/…' to the static player's runtime folder, other bare ones not at all (the import map has none). */
export function runtimeResolver(runtime: string): Resolve {
  return (specifier, from) => {
    if (isRelative(specifier)) {
      try {
        return new URL(specifier, from).href;
      } catch {
        return undefined;
      }
    }
    if (specifier === 'three') return runtime + 'three.module.js';
    if (specifier.startsWith('three/addons/') && !specifier.includes('..')) return runtime + specifier;
    return undefined;
  };
}
