import test from 'node:test';
import assert from 'node:assert/strict';
import { SHIPS, SHIP_IDS, WAVE_RADIUS } from '../src/lib/game/ships.js';
import { flightSettings, WORLDS } from '../src/lib/game/settings.js';
import { Simulation, STEP, BOUNDS, advanceFlight } from '../src/lib/game/simulation.js';
import { cityObstacles, courseFrame, hitsBuilding, BEND_DRIFT, FLIGHT_SPEED, OBSTACLE_TYPES } from '../src/lib/game/course.js';
import { clearEncounterAnchor } from '../src/lib/game/delivery.js';

const flying = (ship, extra = {}) => ({ id: 0, active: true, hp: 5, ship, x: 0, y: 6, z: 0, vx: 0, vy: 0, boost: 25, travel: 0, charge: 1, ability: 0, abilityDir: 0, invulnerable: 0, ...extra });
const solo = ship => { const sim = new Simulation({ solo: true, random: () => .5, settings: { ships: [ship, 'kestrel'] } }); sim.spawnClock = Infinity; sim.state.obstacles = []; sim.state.players[0].invulnerable = 0; return sim; };

test('unknown worlds and ships fall back; valid choices survive validation', () => {
  assert.deepEqual(flightSettings({ world: '__proto__', ships: ['toString', 7] }).ships, ['swallowtail', 'kestrel']);
  assert.equal(flightSettings({ world: 'constructor' }).world, 'postlands');
  const chosen = flightSettings({ world: 'lantern', ships: ['manta', 'swallowtail'] });
  assert.equal(chosen.world, 'lantern'); assert.deepEqual(chosen.ships, ['manta', 'swallowtail']);
});

test('every ship can out-steer every bend at its own full boost', () => {
  let bend = 0; for (let d = 0; d < 1800; d++) bend = Math.max(bend, Math.abs(courseFrame(d).curvature));
  for (const id of SHIP_IDS) assert.ok(SHIPS[id].steer > bend * (FLIGHT_SPEED + SHIPS[id].boost) ** 2 * BEND_DRIFT + .5, id);
});

test('every landmark in both worlds leaves a clear lane inside the soft edge', () => {
  for (const world of Object.keys(WORLDS)) {
    assert.equal(OBSTACLE_TYPES[world].length, 6);
    for (const piece of cityObstacles(200, [{ z: 0 }], world)) {
      let open = false;
      for (let x = -9; x <= 9 && !open; x += 1.5) for (let y = 0; y <= 20 && !open; y += 1) open = !hitsBuilding({ x, y, z: piece.z }, piece, 1.8);
      assert.ok(open, `${world}/${piece.type}`);
    }
  }
});

test('the world edge eases ships back without damage in any ship', () => {
  for (const id of SHIP_IDS) {
    const p = flying(id); for (let i = 0; i < 600; i++) { advanceFlight(p, { x: 1, z: 0, cruise: true, turbo: true }, STEP, i * STEP); assert.ok(Math.abs(p.x) <= BOUNDS.x); }
    assert.ok(p.x > 8, `${id} can still use the outer lane (${p.x})`);
    for (let i = 0; i < 60; i++) advanceFlight(p, { x: -1, z: 0, cruise: true }, STEP, 10 + i * STEP);
    assert.ok(p.x < 6, `${id} leaves the edge at once`);
  }
  const sim = solo('swallowtail'); sim.solo = false; const p = sim.state.players[0]; p.x = 12.9; p.y = 26; sim.setInput(0, { x: 1, z: 0, cruise: true, lift: true });
  for (let i = 0; i < 60; i++) sim.tick(); assert.equal(p.hp, 5);
});

test('abilities spend a full charge once, end, and recharge', () => {
  for (const id of SHIP_IDS) {
    const p = flying(id), held = { x: 0, z: 0, ability: true };
    advanceFlight(p, held, STEP, 0); assert.equal(p.ability, SHIPS[id].duration); assert.equal(p.charge, 0);
    for (let i = 0; i < SHIPS[id].duration * 60 + 2; i++) advanceFlight(p, held, STEP, i * STEP);
    assert.equal(p.ability, 0); assert.ok(p.charge < .1);
    for (let i = 0; i < SHIPS[id].recharge * 60 + 2; i++) advanceFlight(p, { x: 0, z: 0 }, STEP, i * STEP);
    assert.equal(p.charge, 1);
  }
});

test('Swallow Dash rolls sideways and passes through an orb unharmed', () => {
  const sim = solo('swallowtail'); sim.solo = false; const p = sim.state.players[0]; p.y = 24; p.cooldown = 10;
  sim.setInput(0, { x: 1, z: 0, ability: true }); const start = p.x; sim.tick();
  sim.state.rocks = [{ id: 9, x: p.x, y: p.y, z: p.z, r: 1.4, hp: 3, speed: 0 }]; sim.tick();
  assert.equal(p.hp, 5); assert.ok(p.invulnerable > 0);
  for (let i = 0; i < 26; i++) sim.tick(); assert.ok(p.x - start > 7, `${p.x - start}`);
});

test('Mail Call gathers a distant upgrade that other ships miss', () => {
  const gather = (ship, ability) => { const sim = solo(ship), p = sim.state.players[0]; p.y = 22; p.boost = 25; p.cooldown = 1e9; sim.state.pickups = [{ id: 5, x: p.x + 11, y: p.y, z: p.z - 40, type: 'rate', life: 16 }];
    for (let i = 0; i < 180; i++) { sim.setInput(0, { x: 0, z: 0, cruise: true, lift: true, ability }); sim.tick(); } return p.rate; };
  assert.equal(gather('kestrel', true), 1); assert.equal(gather('swallowtail', false), 0);
});

test('Tidal Wave is one broad forward crest that cuts through a group once each', () => {
  const sim = solo('manta'), p = sim.state.players[0]; p.y = 24; p.spread = 2; p.cooldown = 0;
  sim.state.rocks = [-1.6, 0, 1.6].map((x, i) => ({ id: 50 + i, x: p.x + x, y: p.y, z: p.z - 9 - i * 2, r: .9, hp: 2, speed: 0, seed: 1 }));
  sim.difficulty = { ...sim.difficulty, aim: false }; sim.setInput(0, { x: 0, z: 0, ability: true, lift: true }); sim.tick();
  assert.equal(sim.state.bullets.length, 1); const [wave] = sim.state.bullets; assert.ok(wave.wave && wave.r === WAVE_RADIUS && wave.vz < 0); p.cooldown = 1e9;
  for (let i = 0; i < 30; i++) sim.tick();
  assert.equal(sim.state.score, 300); assert.deepEqual(wave.struck, [50, 51, 52]);
});

test('manta glides: it sinks far more slowly than the courier', () => {
  const sink = id => { const p = flying(id, { y: 20 }); for (let i = 0; i < 90; i++) advanceFlight(p, { x: 0, z: 0, cruise: true }, STEP, i * STEP); return 20 - p.y; };
  assert.ok(sink('manta') < sink('swallowtail') * .55);
});

test('an encounter search is bounded: no single search may stall a frame', () => {
  let worst = 0;
  for (let time = 5; time < 60; time += .9) for (const world of Object.keys(WORLDS)) {
    const pilot = flying('swallowtail', { boost: 58, z: -time * 58 }); clearEncounterAnchor(pilot, time, 100, 3, 6, { world, sway: 3.5, verticalSway: 1.5, depth: 21, warning: 1.3 });
    const before = process.cpuUsage(); clearEncounterAnchor(pilot, time, 100, 3, 6, { world, sway: 3.5, verticalSway: 1.5, depth: 21, warning: 1.3 }); worst = Math.max(worst, process.cpuUsage(before).user / 1000);
  }
  assert.ok(worst < 25, `${worst.toFixed(1)} ms`);
});
