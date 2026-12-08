// A phone's tilt as a game's tilt control reads it (pad-motion.ts reads the sensor): where a marble on the drawn pad
// surface would roll. x > 0 toward the surface's right edge (that edge lowered, as a steering wheel turned clockwise),
// y > 0 toward its bottom edge; 1 is 30° of tilt, and more holds at 1. x is the long edge's own angle, 0 while it lies
// level whatever the pitch; y is the pitch from where it was as the tilt began, so the phone may be held at any angle.
// The surface lies on the screen as the browser turned the screen's content (screen.orientation.angle) and, held
// upright, turned a quarter more (pad-layout.ts). Pure: no DOM.

/** A direction in the surface's own axes: x to its right edge, y to its bottom edge, z out of the screen. */
export type Gravity = readonly [x: number, y: number, z: number];
export type Tilt = { x: number; y: number };

const RAD = Math.PI / 180;
/** The tilt, in degrees, that reads as 1. */
const FULL = 30;

const unit = (value: number) => Math.min(1, Math.max(-1, value));

/** Gravity's direction on the surface, from deviceorientation's beta and gamma (degrees), the screen's orientation
 *  angle (degrees its content is turned from the device's natural orientation) and whether the surface is turned a
 *  quarter. */
export function surfaceGravity(beta: number, gamma: number, angle: number, turned: boolean): Gravity {
  const b = beta * RAD,
    g = gamma * RAD,
    t = angle * RAD;
  // In the device's axes: x to its right, y to its top (held upright in its natural orientation), z out of the screen.
  const dx = Math.cos(b) * Math.sin(g),
    dy = -Math.sin(b),
    dz = -Math.cos(b) * Math.cos(g);
  // On the screen as its content is drawn: x to the right, y down.
  const sx = dx * Math.cos(t) - dy * Math.sin(t),
    sy = -dx * Math.sin(t) - dy * Math.cos(t);
  // The surface turned a quarter clockwise: its right edge at the screen's bottom, its bottom at the screen's left.
  return turned ? [sy, -sx, dz] : [sx, sy, dz];
}

/** The surface's pitch in degrees, -180 to 180: its turn about its long edge, 0 lying face up and 90 standing on its
 *  bottom edge, whatever the long edge's own tilt. */
export const pitchOf = ([, y, z]: Gravity) => Math.atan2(y, -z) / RAD;

/** The tilt control's x and y for gravity on the surface, the pitch measured from the pitch it began at. */
export function tiltOf(gravity: Gravity, from: number): Tilt {
  const roll = Math.asin(unit(gravity[0])) / RAD;
  // The pitch from where it began, the short way round.
  const pitch = ((((pitchOf(gravity) - from + 180) % 360) + 360) % 360) - 180;
  return { x: unit(roll / FULL), y: unit(pitch / FULL) };
}
