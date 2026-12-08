// In a game's frame on the static player (packages/static/frame-document.ts), which has no network: the game's files by
// their addresses, as a game reads them from its folder by relative paths. The page around the frame put what the
// game's page names as it is parsed into the document already, and every module into its import map; anything else the
// game asks for (fetch, XMLHttpRequest, an element's src or href, new Audio, new Worker) under its folder's address
// (the document's <base>) or the runtime's (three.js's addons and their decoders) comes from the page over the SDK's
// port, once, and is kept: fetch and XMLHttpRequest answer with its bytes, and an element gets a blob: URL of them, as
// soon as they are here. A module the import map holds is its data: URL at once, for a script, a preload or a worker.
// What isn't one of these goes on as it would, and the frame's policy refuses it. Runs before the game's own scripts,
// in browsers as old as the frame needs (Chromium 89).

export type FileAnswer = { bytes: ArrayBuffer; type: string };
/** Asks the page for one file: of the game's folder, or of the runtime. */
export type AskFile = (kind: 'game' | 'runtime', path: string) => Promise<FileAnswer>;
export type FilesConfig = { base: string; runtime: string; files: string[] };

type Place = { kind: 'game' | 'runtime'; path: string; key: string; href: string };
// The browser's own methods and accessors, kept to call with each object as its this.
type Open = (this: XMLHttpRequest, method: string, url: string | URL, ...rest: unknown[]) => void;
type Send = (this: XMLHttpRequest, body?: Document | XMLHttpRequestBodyInit | null) => void;
type SetAttribute = (this: Element, name: string, value: string) => void;
type Accessor = { get?: (this: object) => unknown; set?: (this: object, value: unknown) => void; enumerable?: boolean };
/** A runtime file the frame may ask for: one of three.js's addons (three.js itself is in the frame's import map). */
export const RUNTIME_PATH = /^three\/addons\/(?:[A-Za-z0-9_-][A-Za-z0-9._-]*\/)*[A-Za-z0-9_-][A-Za-z0-9._-]*$/;

/** The document's settings for the shim, from #zirbel-files, and its import map's modules; none outside the static
 *  player. */
export function filesConfig(): { config: FilesConfig; modules: Record<string, string> } | undefined {
  try {
    const value = JSON.parse(document.getElementById('zirbel-files')?.textContent ?? 'null') as Partial<FilesConfig>;
    if (!value || typeof value.base !== 'string' || typeof value.runtime !== 'string' || !Array.isArray(value.files))
      return undefined;
    const map = JSON.parse(document.querySelector('script[type="importmap"]')?.textContent ?? '{}') as {
      imports?: Record<string, string>;
    };
    const files = value.files.filter((path): path is string => typeof path === 'string');
    return { config: { base: value.base, runtime: value.runtime, files }, modules: map.imports ?? {} };
  } catch {
    return undefined;
  }
}

/** A data: URL's bytes and type. */
function fromDataUrl(url: string) {
  const comma = url.indexOf(',');
  const head = url.slice(5, comma);
  const text = head.endsWith(';base64') ? atob(url.slice(comma + 1)) : decodeURIComponent(url.slice(comma + 1));
  const bytes = new Uint8Array(text.length);
  for (let index = 0; index < text.length; index++) bytes[index] = text.charCodeAt(index);
  return new Blob([bytes], { type: head.replace(/;base64$/, '') });
}

/** Installs the shim in this frame. */
export function serveFiles(config: FilesConfig, modules: Readonly<Record<string, string>>, ask: AskFile) {
  const files = new Set(config.files);
  const own = (table: Readonly<Record<string, string>>, key: string) =>
    Object.prototype.hasOwnProperty.call(table, key) ? table[key] : undefined;

  /** Where an address leads: one of the game's files, a runtime file, or none of them. */
  function locate(value: unknown): Place | undefined {
    if (typeof value !== 'string' && !(value instanceof URL)) return undefined;
    let url: URL;
    try {
      url = new URL(String(value), document.baseURI);
    } catch {
      return undefined;
    }
    const key = url.origin + url.pathname;
    let path: string;
    try {
      path = decodeURIComponent(key.slice(key.startsWith(config.base) ? config.base.length : config.runtime.length));
    } catch {
      return undefined;
    }
    if (key.startsWith(config.base) && files.has(path)) return { kind: 'game', path, key, href: url.href };
    if (key.startsWith(config.runtime) && RUNTIME_PATH.test(path) && !path.includes('..'))
      return { kind: 'runtime', path, key, href: url.href };
    return undefined;
  }

  const loading = new Map<string, Promise<FileAnswer>>();
  function load(place: Place) {
    let answer = loading.get(place.key);
    if (!answer) {
      answer = ask(place.kind, place.path);
      loading.set(place.key, answer);
      answer.catch(() => loading.delete(place.key));
    }
    return answer;
  }
  const blobs = new Map<string, Promise<string>>();
  function blobUrl(place: Place) {
    const module = own(modules, place.key);
    if (module !== undefined) return Promise.resolve(module);
    let url = blobs.get(place.key);
    if (!url) {
      url = load(place).then(({ bytes, type }) => URL.createObjectURL(new Blob([bytes], { type })));
      blobs.set(place.key, url);
      url.catch(() => blobs.delete(place.key));
    }
    return url;
  }

  const realFetch = window.fetch;
  window.fetch = function fetch(input: RequestInfo | URL, init?: RequestInit) {
    const place = locate(typeof Request === 'function' && input instanceof Request ? input.url : input);
    if (!place) return realFetch.call(window, input, init);
    return load(place).then(
      ({ bytes, type }) => new Response(bytes.slice(0), { status: 200, headers: { 'content-type': type } }),
    );
  };

  // An XMLHttpRequest opens at once (its headers may be set before send), and on send opens again on the file's blob:
  // URL. A synchronous one goes on as it would.
  const request = XMLHttpRequest.prototype;
  const open: Open = Reflect.get(request, 'open');
  const send: Send = Reflect.get(request, 'send');
  const asked = new WeakMap<XMLHttpRequest, { method: string; place: Place }>();
  const opening: Open = function (this: XMLHttpRequest, method: string, url: string | URL, ...rest: unknown[]) {
    const place = locate(url);
    if (place && rest[0] !== false) {
      asked.set(this, { method, place });
      open.call(this, method, 'data:,', true);
      return;
    }
    asked.delete(this);
    open.call(this, method, url, ...rest);
  };
  Reflect.set(request, 'open', opening);
  request.send = function (this: XMLHttpRequest, body?: Document | XMLHttpRequestBodyInit | null) {
    const waiting = asked.get(this);
    if (!waiting) {
      send.call(this, body);
      return;
    }
    asked.delete(this);
    const responseType = this.responseType;
    blobUrl(waiting.place).then(
      (url) => {
        open.call(this, waiting.method, url, true);
        this.responseType = responseType;
        send.call(this);
      },
      () => {
        open.call(this, waiting.method, waiting.place.href, true);
        send.call(this);
      },
    );
  };

  // Elements: what a game sets is its address, which the element shows; the element loads the file's blob: URL.
  const shown = new WeakMap<object, Record<string, string>>();
  const patched: [{ prototype: object }, string][] = [
    [HTMLImageElement, 'src'],
    [HTMLMediaElement, 'src'],
    [HTMLSourceElement, 'src'],
    [HTMLScriptElement, 'src'],
    [HTMLLinkElement, 'href'],
    [HTMLVideoElement, 'poster'],
    [HTMLTrackElement, 'src'],
  ];
  for (const [element, name] of patched) {
    const property: Accessor | undefined = Object.getOwnPropertyDescriptor(element.prototype, name);
    const get = property?.get;
    const set = property?.set;
    if (!get || !set) continue;
    Object.defineProperty(element.prototype, name, {
      configurable: true,
      enumerable: property.enumerable ?? true,
      get(this: object) {
        return shown.get(this)?.[name] ?? get.call(this);
      },
      set(this: object, value: unknown) {
        const place = locate(value);
        const own = shown.get(this) ?? {};
        if (!place) {
          delete own[name];
          set.call(this, value);
          return;
        }
        own[name] = place.href;
        shown.set(this, own);
        const still = () => shown.get(this)?.[name] === place.href;
        const module = Object.prototype.hasOwnProperty.call(modules, place.key) ? modules[place.key] : undefined;
        if (module !== undefined) {
          set.call(this, module);
          return;
        }
        blobUrl(place).then(
          (url) => {
            if (still()) set.call(this, url);
          },
          () => {
            if (still()) set.call(this, place.href);
          },
        );
      },
    });
  }
  const setAttribute: SetAttribute = Reflect.get(Element.prototype, 'setAttribute');
  Element.prototype.setAttribute = function (this: Element, name: string, value: string) {
    const lower = String(name).toLowerCase();
    if (
      locate(value) &&
      patched.some(
        ([element, property]) => property === lower && this instanceof (element as unknown as typeof Element),
      )
    ) {
      Reflect.set(this, lower, value);
      return;
    }
    setAttribute.call(this, name, value);
  };

  const RealAudio = window.Audio;
  const Audio = function Audio(src?: string) {
    const audio = new RealAudio();
    if (src !== undefined) audio.src = src;
    return audio;
  };
  Audio.prototype = RealAudio.prototype;
  window.Audio = Audio as unknown as typeof window.Audio;

  // A worker from one of the game's modules: its data: URL as a blob:, which the policy allows for workers.
  const RealWorker = window.Worker;
  if (typeof RealWorker === 'function') {
    const Worker = function Worker(url: string | URL, options?: WorkerOptions) {
      const place = locate(url);
      const module = place ? own(modules, place.key) : undefined;
      return new RealWorker(module === undefined ? url : URL.createObjectURL(fromDataUrl(module)), options);
    };
    Worker.prototype = RealWorker.prototype;
    window.Worker = Worker as unknown as typeof window.Worker;
  }
}
