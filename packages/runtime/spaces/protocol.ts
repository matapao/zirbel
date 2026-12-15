// The Spaces protocol's names and numbers as the Spaces client speaks them: the socket's path and subprotocols, the
// hello's features, the binary lane's peer bytes, the close codes, the host's JSON-RPC errors, and the limits a client
// assumes until a hello's result gives the space's own.

export const FEATURE = {
  members: 'members.v1',
  state: 'state.v1',
  delta: 'state.delta.v1',
  bin: 'bin.v1',
  leader: 'leader.v1',
  time: 'time.v1',
  handover: 'handover.v1',
  proof: 'proof.v1',
} as const;

/**
 * The binary lane's peer byte. To the host: everyone else, the leader, the rules, or a member's n. From the host: the
 * sender's n, the rules, or the host itself.
 */
export const PEER = { all: 0, host: 0, rules: 254, leader: 255, maxMember: 253 } as const;

/**
 * What a client assumes until the hello's result gives the space's own limits: the host's default JSON size and rate,
 * and the largest binary payload it allows.
 */
export const DEFAULT_LIMITS = { jsonBytes: 16_384, binaryBytes: 1_048_576, messagesPerSecond: 60 } as const;

/** A member's name: 1 to 24 characters (code points). */
export const NAME_MAX = 24;
/** The name an invite joins with when the page gives none, and a local space's member's. */
export const DEFAULT_NAME = 'Guest';

/** A space's id: 12 lowercase hex digits. */
export const SPACE_ID = /^[0-9a-f]{12}$/;

/** space.rejected's codes, and space.closed's reasons. */
export const REJECT_CODES: readonly string[] = ['invalid-action', 'stale-action', 'forbidden', 'unavailable'];

/** shared-state-v1's id, the one rules a local space can run. */
export const SHARED_STATE = 'shared-state-v1';
/** controls-v1's id: the host's rules for controllers and displays, which only the host runs (a local space refuses them). */
export const CONTROLS = 'controls-v1';
