// A game heard nowhere: on a split screen every pane is the game's own frame, and only P1's is heard. Before the game's
// own scripts run, every AudioContext's destination becomes a silent gain in front of the real one (a node like any
// other, which the game connects to as it would), and every audio and video element stays muted, set in the page or
// added as it runs. In the frame (game-sdk.ts), so within what it needs of a browser: Chromium 89, Safari 16.4.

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

/** Mutes this frame's Web Audio and media elements from now on. */
export function muteSound() {
  const scope = globalThis as {
    AudioContext?: typeof AudioContext;
    BaseAudioContext?: typeof BaseAudioContext;
    HTMLMediaElement?: typeof HTMLMediaElement;
  };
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
          gain.gain.value = 0;
          gain.connect(real);
          silent.set(this, gain);
        }
        return gain;
      },
    });
  }
  const Media = scope.HTMLMediaElement;
  const muted = Media && original(Media.prototype, 'muted');
  if (!Media || !muted) return;
  // muted reads as the game set it, and stays true underneath.
  const wanted = new WeakMap<object, boolean>();
  Object.defineProperty(Media.prototype, 'muted', {
    configurable: true,
    get(this: HTMLMediaElement) {
      return wanted.get(this) ?? muted.get(this);
    },
    set(this: HTMLMediaElement, value: unknown) {
      wanted.set(this, Boolean(value));
      muted.set(this, true);
    },
  });
  const quiet = (element: EventTarget | null) => {
    if (element instanceof Media && !muted.get(element)) muted.set(element, true);
  };
  const play: unknown = Reflect.get(Media.prototype, 'play');
  if (typeof play !== 'function') return;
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
}
