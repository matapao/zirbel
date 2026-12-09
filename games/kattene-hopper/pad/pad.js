// Kattene Hopper's controller page: Skalet's controller page sends a phone here while the game runs in Zirbel
// (zirbel.json controls.page), as the same player in the same seat. The game still says what each scene needs
// (src/game/controller.ts): this page draws it for small hands. Arrows ('dpad.x' or 'dpad.y') are big round buttons
// for the left thumb; HOPP ('a') is the biggest button there is, for the right; flying is a strip of sky to drag the
// plane along ('fly', 0 at the top to 1 at the bottom); Vipp ('tilt') steers by turning the phone like a wheel. Plain
// ES2017 for old phones and tablets: no ?., ?? or object spread. Rediger turns it for the left hand and moves the arrows
// and the buttons (arrange.js).
import { controls } from '/.skalet/controls.js';
import { arrange } from './arrange.js';

const surface = document.getElementById('surface');
const $ = (id) => document.getElementById(id);
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const round = (v) => Math.round(v * 100) / 100;

// Held upright, the surface turns a quarter so it lies landscape; 1rem is a hundredth of its short side.
let turned = false;
let all = [];
function lay() {
  turned = innerHeight > innerWidth;
  const w = turned ? innerHeight : innerWidth;
  const h = turned ? innerWidth : innerHeight;
  surface.style.width = w + 'px';
  surface.style.height = h + 'px';
  surface.classList.toggle('turned', turned);
  document.documentElement.style.fontSize = Math.min(h, w / 1.6) / 100 + 'px';
  arranged.apply();
}
function measure() {
  for (const c of all) c.box = boxOf(c.el);
}
const onSurface = (x, y) => (turned ? { x: y, y: innerWidth - x } : { x: x, y: y });
function boxOf(el) {
  let x = 0;
  let y = 0;
  for (let e = el; e && e !== surface; e = e.offsetParent) {
    x += e.offsetLeft;
    y += e.offsetTop;
  }
  return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
}
// A little extra round each control: small fingers miss.
const inside = (b, p) => p.x >= b.x - 6 && p.x < b.x + b.w + 6 && p.y >= b.y - 6 && p.y < b.y + b.h + 6;

function make(tag, cls, parent, text) {
  const el = document.createElement(tag);
  el.className = cls;
  if (text) el.textContent = text;
  parent.appendChild(el);
  return el;
}

// The phone's motion as Skalet's tilt reads it (web/controls/controller/tilt.ts): where a marble on the surface would
// roll, x toward its right edge, y toward its bottom, 1 at 30°, y from the pitch it began at.
const RAD = Math.PI / 180;
function surfaceGravity(beta, gamma, angle) {
  const b = beta * RAD;
  const g = gamma * RAD;
  const t = angle * RAD;
  const dx = Math.cos(b) * Math.sin(g);
  const dy = -Math.sin(b);
  const dz = -Math.cos(b) * Math.cos(g);
  const sx = dx * Math.cos(t) - dy * Math.sin(t);
  const sy = -dx * Math.sin(t) - dy * Math.cos(t);
  return turned ? [sy, -sx, dz] : [sx, sy, dz];
}
const pitchOf = (g) => Math.atan2(g[1], -g[2]) / RAD;
function tiltOf(g, from) {
  const roll = Math.asin(clamp(g[0], -1, 1)) / RAD;
  const pitch = ((((pitchOf(g) - from + 180) % 360) + 360) % 360) - 180;
  return { x: clamp(roll / 30, -1, 1), y: clamp(pitch / 30, -1, 1) };
}
const motion = {
  can: typeof DeviceOrientationEvent !== 'undefined' && window.isSecureContext !== false,
  on: false,
  heard: false,
  from: null,
  x: 0,
  y: 0,
};
function oriented(e) {
  if (e.beta === null || e.gamma === null || e.beta === undefined) return;
  motion.heard = true;
  const angle = screen.orientation ? screen.orientation.angle : window.orientation || 0;
  const g = surfaceGravity(e.beta, e.gamma, angle);
  if (motion.from === null) motion.from = pitchOf(g);
  const t = tiltOf(g, motion.from);
  motion.x = t.x;
  motion.y = t.y;
  send();
}
function tiltOff(refused) {
  motion.on = false;
  removeEventListener('deviceorientation', oriented);
  if (refused) {
    motion.can = false;
    shownKey = '';
    show(link);
  }
  send();
}
function tiltOn() {
  motion.on = true;
  motion.heard = false;
  motion.from = null;
  addEventListener('deviceorientation', oriented);
  setTimeout(() => {
    if (motion.on && !motion.heard) tiltOff(true);
  }, 1500);
  send();
}
function toggleTilt() {
  if (motion.on) return tiltOff(false);
  const ask = DeviceOrientationEvent.requestPermission;
  if (typeof ask !== 'function') return tiltOn();
  ask.call(DeviceOrientationEvent).then(
    (answer) => (answer === 'granted' ? tiltOn() : tiltOff(true)),
    () => tiltOff(true),
  );
}

// The controls of a scene. Each takes fingers and says what it sends.
function button(el, id) {
  return {
    el: el,
    box: null,
    held: 0,
    down() {
      this.held++;
    },
    up() {
      this.held--;
    },
    out(state) {
      el.classList.toggle('held', this.held > 0);
      if (this.held > 0) state[id] = 1;
    },
  };
}
function arrow(el, axis, dir) {
  const c = button(el, axis);
  c.out = function (state) {
    el.classList.toggle('held', this.held > 0);
    if (this.held > 0) state[axis] = clamp((state[axis] || 0) + dir, -1, 1);
  };
  return c;
}
function strip(el, id, knob) {
  return {
    el: el,
    box: null,
    finger: null,
    sticky: true,
    down(f) {
      this.finger = f;
    },
    up(f) {
      if (f === this.finger) this.finger = null;
    },
    out(state) {
      const f = this.finger;
      el.classList.toggle('held', !!f);
      if (!f) return;
      const v = clamp((f.y - this.box.y) / this.box.h, 0, 1);
      knob.style.top = v * 100 + '%';
      state[id] = Math.round(v * 200) / 200;
    },
  };
}
function tilt(el, id) {
  return {
    el: el,
    box: null,
    down() {
      toggleTilt();
    },
    up() {},
    out(state) {
      el.classList.toggle('on', motion.on);
      el.textContent = motion.on ? el.dataset.label + ' ✓' : el.dataset.label;
      if (!motion.on) return;
      state[id] = 1;
      state[id + '.x'] = round(motion.x);
      state[id + '.y'] = round(motion.y);
    },
  };
}

const label = (c, fallback) => (typeof c.label === 'string' && c.label ? c.label.slice(0, 24) : fallback);
const list = (layout, zone) => (Array.isArray(layout[zone]) ? layout[zone].slice(0, 8) : []);

/** Draws a scene's controls where small hands find them. */
function draw(layout) {
  letGo();
  all = [];
  for (const id of ['top-buttons', 'left', 'right', 'center-buttons']) $(id).textContent = '';
  for (const c of list(layout, 'top')) {
    if (c.type !== 'button' || typeof c.id !== 'string') continue;
    const pause = c.icon === 'pause';
    const el = make('button', 'k top' + (pause ? ' pause' : ''), $('top-buttons'), pause ? '' : label(c, ''));
    if (pause) {
      make('i', '', el);
      make('i', '', el);
    }
    all.push(button(el, c.id));
  }
  for (const c of list(layout, 'left')) {
    if (c.type !== 'dpad' || typeof c.id !== 'string') continue;
    const across = c.axes !== 'y';
    const a = make('button', 'k arrow ' + (across ? 'to-left' : 'to-up'), $('left'));
    const b = make('button', 'k arrow ' + (across ? 'to-right' : 'to-down'), $('left'));
    // Left stays left for either hand.
    a.dataset.fixed = '';
    b.dataset.fixed = '';
    if (across) {
      a.style.left = '0';
      a.style.bottom = '4rem';
      b.style.left = '34rem';
      b.style.bottom = '4rem';
    } else {
      a.style.left = '6rem';
      a.style.top = '0';
      b.style.left = '6rem';
      b.style.bottom = '4rem';
    }
    all.push(arrow(a, c.id + (across ? '.x' : '.y'), -1), arrow(b, c.id + (across ? '.x' : '.y'), 1));
    break;
  }
  let slid = false;
  for (const c of list(layout, 'right')) {
    if (typeof c.id !== 'string') continue;
    if (c.type === 'slider') {
      const el = make('div', 'k strip', $('right'));
      el.style.right = '2rem';
      el.style.top = '0';
      make('span', 'end a', el, label({ label: c.start }, '▲'));
      make('span', 'end b', el, label({ label: c.end }, '▼'));
      const knob = make('img', 'knob', el);
      knob.alt = '';
      const src = link.asset(typeof c.knob === 'string' ? c.knob : undefined);
      if (src) knob.src = src;
      else knob.hidden = true;
      all.push(strip(el, c.id, knob));
      slid = true;
    } else if (c.type === 'button' && c.id === 'a') {
      const text = label(c, 'A');
      const el = make('button', 'k ' + (text.length > 6 ? 'wide' : 'jump'), $('right'), text);
      el.style.right = slid ? '36rem' : '2rem';
      el.style.bottom = '6rem';
      all.push(button(el, 'a'));
    } else if (c.type === 'button') {
      const el = make('button', 'k small', $('right'), label(c, c.id.toUpperCase()));
      el.style.right = slid ? '36rem' : '2rem';
      el.style.top = '0';
      all.push(button(el, c.id));
    }
  }
  for (const c of list(layout, 'center')) {
    if (c.type !== 'tilt' || typeof c.id !== 'string' || !motion.can) continue;
    const el = make('button', 'k tilt', $('center-buttons'), label(c, 'Vipp'));
    el.dataset.label = el.textContent;
    all.push(tilt(el, c.id));
  }
  if (!all.some((c) => c.el.classList.contains('tilt')) && motion.on) tiltOff(false);
  const src = link.asset(typeof layout.image === 'string' ? layout.image : undefined);
  $('portrait').hidden = !src;
  if (src) $('portrait').src = src;
  $('title').textContent = typeof layout.title === 'string' ? layout.title.slice(0, 60) : '';
  $('title').style.color = typeof layout.titleColor === 'string' ? layout.titleColor : '';
  $('text').textContent = typeof layout.text === 'string' ? layout.text.slice(0, 160) : '';
  arranged.apply();
}

// Fingers by touch id ('m' the mouse): the sky strip's for good, any other's until it slides onto the next.
const fingers = {};
let pad = null;
let link = null;
function at(p) {
  for (const c of all) if (inside(c.box, p)) return c;
  return null;
}
function down(id, x, y) {
  const p = onSurface(x, y);
  const f = { x: p.x, y: p.y, on: at(p) };
  fingers[id] = f;
  if (f.on) f.on.down(f);
  send();
}
function move(id, x, y) {
  const f = fingers[id];
  if (!f) return;
  const p = onSurface(x, y);
  f.x = p.x;
  f.y = p.y;
  if (!f.on || !f.on.sticky) {
    const next = at(p);
    if (next && next !== f.on && !next.sticky && !next.el.classList.contains('tilt')) {
      if (f.on) f.on.up(f);
      f.on = next;
      next.down(f);
    }
  }
  send();
}
function up(id) {
  const f = fingers[id];
  if (!f) return;
  delete fingers[id];
  if (f.on) f.on.up(f);
  send();
}
function letGo() {
  for (const id of Object.keys(fingers)) up(id);
}
function send() {
  const state = {};
  for (const c of all) c.out(state);
  if (pad) pad.link.input(state);
}

const each = (fn) => (e) => {
  if (e.cancelable) e.preventDefault();
  for (let i = 0; i < e.changedTouches.length; i++) {
    const t = e.changedTouches[i];
    fn('t' + t.identifier, t.clientX, t.clientY);
  }
};
const opts = { passive: false };
document.addEventListener('touchstart', each(down), opts);
document.addEventListener('touchmove', each(move), opts);
document.addEventListener('touchend', each(up), opts);
document.addEventListener('touchcancel', each(up), opts);
document.addEventListener('mousedown', (e) => down('m', e.clientX, e.clientY));
document.addEventListener('mousemove', (e) => move('m', e.clientX, e.clientY));
document.addEventListener('mouseup', () => up('m'));
document.addEventListener('contextmenu', (e) => e.preventDefault());
addEventListener('blur', letGo);
// Left- or right-handed, and the arrows and the buttons where this child's thumbs want them (arrange.js).
const arranged = arrange({
  game: 'kattene-hopper',
  surface: surface,
  sections: [$('left'), $('right')],
  toSurface: onSurface,
  button: $('top'),
  buttonClass: 'k rediger',
  words: {
    edit: 'Rediger',
    left: 'Venstrehendt',
    right: 'Høyrehendt',
    reset: 'Tilbakestill',
    done: 'Ferdig',
    hint: 'Dra pilene og knappene dit tomlene vil ha dem',
  },
  onEdit: letGo,
  onLaid: measure,
});
addEventListener('resize', lay);
addEventListener('orientationchange', () => setTimeout(lay, 150));
lay();

// The game's own words for where the phone stands (its theme's texts), else these.
const WORDS = {
  connecting: 'Kobler til …',
  reconnecting: 'Kobler til igjen …',
  network: 'Er mobilen på samme wifi som skjermen?',
  waiting: 'Venter på skjermen …',
  away: 'Skjermen er borte',
  awayHelp: 'Venter på at den kommer tilbake …',
  seatWait: 'Venter på en plass …',
  seatWaitHelp: 'Du får en så snart en er ledig.',
  ended: 'Spillet er lukket',
  endedHelp: 'Skann koden på skjermen på nytt for å spille.',
  noLink: 'Ingen kobling',
  noLinkHelp: 'Skann koden på skjermen for å spille.',
};
const say = (key) => (link && typeof link.texts[key] === 'string' ? link.texts[key] : WORDS[key] || '');
let shownKey = '';
function show(l) {
  link = l;
  const playing = l.status === 'connected' && l.seat !== null && l.displays.length > 0 && !l.away;
  const st = l.status;
  const words =
    st === 'no-link'
      ? ['noLink', 'noLinkHelp']
      : st === 'ended'
        ? ['ended', 'endedHelp']
        : st !== 'connected'
          ? [st, 'network']
          : l.away
            ? ['away', 'awayHelp']
            : l.seat === null
              ? ['seatWait', 'seatWaitHelp']
              : ['waiting', ''];
  $('seat').textContent = l.seat === null ? 'P–' : 'P' + l.seat;
  $('status').hidden = playing;
  if (!playing) {
    $('status-title').textContent = say(words[0]);
    $('status-text').textContent = words[1] ? say(words[1]) : '';
    letGo();
    return;
  }
  const layout = l.layout || {};
  const key = JSON.stringify(layout) + '+' + Object.keys(l.assets).length;
  if (key === shownKey) return;
  shownKey = key;
  draw(layout);
}

pad = controls.controller({
  onChange: show,
  onRumble: (r) => {
    if (navigator.vibrate) navigator.vibrate(Math.min(r.ms, 400));
  },
});
