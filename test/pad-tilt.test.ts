// A phone's tilt as a game's tilt control reads it (packages/web/pad-tilt.ts): gravity on the drawn pad surface from
// deviceorientation's beta and gamma, the screen's orientation and the surface's own quarter turn, and x and y from it:
// toward the surface's right edge and its bottom edge, 30° to 1, x absolute and y from the pitch the tilt began at.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pitchOf, surfaceGravity, tiltOf, type Gravity, type Tilt } from '../packages/web/pad-tilt.ts';

const RAD = Math.PI / 180;
/** The tilt at these angles, as a page whose surface began at pitch from reads it. */
const at = (beta: number, gamma: number, angle: number, turned: boolean, from = 0) =>
  tiltOf(surfaceGravity(beta, gamma, angle, turned), from);
function near(actual: Tilt, expected: Tilt, what: string) {
  const close = Math.abs(actual.x - expected.x) < 1e-9 && Math.abs(actual.y - expected.y) < 1e-9;
  assert.ok(close, what + ': ' + JSON.stringify(actual) + ', not ' + JSON.stringify(expected));
}

test('a phone lying face up is level, however the screen and the surface are turned', () => {
  for (const angle of [0, 90, 180, 270, -90])
    for (const turned of [false, true]) {
      near(at(0, 0, angle, turned), { x: 0, y: 0 }, angle + (turned ? ' turned' : ''));
      assert.ok(Math.abs(pitchOf(surfaceGravity(0, 0, angle, turned))) < 1e-9);
    }
});

test('x and y follow the surface’s right and bottom edges as the screen and the surface are turned', () => {
  // A phone turned to the left (screen angle 90): the surface's right edge is the phone's bottom, its bottom edge the
  // phone's left. The bottom lowered is a positive beta, the left lowered a negative gamma.
  near(at(15, 0, 90, false), { x: 0.5, y: 0 }, 'landscape, right edge down');
  near(at(-15, 0, 90, false), { x: -0.5, y: 0 }, 'landscape, left edge down');
  near(at(0, -15, 90, false), { x: 0, y: 0.5 }, 'landscape, bottom edge down');
  // Turned to the right (270, or -90 where window.orientation says so): the phone's top is the surface's right.
  for (const angle of [270, -90]) {
    near(at(-15, 0, angle, false), { x: 0.5, y: 0 }, angle + ', right edge down');
    near(at(0, 15, angle, false), { x: 0, y: 0.5 }, angle + ', bottom edge down');
  }
  // Held upright (or locked so), the surface turns a quarter clockwise: its right edge at the phone's bottom again.
  near(at(15, 0, 0, true), { x: 0.5, y: 0 }, 'upright and turned, right edge down');
  near(at(0, -15, 0, true), { x: 0, y: 0.5 }, 'upright and turned, bottom edge down');
  // A tablet that is landscape by nature: the surface is the screen as it is.
  near(at(0, 15, 0, false), { x: 0.5, y: 0 }, 'tablet, right edge down');
  near(at(15, 0, 0, false), { x: 0, y: 0.5 }, 'tablet, bottom edge down');
  // Upside down: both the other way.
  near(at(-15, 0, 180, false), { x: 0, y: 0.5 }, '180, bottom edge down');
  near(at(0, -15, 180, false), { x: 0.5, y: 0 }, '180, right edge down');
});

test('30° is 1, and more holds at 1', () => {
  near(at(30, 0, 90, false), { x: 1, y: 0 }, '30°');
  near(at(45, 0, 90, false), { x: 1, y: 0 }, '45°');
  near(at(-80, 0, 90, false), { x: -1, y: 0 }, '-80°');
  near(at(0, -60, 90, false), { x: 0, y: 1 }, 'pitched 60°');
  near(at(0, 10, 90, false), { x: 0, y: -1 / 3 }, 'pitched -10°');
});

test('x is the long edge’s own tilt whatever the pitch, and y the pitch from where the tilt began', () => {
  // The long edge level (a tablet's x is the phone's own): x stays 0 as the phone pitches.
  for (const beta of [-80, -30, 0, 20, 50, 85]) assert.ok(Math.abs(at(beta, 0, 0, false).x) < 1e-9, String(beta));
  // Held at 40° and begun there: 0 there, and the pitch from there.
  const from = pitchOf(surfaceGravity(40, 0, 0, false));
  assert.ok(Math.abs(from - 40) < 1e-9);
  near(at(40, 0, 0, false, from), { x: 0, y: 0 }, 'where it began');
  near(at(55, 0, 0, false, from), { x: 0, y: 0.5 }, 'further');
  near(at(25, 0, 0, false, from), { x: 0, y: -0.5 }, 'back');
  // Past upright, the pitch goes on: no jump at 90°.
  const upright = pitchOf(surfaceGravity(90, 0, 0, false));
  near(tiltOf(surfaceGravity(100, 0, 0, false), upright), { x: 0, y: 1 / 3 }, 'past upright');
});

test('a phone held up like a steering wheel steers by x alone', () => {
  // Turned to the left and standing on its long edge, the screen to the player: the phone's right edge is up (gamma
  // -90), and beta turns it about the screen's normal.
  const from = pitchOf(surfaceGravity(0, -90, 90, false));
  assert.ok(Math.abs(from - 90) < 1e-9);
  for (const turn of [-40, -15, 0, 6, 15, 29]) {
    const tilt = at(turn, -90, 90, false, from);
    near(tilt, { x: Math.max(-1, turn / 30), y: 0 }, 'turned ' + turn + '°');
  }
  // The same as gravity on the surface: down and to the right, in the screen's plane.
  const wheel = (degrees: number): Gravity => [Math.sin(degrees * RAD), Math.cos(degrees * RAD), 0];
  near(tiltOf(wheel(-12), 90), { x: -0.4, y: 0 }, 'gravity turned');
});

test('the pitch is measured the short way round', () => {
  const pitched = (degrees: number): Gravity => [0, Math.sin(degrees * RAD), -Math.cos(degrees * RAD)];
  assert.ok(Math.abs(pitchOf(pitched(-170)) + 170) < 1e-9);
  near(tiltOf(pitched(-170), 170), { x: 0, y: 2 / 3 }, 'across 180°');
  near(tiltOf(pitched(170), -170), { x: 0, y: -2 / 3 }, 'back across 180°');
});
