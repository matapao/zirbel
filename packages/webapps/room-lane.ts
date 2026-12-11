// A space's binary lane over a room: each message one binary frame of the room's, [channel][to][flags][bytes]. A
// stream's messages are droppable: not sent while this socket is behind, nor passed to a reader that is. Reliable ones
// wait while the room is out of reach, all of them, and go once this page is back in it.
import { Emitter } from '../../deps/skalet/web/spaces/emitter.ts';
import type { BinaryLane, BinaryListener, BinaryStats, BinaryTo, Bytes } from '../../deps/skalet/web/spaces/types.ts';
import type { Rooms, To } from './rooms.ts';

const bytesOf = (b: Bytes): Uint8Array =>
  b instanceof ArrayBuffer ? new Uint8Array(b) : new Uint8Array(b.buffer, b.byteOffset, b.byteLength);

export class RoomLane implements BinaryLane {
  readonly stats: BinaryStats = { framesIn: 0, framesOut: 0, bytesIn: 0, bytesOut: 0, dropped: 0 };
  readonly #rooms: Rooms;
  readonly #events = new Emitter<{ message: BinaryListener }>();
  #waiting: { to: To; channel: number; bytes: Uint8Array }[] = [];
  #online = true;

  constructor(rooms: Rooms) {
    this.#rooms = rooms;
    rooms.on('bytes', (e) => {
      this.stats.framesIn++;
      this.stats.bytesIn += e.bytes.length;
      this.#events.emit('message', e.from, e.channel, e.bytes.slice(), !e.droppable);
    });
  }

  send(to: BinaryTo, channel: number, bytes: Bytes): void {
    if (to === 'rules') return;
    const b = bytesOf(bytes);
    if (this.#online && this.#out(to, channel, b, false)) return;
    this.#waiting.push({ to, channel, bytes: b.slice() });
  }

  stream(to: BinaryTo, channel: number, bytes: Bytes): void {
    if (to === 'rules' || !this.#online || !this.#out(to, channel, bytesOf(bytes), true)) this.stats.dropped++;
  }

  flush(): void {
    // each message leaves as it is sent
  }

  on(event: 'message', listener: BinaryListener): () => void {
    return this.#events.on(event, listener);
  }

  /** The room went out of reach, or this page is back in it: what waited goes. */
  online(on: boolean): void {
    this.#online = on;
    if (!on) return;
    const waiting = this.#waiting.splice(0);
    for (const m of waiting) this.send(m.to, m.channel, m.bytes);
  }

  #out(to: To, channel: number, bytes: Uint8Array, droppable: boolean): boolean {
    if (!this.#rooms.sendBytes(bytes, { to, channel, droppable })) return false;
    this.stats.framesOut++;
    this.stats.bytesOut += bytes.length;
    return true;
  }
}
