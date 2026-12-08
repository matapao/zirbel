// A game heard only when the page says so: on a split screen every pane is a game's own frame, and only one is heard.
// Before the game's own scripts run, every AudioContext's destination becomes a gain in front of the real one (a node
// like any other, which the game connects to as it would), silent while the game isn't heard, and every audio and video
// element stays muted while it isn't, set in the page or added as it runs; heard again, each is as the game set it. In
// the frame (game-sdk.ts), so within what it needs of a browser: Chromium 89, Safari 16.4.

/** The browser's own accessors of a prototype's property, on an object of their own, read and set for a receiver. */
function original(prototype: object, name: string) {
  const descriptor = Object.getOwnPropertyDescriptor(prototype, name);
  if (!descriptor?.get) return undefined;
  const kept = Object.defineProperty({}, name, descriptor);
  return {
    get: (receiver: object): unknown => Reflect.get(kept, name, receiver),
    set: (receiver: object, value: unknown) => Reflect.set(kept, name, value, receiver),
  };
}

/** Elements a game made and may drop: held weakly, and the dropped ones forgotten now and then. */
function weakSet<T extends object>() {
  const refs = new Set<WeakRef<T>>();
  const known = new WeakSet<T>();
  return {
    add(item: T) {
      if (known.has(item)) return;
      known.add(item);
      refs.add(new WeakRef(item));
      if (refs.size % 256 === 0) for (const ref of refs) if (!ref.deref()) refs.delete(ref);
    },
    *[Symbol.iterator]() {
      for (const ref of refs) {
        const item = ref.deref();
        if (item) yield item;
        else refs.delete(ref);
      }
    },
  };
}

/** Takes this frame's Web Audio and media elements in hand from now on, heard or not; hear() switches them. */
export function quietSound(heard: boolean) {
  let on = heard;
  const scope = globalThis as {
    AudioContext?: typeof AudioContext;
    BaseAudioContext?: typeof BaseAudioContext;
    HTMLMediaElement?: typeof HTMLMediaElement;
  };
  const gains = new Set<GainNode>();
  const Context = scope.AudioContext;
  const Base = scope.BaseAudioContext ?? Context;
  const destination = Base && original(Base.prototype, 'destination');
  if (Context && Base && destination) {
    const silent = new WeakMap<object, GainNode>();
    Object.defineProperty(Base.prototype, 'destination', {
      configurable: true,
      get(this: BaseAudioContext) {
        const real = destination.get(this) as AudioDestinationNode;
        // An offline context renders for the game to read, never to the speakers: it keeps its own.
        if (!(this instanceof Context)) return real;
        let gain = silent.get(this);
        if (!gain) {
          gain = this.createGain();
          gain.gain.value = on ? 1 : 0;
          gain.connect(real);
          silent.set(this, gain);
          gains.add(gain);
        }
        return gain;
      },
    });
  }
  const Media = scope.HTMLMediaElement;
  const muted = Media && original(Media.prototype, 'muted');
  /** Each element seen, and whether the game wants it muted (as it was, until the game set it). */
  const elements = weakSet<HTMLMediaElement>();
  const wanted = new WeakMap<object, boolean>();
  const seen = (element: HTMLMediaElement) => {
    if (!muted || wanted.has(element)) return;
    wanted.set(element, Boolean(muted.get(element)));
    elements.add(element);
  };
  const quiet = (element: EventTarget | null) => {
    if (!Media || !muted || !(element instanceof Media)) return;
    seen(element);
    if (!on && !muted.get(element)) muted.set(element, true);
  };
  const hear = (next: boolean) => {
    on = next;
    for (const gain of gains) gain.gain.value = on ? 1 : 0;
    if (muted) for (const element of elements) muted.set(element, !on || (wanted.get(element) ?? false));
  };
  if (!Media || !muted) return { hear };
  // muted reads as the game set it, and is true underneath while the game isn't heard.
  Object.defineProperty(Media.prototype, 'muted', {
    configurable: true,
    get(this: HTMLMediaElement) {
      return wanted.get(this) ?? muted.get(this);
    },
    set(this: HTMLMediaElement, value: unknown) {
      seen(this);
      wanted.set(this, Boolean(value));
      muted.set(this, !on || Boolean(value));
    },
  });
  const play: unknown = Reflect.get(Media.prototype, 'play');
  if (typeof play === 'function')
    Object.defineProperty(Media.prototype, 'play', {
      configurable: true,
      writable: true,
      value(this: HTMLMediaElement) {
        quiet(this);
        return Reflect.apply<HTMLMediaElement, [], Promise<void>>(play as () => Promise<void>, this, []);
      },
    });
  // An element that plays by itself (autoplay), or that the game unmuted in some other way, is quiet as it starts.
  for (const kind of ['play', 'playing', 'volumechange']) addEventListener(kind, (event) => quiet(event.target), true);
  return { hear };
}
