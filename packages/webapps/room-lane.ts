// A space's binary lane over a room: each message one binary frame of the room's, [channel][to][flags][bytes]. A
// stream's messages are droppable: not sent while this socket is behind, nor passed to a reader that is. Reliable ones
// wait in order while the room is out of reach or its encryption queue is busy.
import { checkBinaryTo, checkChannel, toBytes } from '../runtime/spaces/checks.ts';
import { Emitter } from '../runtime/spaces/emitter.ts';
import { SpaceError } from '../runtime/spaces/rpc.ts';
import type { BinaryLane, BinaryListener, BinaryStats, BinaryTo, Bytes } from '../runtime/spaces/types.ts';
import type { Rooms, To } from './rooms.ts';

// The WebApps frame limit and its client's outbound queue limits, including headers and seals.
export const MAX_FRAME = 5 << 20;
export const MAX_WRITES = 2048;
const MAX_QUEUED = 16 << 20;

export class RoomLane implements BinaryLane {
  readonly stats: BinaryStats = { framesIn: 0, framesOut: 0, bytesIn: 0, bytesOut: 0, dropped: 0 };
  readonly #rooms: Rooms;
  readonly #max: number;
  readonly #events = new Emitter<{ message: BinaryListener }>();
  readonly #waiting: { to: To; channel: number; bytes: Uint8Array; size: number }[] = [];
  #queued = 0;
  #retry: ReturnType<typeof setTimeout> | undefined;
  #online = true;
  #ended = false;

  constructor(rooms: Rooms, max: number) {
    this.#rooms = rooms;
    this.#max = max;
    rooms.on('bytes', (e) => {
      this.stats.framesIn++;
      this.stats.bytesIn += e.bytes.length;
      this.#events.emit('message', e.from, e.channel, e.bytes.slice(), !e.droppable);
    });
  }

  send(to: BinaryTo, channel: number, bytes: Bytes): void {
    if (this.#ended) throw new SpaceError('ended', 'Spaces: this space has ended.');
    if (to === 'rules') return;
    checkBinaryTo(to);
    checkChannel(channel);
    const b = this.#bytes(bytes);
    if (this.#online && !this.#waiting.length && this.#out(to, channel, b, false)) return;
    const size = b.length + (MAX_FRAME - this.#max);
    if (this.#waiting.length >= MAX_WRITES || this.#queued + size > MAX_QUEUED)
      throw new SpaceError('unavailable', 'Spaces: too many binary messages are waiting.');
    this.#waiting.push({ to, channel, bytes: b.slice(), size });
    this.#queued += size;
    this.#later();
  }

  stream(to: BinaryTo, channel: number, bytes: Bytes): void {
    if (to === 'rules' || !this.#online || this.#waiting.length || !this.#out(to, channel, this.#bytes(bytes), true))
      this.stats.dropped++;
  }

  flush(): void {
    clearTimeout(this.#retry);
    this.#retry = undefined;
    if (!this.#online) return;
    while (this.#waiting[0]) {
      const m = this.#waiting[0];
      if (!this.#out(m.to, m.channel, m.bytes, false)) return this.#later();
      this.#waiting.shift();
      this.#queued -= m.size;
    }
  }

  // sendBytes has no drain event. Retry once per frame only while a connected room is busy.
  #later(): void {
    if (this.#online) this.#retry ??= setTimeout(() => this.flush(), 16);
  }

  on(event: 'message', listener: BinaryListener): () => void {
    return this.#events.on(event, listener);
  }

  /** The room went out of reach, or this page is back in it: what waited goes. */
  online(on: boolean): void {
    this.#online = on && !this.#ended;
    this.flush();
  }

  end(): void {
    this.#ended = true;
    this.online(false);
    this.#waiting.length = 0;
    this.#queued = 0;
    this.#events.clear();
  }

  #bytes(bytes: Bytes): Uint8Array {
    const b = toBytes(bytes);
    if (b.length > this.#max) throw new RangeError('Spaces: the binary message is too large.');
    return b;
  }

  #out(to: To, channel: number, bytes: Uint8Array, droppable: boolean): boolean {
    if (!this.#rooms.sendBytes(bytes, { to, channel, droppable })) return false;
    this.stats.framesOut++;
    this.stats.bytesOut += bytes.length;
    return true;
  }
}
