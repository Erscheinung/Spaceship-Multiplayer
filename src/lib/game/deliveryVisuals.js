import * as THREE from 'three';
import { courseFrame, FLIGHT_SPEED, worldPosition } from './course.js';
import { createEncounters } from './encounters.js';

// Places the delivery cast: creatures and letters come from encounters.js, the
// fly-through post stop from the current world. Everything is built up front
// and pooled, so an encounter never costs a frame when it appears.
const POOL = { moth: 6, parcel: 6, crab: 2, sorter: 1, letter: 12, bulb: 8 };
const RELEASE_LIMIT = 16;
const clamp01 = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const smooth = value => { const t = clamp01(value); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;
const CLOSED = { moth: 'folded', parcel: 'sealed', crab: 'guarded' };
// Seconds a finished creature stays to show its thank-you before it shrinks away.
const FAREWELL = { moth: 0, parcel: 0, crab: 1.8, sorter: 1.8 };

export function createDeliveryVisuals(scene, { reducedMotion, quality } = {}) {
  const root = new THREE.Group(); root.name = 'delivery-visuals'; root.visible = false; scene.add(root);
  const kit = createEncounters({ quality });
  const pools = new Map(), active = new Map(), alive = new Set();
  const build = kind => { const item = kit[kind](); item.kind = kind; item.group.visible = false; root.add(item.group); return item; };
  for (const [kind, count] of Object.entries(POOL)) pools.set(kind, Array.from({ length: count }, () => build(kind)));
  const claim = (id, kind) => {
    alive.add(id); let item = active.get(id);
    if (!item) { item = pools.get(kind).pop() ?? build(kind); item.group.visible = true; active.set(id, item); }
    return item;
  };

  let calm = Boolean(reducedMotion), query = null; const listener = event => { calm = event.matches; };
  if (reducedMotion === undefined && typeof matchMedia === 'function') { query = matchMedia('(prefers-reduced-motion: reduce)'); calm = query.matches; query.addEventListener?.('change', listener); }

  const basis = new THREE.Matrix4(), right = new THREE.Vector3(), up = new THREE.Vector3(), back = new THREE.Vector3();
  const routeZ = (item, time) => Number.isFinite(item?.routeDistance) ? time * FLIGHT_SPEED - item.routeDistance : (item?.z ?? 0);
  function place(object, x, y, z, time) {
    const point = worldPosition(x, y, z, time), frame = courseFrame(time * FLIGHT_SPEED - z);
    object.position.set(point.x, point.y, point.z);
    object.quaternion.setFromRotationMatrix(basis.makeBasis(right.copy(frame.right), up.copy(frame.up), back.copy(frame.forward).negate()));
  }
  const opened = target => {
    if (target.kind === 'sorter') return 1;
    if (target.stage === CLOSED[target.kind]) return 0;
    if (target.stage !== 'opening') return 1;
    return Number.isFinite(target.tell) ? smooth(target.tell) : Number.isFinite(target.triggerAt) ? 0 : 1;
  };
  // One reused object: what every creature and letter needs to animate itself.
  const state = { time: 0, dt: 0, night: 0, calm: false, open: 0, done: 0, ready: false, repairing: 0, drawers: 0, index: 0, held: 0 };
  let last = { active: false, targets: 0, releases: 0, restored: false };

  function update({ delivery, players = [], time = 0, dt = 1 / 60, night = 0, stop = null } = {}) {
    alive.clear(); root.visible = Boolean(delivery);
    Object.assign(state, { time, dt, night, calm });
    for (const target of delivery?.targets ?? []) {
      const item = claim(target.id, target.kind), since = Number.isFinite(target.completedAt) ? time - target.completedAt : -1;
      place(item.group, target.x, target.y ?? 0, routeZ(target, time), time);
      state.open = opened(target); state.done = since < 0 ? 0 : clamp01(since / .7); state.ready = Boolean(target.vulnerable) && since < 0;
      state.repairing = target.stage === 'repairing' ? clamp01(target.tell) : target.stage === 'repaired' ? 1 : 0; state.drawers = target.drawers ?? 0; state.index = target.chainIndex ?? 0;
      item.group.scale.setScalar(since < 0 ? 1 : Math.max(.04, 1 - smooth((since - FAREWELL[target.kind]) / .7)));
      item.update(state);
    }
    const releases = delivery?.releases ?? [];
    for (let i = Math.max(0, releases.length - RELEASE_LIMIT); i < releases.length; i++) {
      const release = releases[i], item = claim(release.id, release.kind === 'letter' ? 'letter' : 'bulb'), pilot = players[release.collectedBy];
      const held = release.collectedAt != null && pilot ? smooth((time - release.collectedAt) / .7) : 0;
      place(item.group, mix(release.x, pilot?.x ?? 0, held), mix(release.y ?? 0, (pilot?.y ?? 0) + .45, held), mix(routeZ(release, time), (pilot?.z ?? 0) + 2.1, held), time);
      item.group.scale.setScalar(mix(1, .2, held)); state.held = held; state.index = i; item.update(state);
    }
    for (const [id, item] of active) if (!alive.has(id)) { active.delete(id); item.group.visible = false; pools.get(item.kind).push(item); }

    const destination = delivery?.destination, restored = Boolean(delivery?.restored || destination?.deliveredAt != null);
    if (stop) {
      let lead = null; for (const player of players) if (player?.active && player.hp > 0 && (!lead || player.z < lead.z)) lead = player;
      let z = destination ? routeZ(destination, time) : 0;
      stop.group.visible = Boolean(destination) && !(delivery.endless && lead && z > lead.z + 30);
      if (stop.group.visible) {
        // A timed shift ends here: the stop flies along so its lit state is seen.
        const since = Number.isFinite(destination.deliveredAt) ? time - destination.deliveredAt : restored ? 9 : -1;
        if (restored && !delivery.endless && lead) z = mix(z, Math.min(z, lead.z - 34), smooth(since / 1.1));
        place(stop.group, 0, 0, z, time);
        stop.update({ time, dt, night, calm, lit: since < 0 ? 0 : smooth(since / .6), district: delivery.district ?? 0 });
      }
    }
    last = { active: Boolean(delivery), targets: delivery?.targets?.length ?? 0, releases: releases.length, restored };
  }

  function metrics() {
    let drawables = 0, allocatedDrawables = 0, triangles = 0;
    root.traverse(object => { if (object.isMesh || object.isLineSegments) allocatedDrawables++; });
    root.traverseVisible(object => { if (!object.isMesh) return; drawables++; triangles += (object.geometry.index?.count ?? object.geometry.attributes.position.count) / 3; });
    return { ...last, drawables, allocatedDrawables, triangles: Math.round(triangles), releaseLimit: RELEASE_LIMIT, reducedMotion: calm };
  }
  function dispose() { query?.removeEventListener?.('change', listener); root.removeFromParent(); kit.dispose(); active.clear(); pools.clear(); }
  // One of each, for the shader warm-up behind the menu.
  const samples = () => Object.keys(POOL).map(kind => pools.get(kind)[0]?.group).filter(Boolean);
  return { root, update, metrics, dispose, samples };
}
