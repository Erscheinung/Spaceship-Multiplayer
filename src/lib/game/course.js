// Route-space physics stays independent of Three.js.  The skyway is a long,
// repeating boulevard that folds through several districts: broad sweepers,
// short hairpins and gentle crests are mixed so a pilot can read the next
// opening before committing to a turn.
export const FLIGHT_SPEED = 14;
// Outward pull in a bend. Every ship can out-steer it, even at full boost.
export const BEND_DRIFT = .13;
const PERIOD = 1800;
const SPACING = 2;
const COUNT = PERIOD / SPACING;
const TAU = Math.PI * 2;
const heading = s => 1.8 * Math.sin(s * TAU / PERIOD) + .48 * Math.sin(s * TAU * 3 / PERIOD + .45) + .2 * Math.sin(s * TAU * 9 / PERIOD - .7);
// Keep the road near the city floor while giving the camera visible crests,
// dips and a few roller-coaster-like transitions.
const elevation = s => 14 + 7 * Math.sin(s * TAU * 2 / PERIOD + .3) + 4 * Math.sin(s * TAU * 5 / PERIOD - .6) + 2.1 * Math.sin(s * TAU * 13 / PERIOD);
const samples = [{ x: 0, z: 0 }];
for (let i = 1; i <= COUNT; i++) {
  const h = heading((i - .5) * SPACING), previous = samples[i - 1];
  samples.push({ x: previous.x + Math.sin(h) * SPACING, z: previous.z - Math.cos(h) * SPACING });
}
// Callers ask for the same few distances many times per frame. Frames are
// treated as read-only everywhere, so recent ones are shared.
const recent = new Map();
export function courseFrame(distance) {
  let frame = recent.get(distance);
  if (frame) return frame;
  if (recent.size > 600) recent.clear();
  frame = computeFrame(distance); recent.set(distance, frame);
  return frame;
}
function computeFrame(distance) {
  const cycle = Math.floor(distance / PERIOD), s = distance - cycle * PERIOD;
  const index = Math.min(COUNT - 1, Math.floor(s / SPACING)), t = s / SPACING - index;
  const a = samples[index], b = samples[index + 1], h = heading(s);
  const slope = (elevation(s + .5) - elevation(s - .5));
  const pitch = Math.atan(slope), curvature = heading(s + .5) - heading(s - .5);
  const bank = Math.max(-.65, Math.min(.65, -curvature * 30));
  const forward = { x: Math.sin(h) * Math.cos(pitch), y: Math.sin(pitch), z: -Math.cos(h) * Math.cos(pitch) };
  const r = { x: Math.cos(h), y: 0, z: Math.sin(h) };
  const u = { x: -Math.sin(h) * Math.sin(pitch), y: Math.cos(pitch), z: Math.cos(h) * Math.sin(pitch) };
  const right = { x: r.x * Math.cos(bank) + u.x * Math.sin(bank), y: u.y * Math.sin(bank), z: r.z * Math.cos(bank) + u.z * Math.sin(bank) };
  const up = { x: u.x * Math.cos(bank) - r.x * Math.sin(bank), y: u.y * Math.cos(bank), z: u.z * Math.cos(bank) - r.z * Math.sin(bank) };
  return { x: a.x + (b.x - a.x) * t + cycle * samples[COUNT].x, y: elevation(s), z: a.z + (b.z - a.z) * t + cycle * samples[COUNT].z, right, up, forward, curvature, bank };
}
export function worldPosition(x, y, z, time) {
  const f = courseFrame(time * FLIGHT_SPEED - z);
  return { x: f.x + f.right.x * x + f.up.x * y, y: f.y + f.right.y * x + f.up.y * y, z: f.z + f.right.z * x + f.up.z * y };
}
// Kept for existing integrations; scene code uses the complete route frame.
export const roadCenter = distance => courseFrame(distance).x;
export const worldX = (x, z, time) => worldPosition(x, 0, z, time).x;
// Collision pieces are deliberately sparse and always leave a readable lane.
// Each world owns a six-block phrase. `type` names the landmark its renderer
// draws; the box is the whole collision volume, so artwork must match it.
// Towers stand from the deck (y=-4) to height-4. Gates span low..high about y.
const PHRASES = {
  postlands: [
    { type: 'belltower', kind: 'tower', x: 0, width: 6, depth: 7, height: 13 },
    { type: 'postoffice', kind: 'tower', x: -8.5, width: 7, depth: 8, height: 16 },
    { type: 'cherryhouse', kind: 'tower', x: 8.5, width: 7, depth: 8, height: 20 },
    { type: 'redbridge', kind: 'gate', x: 0, dz: -10, y: 13, width: 30, depth: 3, height: 3 },
    { type: 'aqueduct', kind: 'gate', x: 0, dz: -4, y: 4.5, width: 30, depth: 1.6, height: 2.4 },
    { type: 'windmill', kind: 'tower', x: 5.5, weave: true, width: 5, depth: 6, height: 11 }
  ],
  lantern: [
    { type: 'clocktower', kind: 'tower', x: 0, width: 6, depth: 7, height: 14 },
    { type: 'teahouse', kind: 'tower', x: -8.5, width: 7, depth: 8, height: 15 },
    { type: 'marketstack', kind: 'tower', x: 8.5, width: 7, depth: 8, height: 19 },
    { type: 'trambridge', kind: 'gate', x: 0, dz: -10, y: 13, width: 30, depth: 4, height: 3 },
    { type: 'lanternspan', kind: 'gate', x: 0, dz: -4, y: 4.5, width: 30, depth: 1.2, height: 2.4 },
    { type: 'kiosk', kind: 'tower', x: 5.5, weave: true, width: 5, depth: 6, height: 11 }
  ]
};
export const OBSTACLE_TYPES = Object.freeze(Object.fromEntries(Object.entries(PHRASES).map(([world, phrase]) => [world, Object.freeze(phrase.map(piece => Object.freeze({ ...piece })))])));
export const OBSTACLE_SPACING = 48;
export function cityObstacles(time, players = [{ z: 0 }], world = 'postlands') {
  const distance = time * FLIGHT_SPEED, result = [], seen = new Set(), phrase = PHRASES[world] ?? PHRASES.postlands;
  for (const player of players) {
    const first = Math.max(0, Math.floor((distance - player.z - 40) / OBSTACLE_SPACING));
    for (let section = first; section < first + 7; section++) {
      if (seen.has(section)) continue;
      seen.add(section);
      // Keep this anchor stable: it is the first visible landmark at launch.
      const piece = phrase[section % 6];
      result.push({ id: section * 10, type: piece.type, kind: piece.kind, x: piece.weave && section % 12 > 5 ? -piece.x : piece.x,
        z: distance - 68 - section * OBSTACLE_SPACING + (piece.dz ?? 0), ...(piece.y === undefined ? {} : { y: piece.y }), width: piece.width, depth: piece.depth, height: piece.height });
    }
  }
  return result;
}
export function hitsBuilding(player, building, padding = .65) {
  const low = building.kind === 'gate' ? building.y - building.height / 2 : -4;
  const high = building.kind === 'gate' ? building.y + building.height / 2 : building.height - 4;
  return (player.y ?? 0) - padding < high && (player.y ?? 0) + padding > low && Math.abs(player.x - building.x) < building.width / 2 + padding && Math.abs(player.z - building.z) < building.depth / 2 + padding;
}
