// Thumb steering. The pad is centred wherever the thumb lands, so there is no
// spot to find without looking. All lengths are CSS pixels.
export const STICK_REACH = 58;
const REST = .09, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// Small moves make small corrections; the outer half still reaches full lock.
const curve = v => Math.sign(v) * Math.max(0, (Math.min(1, Math.abs(v)) - REST) / (1 - REST)) ** 1.35;

// `room` is how far the thumb can still travel left and down before it meets
// the edge of the screen: near an edge, full lock simply takes less travel.
export function readThumb(dx, dy, { room = { left: STICK_REACH, down: STICK_REACH }, boosting = false } = {}) {
  const left = clamp(room.left, 26, STICK_REACH), down = clamp(room.down, 26, STICK_REACH);
  const nx = dx / (dx < 0 ? left : STICK_REACH), ny = dy / (dy > 0 ? down : STICK_REACH);
  const pull = Math.hypot(nx, ny), boost = pull > (boosting ? 1.12 : 1.34);
  const scale = Math.max(1, pull);
  // Sideways steering never weakens because the thumb also drifted up to boost.
  return { boost, knob: { x: nx / scale, y: ny / scale }, x: curve(nx), z: Math.abs(ny) < .3 ? 0 : curve(ny) * (boost ? .3 : .6) };
}
