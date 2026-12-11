// A space as a room of the host's: its members, leader, messages, binary lane and clock are the room's. Rules run
// without a server of their own: shared-state-v1 is each member's state in the room, and controls-v1 runs in the page
// that leads its room, the display that opened it, the room's only participant (its controllers join after it, as the
// room's observers). What the app sends goes as {d}; to the rules {a}; from them {s} (the state), {r} (a message) and
// {x} (a rejection). A reload resumes the member by the token this tab keeps.
import { Emitter } from '../../deps/skalet/web/spaces/emitter.ts';
import { clearToken, loadToken, saveToken, type Link } from '../../deps/skalet/web/spaces/link.ts';
import { SpaceError } from '../../deps/skalet/web/spaces/rpc.ts';
import { boundedJson, STATE_REJECTED } from '../../deps/skalet/web/spaces/shared-state.ts';
import type {
  BinaryLane,
  ClosedReason,
  Handover,
  JoinOptions,
  Json,
  Limits,
  Member,
  MemberInfo,
  Rejection,
  Snapshot,
  Space,
  SpaceEvents,
  SpaceTime,
  Status,
  To,
} from '../../deps/skalet/web/spaces/types.ts';
import { CHANNEL, ControlsRules, type Saved } from './controls-rules.ts';
import { RoomLane } from './room-lane.ts';
import { connectRooms, type RoomMember, type Rooms, type WebSocketClass, type Welcome } from './rooms.ts';

const NO_LIMIT = Number.MAX_SAFE_INTEGER;

/** What a room's opener says of it, in its meta. */
export interface Meta {
  rules: string | null;
  binary: boolean;
  config?: unknown;
}
type Wire = { d?: Json; a?: Json; q?: number; s?: Json; k?: number; r?: Json; c?: number; x?: Rejection };

const SHARED = 'shared-state-v1';
const CONTROLS = 'controls-v1';
const STATE_CHARS = 4096;
const TICK_MS = 50;
const idOf = (n: number) => 'm' + n;
const savedKey = (room: string) => 'zirbel.controls.' + room;
const record = (v: unknown): Record<string, unknown> | null =>
  typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : null;

function metaOf(v: unknown): Meta {
  const m = record(v);
  return { rules: typeof m?.rules === 'string' ? m.rules : null, binary: m?.binary === true, config: m?.config };
}

export class RoomSpace implements Space {
  readonly id: string;
  readonly local = false;
  member: MemberInfo;
  members: readonly Member[] = [];
  state: Json = null;
  leader: number | null = null;
  readonly rules: { readonly id: string | null };
  status: Status = 'connected';
  readonly features: readonly string[];
  readonly limits: Limits;
  readonly binary?: BinaryLane;

  readonly #events = new Emitter<SpaceEvents>();
  readonly #rooms: Rooms;
  readonly #meta: Meta;
  readonly #stores: boolean;
  readonly #lane: RoomLane | undefined;
  #seen = new Map<number, boolean>();
  #values = new Map<number, Json>();
  #controls: ControlsRules | null = null;
  #timer: ReturnType<typeof setInterval> | undefined;
  #tick = 0;
  #seq = 0;
  #ended = false;

  private constructor(rooms: Rooms, w: Welcome, o: JoinOptions) {
    this.#rooms = rooms;
    this.#meta = metaOf(w.meta);
    this.#stores = o.resume !== false;
    this.id = w.room;
    this.rules = { id: this.#meta.rules };
    this.member = this.#info(w.you);
    // The host's rooms cap no size or rate: the largest number Skalet's code still does plain arithmetic with.
    this.limits = { jsonBytes: NO_LIMIT, binaryBytes: NO_LIMIT, messagesPerSecond: NO_LIMIT };
    const binary = this.#meta.binary && o.binary === true;
    this.features = ['members.v1', 'state.v1', 'leader.v1', 'time.v1', ...(binary ? ['bin.v1'] : [])];
    if (binary) this.binary = this.#lane = new RoomLane(rooms);
    rooms.on('members', (e) => this.#heardMembers(e.members, e.leader));
    rooms.on('leader', (e) => this.#heardLeader(e.leader));
    rooms.on('state', (e) => this.#heardState(e.from, e.data));
    rooms.on('message', (e) => this.#heard(e.from, e.channel, e.data as Wire));
    rooms.on('connection', (e) => this.#connection(e.connected, e.code ?? 0));
    rooms.on('closed', (e) => this.#end(e.reason === 'expired' ? 'credential-expired' : 'closed', 4002, e.reason));
    for (const m of w.members) if (m.state !== undefined) this.#values.set(m.n, m.state as Json);
    this.#heardMembers(w.members, w.leader);
  }

  /** Joins the room a link names: as this tab's member where it holds one, else by the link's ticket or invite. */
  static async join(link: Link, o: JoinOptions): Promise<RoomSpace> {
    const room = link.space ?? '';
    let rooms: Rooms;
    try {
      rooms = await connectRooms(o.WebSocket as WebSocketClass | undefined);
    } catch (error) {
      throw new SpaceError('connection', 'Spaces: the rooms could not be reached: ' + String(error));
    }
    const token = o.resume === false ? null : loadToken(room);
    let w = token ? await rooms.join({ room, resume: token }).catch(() => clearToken(room)) : undefined;
    try {
      if (!w && link.ticket) w = await rooms.join({ room, ticket: link.ticket });
      else if (!w && link.invite)
        w = await rooms.join({ room, invite: link.invite, name: o.name ?? 'Guest', observer: o.role === 'observer' });
    } catch (error) {
      rooms.end();
      const code = (error as { code?: unknown }).code;
      throw new SpaceError(typeof code === 'string' ? code : 'expired', String((error as Error).message));
    }
    if (!w) {
      rooms.end();
      throw new SpaceError('expired', 'Spaces: this link holds no invite or ticket.');
    }
    const rules = metaOf(w.meta).rules;
    if (o.expect && o.expect.rules !== rules) {
      await rooms.leave().catch(() => undefined);
      rooms.end();
      throw new SpaceError('protocol', 'Spaces: this room runs other rules.');
    }
    if (o.resume !== false) saveToken(room, w.resume);
    return new RoomSpace(rooms, w, o);
  }

  on<K extends keyof SpaceEvents>(event: K, listener: SpaceEvents[K]): () => void {
    return this.#events.on(event, listener);
  }

  act(action: unknown): void {
    const seq = ++this.#seq;
    const reject = (code: Rejection['code'], message: string) =>
      queueMicrotask(() => this.#events.emit('rejected', { seq, code, message, action: action as Json }));
    if (this.#meta.rules === SHARED) {
      const text = boundedJson(action) ? JSON.stringify(action) : '';
      if (!text || text.length > STATE_CHARS || this.member.role !== 'participant')
        return reject('invalid-action', STATE_REJECTED);
      this.#values.set(this.member.n, JSON.parse(text) as Json);
      this.#send(() => this.#rooms.state(action));
      return this.#publishShared();
    }
    if (this.#meta.rules !== CONTROLS) return reject('forbidden', 'This room has no rules.');
    if (this.#controls) return this.#rulesAct(this.member.n, action, seq);
    if (!this.#send(() => this.#rooms.send({ a: action as Json, q: seq }, { to: 'leader' })))
      reject('unavailable', 'The room is out of reach.');
  }

  send(to: To, channel: number, data: unknown): void {
    this.#send(() => this.#rooms.send({ d: data as Json }, { to, channel }));
  }

  resync(): Promise<Snapshot> {
    queueMicrotask(() => this.#events.emit('state', this.state, { tick: this.#tick, ack: this.#seq }));
    return Promise.resolve({ tick: this.#tick, ack: this.#seq, members: this.members, state: this.state });
  }

  async time(): Promise<SpaceTime> {
    return this.#rooms.time();
  }

  async leave(): Promise<void> {
    if (this.#ended) return;
    await this.#rooms.leave().catch(() => undefined);
    this.#end('left', 1000, '');
  }

  handover(): Promise<Handover> {
    return Promise.reject(new SpaceError('unsupported', 'Spaces: a room hands no place over.'));
  }

  proof(): Promise<string> {
    return Promise.reject(new SpaceError('unsupported', 'Spaces: a room proves no member.'));
  }

  #info(m: RoomMember): MemberInfo {
    // In a room whose leader runs the rules, every member acts: its controllers are the room's observers.
    const role = m.observer && this.#meta.rules !== CONTROLS ? 'observer' : 'participant';
    return { id: idOf(m.n), n: m.n, name: m.name, role, kind: 'person' };
  }

  #send(fn: () => void): boolean {
    try {
      fn();
      return true;
    } catch {
      return false; // out of reach: dropped, as a stream is
    }
  }

  #heardMembers(list: RoomMember[], leader: number): void {
    this.members = list.map((m) => ({ ...this.#info(m), connected: m.connected, away: !m.connected }));
    const was = this.#seen;
    this.#seen = new Map(list.map((m) => [m.n, m.connected]));
    for (const n of this.#values.keys()) if (!this.#seen.has(n)) this.#values.delete(n);
    if (this.status === 'reconnecting') {
      this.status = 'connected';
      this.#events.emit('status', 'connected');
      this.#lane?.online(true);
    }
    this.#events.emit('members', this.members);
    this.#heardLeader(leader);
    if (this.#meta.rules === SHARED) this.#publishShared();
    const rules = this.#controls;
    if (!rules) return;
    for (const m of list) {
      const id = idOf(m.n);
      if (!was.has(m.n) || !rules.known(id)) rules.join(id, m.n, m.name);
      if (!m.connected) rules.away(id);
      else if (was.get(m.n) === false) rules.back(id);
    }
    for (const n of was.keys()) if (!this.#seen.has(n)) rules.leave(idOf(n));
    this.#flush();
  }

  #heardLeader(leader: number): void {
    const now = leader || null;
    if (now !== this.leader) {
      this.leader = now;
      this.#events.emit('leader', now);
    }
    if (this.#meta.rules === CONTROLS && now === this.member.n && !this.#controls) this.#run();
  }

  #heardState(from: number, data: unknown): void {
    if (this.#meta.rules !== SHARED) return;
    this.#values.set(from, data as Json);
    this.#publishShared();
  }

  #heard(from: number, channel: number, w: Wire): void {
    if (!record(w)) return;
    if ('d' in w) return this.#events.emit('message', from, channel, w.d ?? null);
    if (this.#controls && 'a' in w) return this.#rulesAct(from, w.a, w.q ?? 0);
    if (from !== this.leader || this.#controls) return; // the rules are the leader's alone
    if (w.x) this.#events.emit('rejected', w.x);
    if ('s' in w) {
      this.state = w.s ?? null;
      this.#tick = w.k ?? this.#tick + 1;
      this.#events.emit('state', this.state, { tick: this.#tick, ack: this.#seq });
    } else if ('r' in w) this.#events.emit('message', 'rules', w.c ?? CHANNEL, w.r ?? null);
  }

  #connection(connected: boolean, code: number): void {
    if (connected || this.#ended) return;
    if (code === 4001) return this.#end('replaced', code, 'connected again elsewhere');
    if (code === 1008) return this.#end('refused', code, 'refused');
    if (code === 4002) return; // closed, as its event says
    this.status = 'reconnecting';
    this.#lane?.online(false);
    this.#events.emit('status', 'reconnecting');
  }

  #end(reason: ClosedReason, code: number, message: string): void {
    if (this.#ended) return;
    this.#ended = true;
    clearInterval(this.#timer);
    this.#rooms.end();
    if (this.#stores && reason !== 'lost') clearToken(this.id);
    this.status = 'disconnected';
    this.#events.emit('status', 'disconnected');
    this.#events.emit('closed', { reason, message, code });
    this.#events.clear();
  }

  // shared-state-v1: each participant's state, by member id, in the order of their numbers.
  #publishShared(): void {
    const state: Record<string, Json> = {};
    for (const m of this.members) {
      const value = this.#values.get(m.n);
      if (value !== undefined && m.role === 'participant') state[m.id] = value;
    }
    this.state = state;
    const update = { tick: ++this.#tick, ack: this.#seq };
    queueMicrotask(() => this.#events.emit('state', state, update));
  }

  // controls-v1, as this page leads the room: what it kept before a reload, its members as the room has them.
  #run(): void {
    let saved: Saved | undefined;
    try {
      saved = JSON.parse(sessionStorage.getItem(savedKey(this.id)) ?? 'null') ?? undefined;
    } catch {
      saved = undefined; // nothing kept
    }
    const rules = (this.#controls = new ControlsRules(this.member.id, this.#meta.config, saved));
    for (const m of this.members) {
      rules.join(m.id, m.n, m.name);
      if (!m.connected) rules.away(m.id);
    }
    for (const kept of saved?.members ?? []) if (!this.#seen.has(kept.n)) rules.leave(kept.id);
    this.#timer = setInterval(() => rules.tick(TICK_MS) && this.#publish(), TICK_MS);
    this.#publish();
  }

  #rulesAct(n: number, action: unknown, seq: number): void {
    const rules = this.#controls;
    if (!rules) return;
    const m = this.members.find((x) => x.n === n);
    if (m && !rules.known(m.id)) rules.join(m.id, m.n, m.name);
    const outcome = rules.act(idOf(n), action);
    if (outcome.reject) {
      const rejection = { seq, ...outcome.reject };
      if (n === this.member.n) queueMicrotask(() => this.#events.emit('rejected', rejection));
      else this.#send(() => this.#rooms.send({ x: rejection, s: this.state, k: this.#tick }, { to: n }));
    }
    this.#flush();
    if (outcome.publish) this.#publish();
  }

  #flush(): void {
    for (const out of this.#controls?.messages() ?? []) {
      if (out.to === this.member.n) queueMicrotask(() => this.#events.emit('message', 'rules', CHANNEL, out.data));
      else this.#send(() => this.#rooms.send({ r: out.data, c: CHANNEL }, { to: out.to }));
    }
  }

  #publish(): void {
    const rules = this.#controls;
    if (!rules) return;
    this.#flush();
    this.state = rules.snapshot();
    const update = { tick: ++this.#tick, ack: this.#seq };
    const state = this.state;
    queueMicrotask(() => this.#events.emit('state', state, update));
    this.#send(() => this.#rooms.send({ s: state, k: update.tick }));
    try {
      sessionStorage.setItem(savedKey(this.id), JSON.stringify(rules.save()));
    } catch {
      // not kept: a reload starts the seats again
    }
  }
}
