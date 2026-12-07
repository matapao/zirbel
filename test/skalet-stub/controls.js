// A stand-in for Skalet's /.skalet/controls.js in the browser tests (test/skalet-serve.mjs serves it where no Skalet
// binary is given): a display with the real one's methods and its latching (a key a seat's state gains counts as pressed
// at the next update()), whose seats and input the test sets through window.__controls, and which records what the page
// asks of it (layouts, pictures, theme, rumble, local gamepads). Never part of the package.
const listeners = { seats: new Set(), pairing: new Set(), closed: new Set() };
const emit = (event, ...values) => listeners[event].forEach((listener) => listener(...values));

const live = new Map();
const latched = new Map();
let pressed = new Map();
let held = new Map();
const calls = [];
const display = {
  pairing: { link: location.origin + '/.skalet/controller#skalet.space=0123456789ab&skalet.invite=stub', code: 'K7Q2' },
  seats: [],
  waiting: [],
  on(event, listener) {
    listeners[event].add(listener);
    return () => listeners[event].delete(listener);
  },
  update() {
    const nextPressed = new Map();
    const nextHeld = new Map();
    for (const seat of new Set([...live.keys(), ...latched.keys()])) {
      const state = live.get(seat) ?? {};
      const fresh = new Map(latched.get(seat) ?? []);
      for (const key of Object.keys(state))
        if (!held.get(seat)?.has(key) && !fresh.has(key)) fresh.set(key, state[key]);
      if (fresh.size) nextPressed.set(seat, fresh);
      nextHeld.set(seat, new Set(Object.keys(state)));
    }
    latched.clear();
    pressed = nextPressed;
    held = nextHeld;
  },
  pressed: (id, seat) => pressed.get(seat)?.has(id) ?? false,
  pressValue: (id, seat) => pressed.get(seat)?.get(id) ?? null,
  active: (id, seat) => held.get(seat)?.has(id) ?? false,
  value: (id, seat) => live.get(seat)?.[id] ?? null,
  axis: (id, seat) => live.get(seat)?.[id] ?? 0,
  consume() {},
  state: (seat) => live.get(seat) ?? {},
  layout: (layout, seat) => calls.push(['layout', layout, seat]),
  assets: (map) => calls.push(['assets', map]),
  theme: (theme, texts) => calls.push(['theme', theme, texts]),
  rumble: (seat, effect) => calls.push(['rumble', seat, effect]),
  local(id, name, on) {
    calls.push(['local', id, name, on]);
    const seats = display.seats.filter((seat) => seat.local !== id);
    if (on) {
      const free = [1, 2, 3, 4, 5, 6, 7, 8].find((at) => !seats.some((seat) => seat.seat === at));
      if (free) seats.push({ seat: free, local: id, name, kind: 'local', connected: true });
    }
    window.__controls.seat(seats);
  },
  seat() {},
  gamepads: () => [],
  keyboard: () => () => {},
  focus: () => () => {},
  async close() {},
};

window.__controls = {
  calls,
  opened: [],
  /** The seats now, as the rules would publish them. */
  seat(seats) {
    display.seats = seats;
    for (const seat of live.keys()) if (!seats.some((item) => item.seat === seat)) live.delete(seat);
    emit('seats', seats, []);
  },
  /** A seat's input state, as its controller sent it. */
  input(seat, state) {
    const old = live.get(seat) ?? {};
    for (const [key, value] of Object.entries(state)) {
      if (key in old) continue;
      const keys = latched.get(seat) ?? new Map();
      if (!keys.has(key)) keys.set(key, value);
      latched.set(seat, keys);
    }
    live.set(seat, { ...state });
  },
  /** The session ends: the pairing goes, and comes back as a new one. */
  renew(code) {
    display.pairing = null;
    emit('pairing', null);
    emit('closed', { reason: 'closed' });
    display.pairing = { ...display.pairing, link: location.origin + '/.skalet/controller#renewed', code };
    emit('pairing', display.pairing);
  },
};

export const controls = Object.freeze({
  rules: 'controls-v1',
  async open(options) {
    window.__controls.opened.push(options);
    return display;
  },
});
