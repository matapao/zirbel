// What a guest's page needs of a browser that older phones, tablets and TVs lack: imported first by every page and
// module a guest's browser loads, so an old device that still has a browser and a network can join. Each piece is
// put in only where the browser has none of its own. The oldest browsers it is for are those of iOS 12, Chrome 79
// and Firefox 68; the build gives their syntax (es2017).

type Loose = Record<string, unknown>;

function define(on: object, name: string, value: unknown): void {
  if (!(name in on)) Object.defineProperty(on, name, { value, writable: true, configurable: true });
}

/** Puts in what the window w lacks. */
function legacy(w: Window & typeof globalThis): void {
  const g = w as unknown as Loose;
  if (!('globalThis' in w)) g.globalThis = w;

  define(w, 'queueMicrotask', (task: () => void) => {
    w.Promise.resolve()
      .then(task)
      .catch((error: unknown) =>
        w.setTimeout(() => {
          throw error;
        }),
      );
  });

  define(w.Object, 'entries', (object: Loose) => Object.keys(object).map((key) => [key, object[key]]));
  define(w.Object, 'values', (object: Loose) => Object.keys(object).map((key) => object[key]));
  define(w.Object, 'fromEntries', (entries: Iterable<readonly [PropertyKey, unknown]>) => {
    const out: Record<PropertyKey, unknown> = {};
    for (const [key, value] of entries) out[key] = value;
    return out;
  });
  define(w.Object, 'hasOwn', (object: object, key: PropertyKey) => Object.prototype.hasOwnProperty.call(object, key));

  define(w.Array.prototype, 'at', function at(this: unknown[], index: number) {
    const i = Math.trunc(index) || 0;
    return this[i < 0 ? this.length + i : i];
  });

  if (typeof w.Element === 'function') {
    define(w.Element.prototype, 'append', function append(this: Element, ...nodes: (Node | string)[]) {
      for (const node of nodes) this.appendChild(typeof node === 'string' ? w.document.createTextNode(node) : node);
    });
    define(
      w.Element.prototype,
      'replaceChildren',
      function replaceChildren(this: Element, ...nodes: (Node | string)[]) {
        while (this.lastChild) this.removeChild(this.lastChild);
        this.append(...nodes);
      },
    );
  }

  const cryptoObject = g.crypto as (Crypto & Loose) | undefined;
  if (cryptoObject && typeof cryptoObject.getRandomValues === 'function') {
    // Also where the browser has one only for https: a guest on the network comes over plain http.
    define(cryptoObject, 'randomUUID', () => {
      const b = cryptoObject.getRandomValues(new Uint8Array(16));
      b[6] = (b[6]! & 0x0f) | 0x40;
      b[8] = (b[8]! & 0x3f) | 0x80;
      const hex = Array.from(b, (x) => (x + 256).toString(16).slice(1)).join('');
      return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    });
  }

  if (typeof g.AbortController !== 'function') {
    g.AbortController = class AbortController {
      readonly signal = new Signal();
      abort(reason: unknown = new Error('aborted')): void {
        this.signal.abort(reason);
      }
    };
  }

  // A listener added with a signal goes when it aborts: browsers before 2021 take the option and ignore it.
  if (typeof w.EventTarget === 'function') {
    let signals = false;
    try {
      const probe = {
        get signal() {
          signals = true;
          return undefined;
        },
      };
      w.document.createElement('i').addEventListener('x', () => undefined, probe as unknown as AddEventListenerOptions);
    } catch {
      // an old browser that reads no options object at all: it has no signal either
    }
    if (!signals) {
      // oxlint-disable-next-line typescript/unbound-method -- kept to be called with each target as this, below
      const add = w.EventTarget.prototype.addEventListener;
      w.EventTarget.prototype.addEventListener = function addEventListener(
        this: EventTarget,
        type: string,
        listener: EventListenerOrEventListenerObject | null,
        options?: boolean | AddEventListenerOptions,
      ) {
        const signal = typeof options === 'object' && options !== null ? options.signal : undefined;
        if (signal?.aborted) return;
        add.call(this, type, listener, options);
        if (signal && listener) {
          signal.addEventListener('abort', () => this.removeEventListener(type, listener, options), { once: true });
        }
      };
    }
  }
}

/** An AbortSignal for a browser that has none: what the pages use of one (aborted, its abort event). */
class Signal {
  aborted = false;
  reason: unknown = undefined;
  onabort: ((event: { type: string }) => void) | null = null;
  readonly #listeners = new Set<(event: { type: string }) => void>();
  addEventListener(type: string, fn: (event: { type: string }) => void): void {
    if (type === 'abort') this.#listeners.add(fn);
  }
  removeEventListener(type: string, fn: (event: { type: string }) => void): void {
    if (type === 'abort') this.#listeners.delete(fn);
  }
  throwIfAborted(): void {
    if (this.aborted) throw this.reason;
  }
  abort(reason: unknown): void {
    if (this.aborted) return;
    this.aborted = true;
    this.reason = reason;
    const event = { type: 'abort' };
    this.onabort?.(event);
    for (const fn of Array.from(this.#listeners)) fn(event);
    this.#listeners.clear();
  }
}

legacy((typeof globalThis === 'object' ? globalThis : self) as Window & typeof globalThis);
