import { DIFFICULTIES, flightSettings } from './settings.js';
import { shipSpec, advanceAbility, abilityActive, magnetReach, WAVE_RADIUS } from './ships.js';
import { cityObstacles, hitsBuilding, courseFrame, BEND_DRIFT, FLIGHT_SPEED } from './course.js';
import { advanceDelivery, clearEncounterAnchor, forwardSightlineClear, deliverySightlineClear, collectDelivery, createDeliveryState, deliveryAimTargets, finishDelivery, hitDeliveryTargets } from './delivery.js';
export const BOUNDS = { x: 13, zMin: -12, zMax: 13 };
export const STEP = 1 / 60;
// The former boost pace is now the everyday cruise pace. `boost` remains a
// transient extra so snapshots and prediction retain their existing shape.
export const CRUISE_SPEED = 25;
export const BOOST_SPEED = 58;
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z, (a.y ?? 0) - (b.y ?? 0));
// Assisted fire is deliberately a forward-only aid.  The route's flight
// direction is -z, so a rock must be within this cone before it can influence
// the shot direction.  Keeping the cone narrow prevents targets above, below
// or beside the ship from producing visibly implausible aim corrections.
const assistedAimRange = 110;
const assistedAimCos = Math.cos(Math.PI / 6); // 30 degree half-angle.
const assistedTarget = (pilot, rocks, obstacles, time) => rocks.reduce((best, rock) => {
  if (rock.hp <= 0) return best;
  const dx = rock.x - pilot.x;
  const dy = (rock.y ?? 0) - (pilot.y ?? 0);
  const dz = rock.z - pilot.z;
  const forward = -dz;
  const length = Math.hypot(dx, dy, dz);
  // Reject rocks behind the pilot, outside the useful forward window, or
  // outside the 3D cone.  A center-point test keeps target selection stable
  // and leaves the projectile collision radius to handle visible overlap.
  if (forward <= 0 || forward > assistedAimRange || forward / Math.max(length, 1e-8) < assistedAimCos) return best;
  if (best && length >= distance(pilot, best)) return best;
  return forwardSightlineClear(pilot, rock, obstacles, time) ? rock : best;
}, null);
// Include the ship's travel between steps so a fast pass cannot skip an orb.
const pickupRadius = 2.4; // Ship hull plus the visible pickup ring.
// Collision envelope follows the visible delta hull, excluding the exhaust
// flames. `y` and `z` offsets put the envelope around the canopy and fuselage.
const shipHull = { x: 1.75, y: 0.45, z: 1.6, offsetY: 0.25, offsetZ: -0.4 };
function sweptDistance(start, end, point) {
  // Missing altitude means ground level throughout the snapshot protocol.
  // Reject malformed coordinates rather than letting NaN turn a comparison
  // into a spurious hit on every projectile in the frame.
  start = { x: start.x, y: start.y ?? 0, z: start.z };
  end = { x: end.x, y: end.y ?? 0, z: end.z };
  if (![start.x, start.y, start.z, end.x, end.y, end.z, point.x, point.y ?? 0, point.z].every(Number.isFinite)) return Infinity;
  const dx = end.x - start.x, dy = end.y - start.y, dz = end.z - start.z;
  const t = clamp(((point.x - start.x) * dx + ((point.y ?? 0) - start.y) * dy + (point.z - start.z) * dz) / Math.max(1e-8, dx * dx + dy * dy + dz * dz), 0, 1);
  return Math.hypot(point.x - start.x - dx * t, (point.y ?? 0) - start.y - dy * t, point.z - start.z - dz * t);
}
function sweptRockContact(playerStart, playerEnd, rockStart, rockEnd, rockRadius) {
  const xRadius = shipHull.x + rockRadius;
  const yRadius = shipHull.y + rockRadius;
  const zRadius = shipHull.z + rockRadius;
  // Scale into a unit sphere, then sweep the relative player/rock segment.
  // This catches fast approaches and respects the ship's broad, flat shape.
  const start = {
    x: (playerStart.x - rockStart.x) / xRadius,
    y: (playerStart.y + shipHull.offsetY - (rockStart.y ?? 0)) / yRadius,
    z: (playerStart.z + shipHull.offsetZ - rockStart.z) / zRadius
  };
  const end = {
    x: (playerEnd.x - rockEnd.x) / xRadius,
    y: (playerEnd.y + shipHull.offsetY - (rockEnd.y ?? 0)) / yRadius,
    z: (playerEnd.z + shipHull.offsetZ - rockEnd.z) / zRadius
  };
  return sweptDistance(start, end, { x: 0, y: 0, z: 0 }) <= 1;
}
const player = (id, active, ship) => ({ id, active, ship, charge: 1, ability: 0, abilityDir: 0, x: id ? 4 : -4, z: 8, y: 0, vy: 0, vx: 0, boost: 0, travel: 0, hp: 5, rate: 0, spread: 0, cooldown: 0, invulnerable: 2 });

// Shared movement for authoritative steps and guest visual prediction.
export function advanceFlight(p, input, dt, time) {
  const spec = shipSpec(p), length = Math.max(1, Math.hypot(input.x, input.z));
  advanceAbility(p, input, dt);
  const target = input.turbo ? spec.boost : input.cruise ? CRUISE_SPEED : input.boost ? 25 : 0;
  p.boost += (target - p.boost) * (1 - Math.exp(-dt * (target > 0 ? 2.4 : 1.1)));
  const speed = p.boost;
  p.travel += speed * dt;
  const curve = courseFrame(time * FLIGHT_SPEED - p.z).curvature;
  const rolling = abilityActive(p, 'swallowtail');
  let sideways = input.x / length * spec.steer - curve * (FLIGHT_SPEED + speed) ** 2 * BEND_DRIFT;
  if (rolling && p.abilityDir) sideways = p.abilityDir * 30;
  // The world edge is a cushion of rising air, not an invisible wall: outward
  // motion fades across the last few metres and the ship is eased back.
  const edge = clamp((Math.abs(p.x) - 10.5) / (BOUNDS.x - 10.5), 0, 1), out = Math.sign(p.x);
  if (sideways * out > 0) sideways *= 1 - edge;
  sideways -= out * edge * edge * 7;
  p.vx += (sideways - p.vx) * (1 - Math.exp(-dt * (rolling ? 16 : spec.response)));
  p.x += p.vx * dt;
  if (Math.abs(p.x) > BOUNDS.x) { p.x = out * BOUNDS.x; p.vx = 0; }
  p.z = clamp(p.z + input.z / length * 11 * dt - speed * dt, BOUNDS.zMin - p.travel, BOUNDS.zMax - p.travel);
  const vertical = rolling && !p.abilityDir ? 17 : input.lift ? spec.climb : -spec.sink;
  p.vy += (vertical - p.vy) * (1 - Math.exp(-dt * (rolling ? 12 : 3.5)));
  p.y = clamp(p.y + p.vy * dt, 0, 28);
  if (p.y === 0 || p.y === 28) p.vy = 0;
}

// This module has no browser dependencies. Only the host advances it.
export class Simulation {
  constructor({ solo = false, random = Math.random, settings = {} } = {}) {
    this.solo = solo;
    this.settings = flightSettings(settings); this.difficulty = DIFFICULTIES[this.settings.difficulty];
    this.random = random; this.nextId = 1; this.spawnClock = 0;
    this.cleanFlight = [0, 0];
    this.inputs = [{ x: 0, z: 0 }, { x: 0, z: 0 }];
    this.state = { settings: this.settings, time: 0, score: 0, wave: 1, over: false, players: [player(0, true, this.settings.ships[0]), player(1, !solo, this.settings.ships[1])], rocks: [], bullets: [], pickups: [], effects: [], obstacles: cityObstacles(0, undefined, this.settings.world), delivery: this.settings.mode === 'delivery' ? createDeliveryState(solo, this.settings.world) : null };
  }
  setInput(id, input) {
    if (!this.inputs[id] || !input || !Number.isFinite(input.x) || !Number.isFinite(input.z)) return;
    const length = Math.max(1, Math.hypot(input.x, input.z));
    this.inputs[id] = { x: input.x / length, z: input.z / length, boost: input.boost === true, turbo: input.turbo === true, cruise: input.cruise === true, lift: input.lift === true, ability: input.ability === true };
  }
  spawnRock() {
    if (this.state.rocks.length >= 60) return;
    const pilots = this.state.players.filter(p => p.active && p.hp > 0);
    const pilot = pilots[Math.floor(this.random() * pilots.length)] ?? this.state.players[0];
    const r = 0.65 + this.random() * 0.85;
    const anchor = clearEncounterAnchor(pilot, this.state.time, 65, clamp(pilot.x + (this.random() - .5) * 12, -11, 11), clamp(pilot.y + (this.random() - .5) * 5, 0, 26), { padding: r, world: this.settings.world });
    if (!anchor) return;
    this.state.rocks.push({ id: this.nextId++, x: anchor.x, z: pilot.z - anchor.approach, y: anchor.y, r,
      hp: Math.ceil(r * 2), speed: (5 + Math.min(this.state.wave, 12) * .75 + this.random() * 2) * this.difficulty.speed,
      seed: Math.floor(this.random() * 100000), spin: this.random() * 2 - 1 });
  }
  burst(x, z, color, y = 0) { this.state.effects.push({ id: this.nextId++, x, z, y, color, life: 0.45 }); }
  tick(dt = STEP) {
    const s = this.state;
    if (s.over) return;
    const hullBefore = s.players.map(p => p.hp);
    const positionsBefore = s.players.map(p => ({ x: p.x, y: p.y ?? 0, z: p.z }));
    s.time += dt; s.obstacles = cityObstacles(s.time, s.players.filter(p => p.active && p.hp > 0), this.settings.world); s.wave = 1 + Math.floor(s.time / 25);
    let deliveryMotion = null;
    const deliveryCallbacks = { random: this.random, score: points => { s.score += points; }, effect: (x, z, color, y) => this.burst(x, z, color, y) };
    if (s.delivery) deliveryMotion = advanceDelivery(s.delivery, { time: s.time, dt, players: s.players, callbacks: deliveryCallbacks });
    this.spawnClock -= dt;
    if (this.spawnClock <= 0) {
      this.spawnRock();
      this.spawnClock = s.delivery ? Math.max(.5, this.difficulty.spawn * .65) : Math.max(.12, this.difficulty.spawn - s.time * .004);
    }
    for (const p of s.players) {
      if (!p.active || p.hp <= 0) continue;
      const input = this.inputs[p.id];
      advanceFlight(p, input, dt, s.time);
      if (abilityActive(p, 'swallowtail')) p.invulnerable = Math.max(p.invulnerable, p.ability + .1);
      p.invulnerable = Math.max(0, p.invulnerable - dt); p.cooldown -= dt;
      // Encounter work gets first refusal; everyday orbs fill the space
      // between tells. Both candidates obey forward and city visibility.
      const target = p.cooldown <= 0 && this.difficulty.aim ? (s.delivery && assistedTarget(p, deliveryAimTargets(s.delivery, p), s.obstacles, s.time)) || assistedTarget(p, s.rocks, s.obstacles, s.time) : null;
      if (p.cooldown <= 0) {
        p.cooldown = Math.max(0.11, 0.3 * Math.pow(0.83, p.rate));
        const direction = this.difficulty.aim && target ? { x: target.x-p.x, y: (target.y ?? 0)-p.y, z: target.z-p.z } : { x:0, y:0, z:-1 };
        const length = Math.max(.001, Math.hypot(direction.x,direction.y,direction.z));
        const nx = direction.x / length, ny = direction.y / length, nz = direction.z / length;
        // Manta waves trade the fan for one broad crest that keeps travelling.
        const wave = abilityActive(p, 'manta');
        const count = wave ? 1 : 1 + p.spread * 2;
        for (let i = 0; i < count; i++) {
          const a = (i - (count - 1) / 2) * .14;
          const vx = nx, vz = nz;
          // Start just beyond the ship's nose so shots cannot appear to come
          // from inside the hull, especially while the pilot is boosting.
          const spawnAhead = 1.7;
          s.bullets.push({ id:this.nextId++, owner:p.id, x:p.x + nx * spawnAhead, y:p.y + ny * spawnAhead, z:p.z + nz * spawnAhead,
            vx:(vx*Math.cos(a)-vz*Math.sin(a))*46, vy:ny*46, vz:(vx*Math.sin(a)+vz*Math.cos(a))*46-p.boost, life:2, ...(wave ? { wave: true, r: WAVE_RADIUS, struck: [] } : {}) });
        }
      }
    }
    const bulletsBefore = new Map(s.bullets.map(bullet => [bullet.id, { x: bullet.x, y: bullet.y ?? 0, z: bullet.z }]));
    const rocksBefore = s.rocks.map(r => ({ x: r.x, y: r.y ?? 0, z: r.z }));
    for (const r of s.rocks) r.z += r.speed * dt;
    for (const b of s.bullets) {
      b.y = (b.y ?? 0) + (b.vy ?? 0) * dt; b.x += b.vx * dt; b.z += b.vz * dt; b.life -= dt;
      if (!deliverySightlineClear(bulletsBefore.get(b.id) ?? b, b, s.obstacles, .17)) { b.life = 0; continue; }
      for (let index = 0; index < s.rocks.length; index++) {
        const r = s.rocks[index];
        const start = bulletsBefore.get(b.id) ?? b;
        const relativeStart = { x: start.x - rocksBefore[index].x, y: start.y - rocksBefore[index].y, z: start.z - rocksBefore[index].z };
        const relativeEnd = { x: b.x - r.x, y: (b.y ?? 0) - (r.y ?? 0), z: b.z - r.z };
        if (r.hp <= 0 || sweptDistance(relativeStart, relativeEnd, { x: 0, y: 0, z: 0 }) > r.r + (b.r ?? .25) || b.struck?.includes(r.id)) continue;
        if (b.wave) { r.hp = Math.max(0, r.hp - 2); b.struck.push(r.id); } else { r.hp--; b.life = 0; }
        if (r.hp > 0) this.burst(r.x, r.z, 'orange', r.y);
        if (r.hp <= 0) {
          s.score += 100; this.burst(r.x, r.z, 'orange', r.y);
          if (this.random() < 0.42) s.pickups.push({ id: this.nextId++, x: r.x, y: r.y ?? 0, z: r.z, type: this.random() < 0.5 ? 'rate' : 'spread', life: 16 });
        }
        if (!b.wave) break;
      }
    }
    if (s.delivery) {
      hitDeliveryTargets(s.delivery, { bullets: s.bullets, bulletStarts: bulletsBefore, targetStarts: deliveryMotion.targetStarts, time: s.time, callbacks: deliveryCallbacks });
      collectDelivery(s.delivery, { players: s.players, playerStarts: positionsBefore, releaseStarts: deliveryMotion.releaseStarts, destinationStart: deliveryMotion.destinationStart, time: s.time, dt, callbacks: deliveryCallbacks });
    }
    for (const p of s.players) {
      if (!p.active || p.hp <= 0) continue;
      for (let i = 0; i < s.rocks.length; i++) {
        const r = s.rocks[i];
        if (r.hp > 0 && p.invulnerable <= 0 && sweptRockContact(positionsBefore[p.id], p, rocksBefore[i], r, r.r)) {
          p.hp = this.solo ? 5 : Math.max(0, p.hp - this.difficulty.damage); p.invulnerable = 1.5; r.hp = 0; this.burst(p.x, p.z, p.id ? 'magenta' : 'cyan', p.y);
        }
      }
      for (const building of s.obstacles) {
        if (hitsBuilding(p, building)) {
          if (p.invulnerable <= 0) { p.hp = this.solo ? 5 : Math.max(0, p.hp - this.difficulty.damage); p.invulnerable = 1.5; this.burst(p.x, p.z, p.id ? 'magenta' : 'cyan', p.y); }
          p.boost *= .4;
          if (building.kind === 'gate') {
            p.y = clamp(building.y + (p.y < building.y ? -1 : 1) * (building.height / 2 + .8), 0, 28); p.vy = 0;
          } else {
            const direction = p.x < building.x ? -1 : 1;
            p.x = clamp(building.x + direction * (building.width / 2 + 1), -BOUNDS.x, BOUNDS.x); p.vx = direction * 4;
          }
        }
      }
      for (const drop of s.pickups) {
        if (drop.life <= 0) continue;
        const d = distance(p, drop);
        const crossed = sweptDistance(positionsBefore[p.id], p, drop) <= pickupRadius;
        if (d < magnetReach(p)) {
          const pull = 1 - Math.exp(-dt * (abilityActive(p, 'kestrel') ? 11 : 4));
          drop.x += (p.x - drop.x) * pull; drop.z += (p.z - drop.z) * pull; drop.y = (drop.y ?? 0) + (p.y - (drop.y ?? 0)) * pull;
        }
        if (crossed || distance(p, drop) <= pickupRadius) { p[drop.type] = Math.min(drop.type === 'rate' ? 8 : 2, p[drop.type] + 1); drop.life = 0; this.burst(drop.x, drop.z, 'cyan', drop.y); }
      }
    }
    for (const d of s.pickups) { d.z += dt * 1.8; d.life -= dt; }
    for (const e of s.effects) e.life -= dt;
    const nearby = e => s.players.some(p => p.active && p.hp > 0 && e.z < p.z + 40 && e.z > p.z - 220);
    s.rocks = s.rocks.filter(r => r.hp > 0 && nearby(r));
    s.bullets = s.bullets.filter(b => b.life > 0);
    s.pickups = s.pickups.filter(d => d.life > 0 && nearby(d));
    s.effects = s.effects.filter(e => e.life > 0);
    for (const p of s.players) {
      if (!p.active || p.hp <= 0 || p.hp >= 5 || p.hp < hullBefore[p.id] || !this.difficulty.repairSeconds) {
        this.cleanFlight[p.id] = 0;
      } else {
        this.cleanFlight[p.id] += dt;
        if (this.cleanFlight[p.id] >= this.difficulty.repairSeconds) {
          p.hp++; this.cleanFlight[p.id] = 0; this.burst(p.x, p.z, 'cyan', p.y);
        }
      }
    }
    const allPilotsLost = s.players.every(p => !p.active || p.hp <= 0);
    s.over = s.delivery ? finishDelivery(s.delivery, { time: s.time, players: s.players, allPilotsLost }) : allPilotsLost;
  }
  // The HUD never reads entities; cloning hundreds of them ten times a second
  // only made garbage.
  hudSnapshot() { const { rocks, bullets, pickups, effects, obstacles, ...hud } = this.state; return structuredClone(hud); }
  snapshot() { return structuredClone(this.state); }
}
