import * as THREE from 'three';
import { createScene } from './scene.js';
import { makeRock, makePickup, makeImpactBurst, disposeObject, COLORS } from './procedural.js';
import { createShip } from './ships/index.js';
import { createProjectiles } from './projectiles.js';
import { worldPosition, courseFrame, FLIGHT_SPEED, cityObstacles } from './course.js';
import { SHIP_COLORS, flightSettings } from './settings.js';
import { normalizeLightingPreset } from './atmosphere.js';
import { createFramePacer } from './quality.js';
import { SHIPS, SHIP_IDS, shipSpec } from './ships.js';
import { Simulation, STEP, CRUISE_SPEED, advanceFlight } from './simulation.js';
import { createDeliveryVisuals } from './deliveryVisuals.js';

const REMOTE_INTERPOLATION_DELAY = 0.1;
const REMOTE_MAX_EXTRAPOLATION = 0.2;

// Where solo pilots spawn. The menu shows the ship hovering exactly here, so
// launching only moves the camera.
const HANGAR = Object.freeze({ x: -4, y: 0, z: 8, boost: 0 });

export class Engine {
  constructor(container, { onHud, onPause, onError, onGraphics = () => {}, onStats, lightingPreset = 'auto', settings = {}, paints = {} }) {
    this.settings = flightSettings(settings); this.paints = paints; this.hangarShips = new Map();
    this.world = createScene(container, { world: this.settings.world }); this.onHud = onHud; this.onPause = onPause; this.onStats = onStats;
    this.lightingPreset = normalizeLightingPreset(lightingPreset);
    this.setLightingPreset(this.lightingPreset);
    this.objects = new Map(); this.keys = new Set(); this.touch = { x: 0, z: 0 }; this.actions = { boost:false, lift:false }; this.abilityUntil = 0; this.state = null; this.hangar = { time: 0, entry: 0, direction: 1, ability: 0, stage: { x: .5, y: .5, w: .8, h: .8 } };
    this.orientationBasis = new THREE.Matrix4(); this.frameRight = new THREE.Vector3(); this.frameUp = new THREE.Vector3(); this.frameBack = new THREE.Vector3();
    this.bulletDirection = new THREE.Vector3(); this.bulletForward = new THREE.Vector3(0, 0, 1); this.bulletRotation = new THREE.Quaternion();
    this.mode = 'attract'; this.localId = 0; this.paused = false; this.destroyed = false; this.accumulator = 0; this.snapshotClock = 0; this.hudClock = 0; this.attractTime = 0;
    this.statsClock = 0; this.statsFrames = 0; this.networkStats = null; this.remoteSnapshots = []; this.remotePresentationTime = 0; this.latestSnapshotArrival = 0; this.latestSnapshotTime = 0; this.presentationOffset = { x: 0, y: 0, z: 0 };
    this.free = new Map(); this.projectiles = createProjectiles(this.world.scene); this.ships = []; this.applyFleet(this.settings);
    this.deliveryVisuals = createDeliveryVisuals(this.world.scene, { quality: this.world.quality });
    this.keydown = e => {
      if (this.mode === 'attract' || /INPUT|TEXTAREA|SELECT/.test(e.target?.tagName)) return;
      if (e.code === 'Escape' && !e.repeat) { e.preventDefault(); this.onPause(); return; }
      if (this.paused) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
      if (e.code === 'KeyE' && !e.repeat) this.triggerAbility();
      this.keys.add(e.code);
    };
    this.keyup = e => this.keys.delete(e.code);
    this.blur = () => { this.keys.clear(); this.touch = { x: 0, z: 0 }; this.actions = { boost:false, lift:false }; if (this.mode !== 'attract' && !this.paused && !this.state?.over) this.onPause(true); };
    this.visibility = () => { if (document.hidden) this.blur(); };
    // Phones drop the GPU context when memory is short or the app is switched
    // away. Hold the run, then warm the rebuilt GPU state before it resumes.
    this.contextLost = e => { e.preventDefault(); this.setPaused(true); this.lost = true; onGraphics(false); };
    this.contextBack = () => { this.world.resetCamera(); this.ready = this.warm().then(() => { this.lost = false; if (this.destroyed) return;
      // A paused loop draws nothing, so repaint the held moment once.
      if (this.paused) { this.draw(0); this.world.render(this.renderTime(), this.renderPlayer() ?? HANGAR, 0, this.state?.settings?.difficulty === 'brutal'); }
      onGraphics(true); }); };
    window.addEventListener('keydown', this.keydown); window.addEventListener('keyup', this.keyup); window.addEventListener('blur', this.blur); document.addEventListener('visibilitychange', this.visibility);
    this.world.renderer.domElement.addEventListener('webglcontextlost', this.contextLost); this.world.renderer.domElement.addEventListener('webglcontextrestored', this.contextBack);
    this.pacer = createFramePacer(); this.frame = this.frame.bind(this); this.last = performance.now(); this.raf = requestAnimationFrame(this.frame);
    this.ready = this.warm();
  }
  setLightingPreset(preset) {
    this.lightingPreset = normalizeLightingPreset(preset);
    const setPreset = this.world?.setSkyPreset ?? this.world?.setLightingPreset;
    setPreset?.call(this.world, this.lightingPreset);
    return this.lightingPreset;
  }
  start({ host = true, solo = false, network = null, settings = {} }) {
    settings = flightSettings(settings);
    cancelAnimationFrame(this.raf);
    clearInterval(this.inputTimer);
    this.network = network; this.localId = host ? 0 : 1; this.mode = host ? 'host' : 'client'; this.sim = host ? new Simulation({ solo, settings }) : null;
    if (this.sim) this.sim.state.players.forEach(p => { p.boost = CRUISE_SPEED; });
    this.settings = settings; this.setWorld(settings.world); this.applyFleet(settings, solo); this.releaseAll(); this.abilityUntil = 0; this.setLightingPreset(this.lightingPreset); this.world.resetCamera(); this.state = this.sim?.state ?? null; this.accumulator = 0; this.keys.clear(); this.paused = false;
    this.lastHudTime = null; this.previousPlayers = null; this.snapshotClock = 0; this.hudClock = 0; this.remoteInputTime = performance.now();
    this.predictedPlayer = null; this.predictionSteps = []; this.remoteSnapshots = []; this.remotePresentationTime = 0; this.latestSnapshotArrival = 0; this.latestSnapshotTime = 0; this.presentationOffset = { x: 0, y: 0, z: 0 }; this.statsClock = 0; this.statsFrames = 0;
    this.inputTimer = setInterval(() => { if (this.mode === 'client') this.network?.send({ type: 'input', input: this.paused ? { x: 0, z: 0 } : this.input() }); }, 1000 / 30);
    this.launch();
  }
  // A replay or a host's choice can land in a world that is not warm yet. The
  // flight clock waits for it, so nothing compiles while a pilot is steering.
  launch() {
    const waiting = this.ready; this.holding = true;
    void waiting.then(() => {
      if (this.destroyed || this.ready !== waiting || !this.holding) return;
      this.holding = false; if (this.paused) return;
      cancelAnimationFrame(this.raf); this.last = performance.now(); this.raf = requestAnimationFrame(this.frame);
    });
  }
  input() { const turbo = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.actions.boost; return { x: Number(this.keys.has('KeyD') || this.keys.has('ArrowRight')) - Number(this.keys.has('KeyA') || this.keys.has('ArrowLeft')) + this.touch.x, z: Number(this.keys.has('KeyS') || this.keys.has('ArrowDown')) - Number(this.keys.has('KeyW') || this.keys.has('ArrowUp')) + this.touch.z, boost:turbo, turbo, cruise:true, lift:this.keys.has('Space') || this.actions.lift, ability: performance.now() < this.abilityUntil }; }
  // The local pilot's ships stay built, so a swipe only shows and hides them.
  shipFor(owner, type, color) {
    const key = `${type}:${color}`, stored = owner === 0 ? this.hangarShips.get(type) : null;
    if (stored?.key === key) return stored;
    const ship = createShip(type, { color: SHIP_COLORS[color], owner, quality: this.world.quality });
    ship.key = key; ship.type = type; ship.group.visible = false; this.world.scene.add(ship.group);
    if (owner === 0) { stored?.dispose(); this.hangarShips.set(type, ship); }
    return ship;
  }
  applyFleet(settings, solo = false) {
    const { ships, colors } = flightSettings(settings);
    ships.forEach((type, i) => {
      const before = this.ships[i]; if (before?.key === `${type}:${colors[i]}`) return;
      const ship = this.shipFor(i, type, colors[i]);
      if (i && before) before.dispose(); else if (before) before.group.visible = false;
      ship.group.visible = i === 0 || !solo; this.ships[i] = ship;
    });
  }
  setWorld(id) {
    if (id === this.world.worldId) return;
    this.releaseAll(); this.world.setWorld(id); this.ready = this.warm();
  }
  warm() {
    for (const type of SHIP_IDS) if (!this.hangarShips.has(type)) this.shipFor(0, type, Object.hasOwn(SHIP_COLORS, this.paints[type]) ? this.paints[type] : SHIPS[type].accent);
    const fleet = [...this.hangarShips.values()].map(ship => ship.group);
    const samples = [this.pooled('r', 'orb', () => makeRock(1)), this.pooled('p', 'rate', () => makePickup('rate')), this.pooled('p', 'spread', () => makePickup('spread')), this.pooled('e', 'burst', () => makeImpactBurst(COLORS.cyan))];
    return this.world.warm([...samples, ...fleet, this.deliveryVisuals.root, ...this.deliveryVisuals.samples()]).then(() => samples.forEach((o, i) => this.recycle(['r:orb', 'p:rate', 'p:spread', 'e:burst'][i], o))).catch(() => {});
  }
  // Hangar carousel: slide the chosen ship in from the swipe direction.
  preview(settings, direction = 1) {
    if (this.mode !== 'attract') return;
    const next = flightSettings(settings), changed = next.ships[0] !== this.settings.ships[0];
    this.settings = next; this.setWorld(next.world); this.applyFleet(next);
    if (changed) { this.hangar.entry = 1; this.hangar.direction = direction; this.hangar.ability = 0; }
  }
  // A paused solo pilot may change ship without ending the run.
  swapShip(settings) {
    if (!this.sim?.solo) return;
    const next = flightSettings({ ...this.state.settings, ships: settings.ships, colors: settings.colors }), pilot = this.state.players[0];
    this.settings = this.state.settings = this.sim.settings = next; pilot.ship = next.ships[0]; pilot.ability = 0; this.abilityUntil = 0;
    this.applyFleet(next, true); this.ready = this.warm();
  }
  previewAbility() { if (this.mode === 'attract') this.hangar.ability = 1.6; }
  // Latched long enough that a quick tap always reaches a 30 Hz guest packet.
  triggerAbility() { this.abilityUntil = performance.now() + 140; }
  pooled(prefix, kind, create) { return this.free.get(`${prefix}:${kind}`)?.pop() ?? create(); }
  recycle(key, object) { object.visible = false; if (!this.free.has(key)) this.free.set(key, []); this.free.get(key).push(object); }
  releaseAll() {
    for (const [, object] of this.objects) object.obstacle ? this.world.releaseObstacle(object.obstacle, object.view) : this.recycle(object.pool, object.view);
    this.objects.clear();
  }
  // Back to the hangar without rebuilding the renderer or its world.
  attract(settings = this.settings) {
    cancelAnimationFrame(this.raf); clearInterval(this.inputTimer);
    this.mode = 'attract'; this.holding = false; this.network = null; this.sim = null; this.state = null; this.paused = false; this.localId = 0; this.previousPlayers = null; this.predictedPlayer = null; this.keys.clear();
    this.releaseAll(); this.projectiles.begin(); this.projectiles.end(); this.deliveryVisuals.update({ delivery: null, players: [], stop: this.world.stop });
    this.attractTime = 0; this.hangar.entry = 1; this.preview(settings); this.last = performance.now(); this.raf = requestAnimationFrame(this.frame);
  }
  receiveInput(input) { this.sim?.setInput(1, input); this.remoteInputTime = performance.now(); }
  // A wingmate who reconnects after the run ended still needs its ending.
  resendResult() { if (this.mode === 'host' && this.state?.over) { const { obstacles, ...snapshot } = this.sim.snapshot(); this.network?.send({ type: 'snapshot', state: snapshot }); } }
  receiveSnapshot(state) {
    if (this.mode !== 'client' || !Array.isArray(state.players) || !state.players[this.localId] || !Array.isArray(state.rocks) || !Array.isArray(state.bullets) || !Array.isArray(state.pickups) || !Array.isArray(state.effects)) return;
    if (this.state?.settings?.colors?.join() !== state.settings?.colors?.join() || this.state?.settings?.ships?.join() !== state.settings?.ships?.join()) this.applyFleet(state.settings);
    if (this.state && state.time < this.state.time) return;
    const previousPrediction = this.predictedPlayer;
    const previousTime = this.clientTime ?? state.time;
    const collision = this.state && state.players[this.localId].hp !== this.state.players[this.localId].hp;
    state.obstacles = cityObstacles(state.time, state.players.filter(p => p.active && p.hp > 0), state.settings?.world);
    this.remoteSnapshots.push({ time: state.time, players: state.players.map(p => ({ ...p })) });
    this.remoteSnapshots = this.remoteSnapshots.filter(snapshot => snapshot.time >= state.time - .6).slice(-16);
    this.latestSnapshotTime = state.time;
    this.latestSnapshotArrival = performance.now() / 1000;
    if (!this.remotePresentationTime || state.time - this.remotePresentationTime > 1) {
      this.remotePresentationTime = Math.max(0, state.time - REMOTE_INTERPOLATION_DELAY);
      this.remoteFrameTime = this.latestSnapshotArrival;
    }
    this.state = state;
    if (state.over || !this.lastHudTime || state.time - this.lastHudTime >= .1) { this.onHud(state); this.lastHudTime = state.time; }
    this.predictedPlayer = { ...state.players[this.localId] };
    this.predictionSteps = collision ? [] : (this.predictionSteps ?? []).filter(step => step.time > state.time);
    for (const step of this.predictionSteps) if (this.predictedPlayer.hp > 0) advanceFlight(this.predictedPlayer, step.input, Math.min(step.dt, step.time-state.time), step.time);
    this.clientTime = Math.max(state.time, this.predictionSteps.at(-1)?.time ?? state.time);
    if (collision) this.presentationOffset = { x: 0, y: 0, z: 0 };
    else if (previousPrediction) {
      this.presentationOffset.x = Math.max(-2, Math.min(2, this.presentationOffset.x + previousPrediction.x - this.predictedPlayer.x));
      this.presentationOffset.y = Math.max(-2, Math.min(2, this.presentationOffset.y + previousPrediction.y - this.predictedPlayer.y));
      // Positions are route-relative. A clock correction also moves the route
      // under the ship, so preserve its world distance across reconciliation.
      this.presentationOffset.z = Math.max(-8, Math.min(8, this.presentationOffset.z + previousPrediction.z - this.predictedPlayer.z + (this.clientTime - previousTime) * FLIGHT_SPEED));
    }
    if (state.over) { this.draw(1 / 60); this.world.render(state.time, state.players[this.localId]); this.setPaused(true); }
  }
  setPaused(paused) {
    if (this.destroyed || this.paused === paused) return;
    this.predictionSteps = [];
    if (this.mode === 'client' && this.state) { this.clientTime=this.state.time;this.predictedPlayer={...this.state.players[this.localId]}; }
    if (this.mode === 'client') {
      this.remoteFrameTime = performance.now() / 1000;
      this.latestSnapshotArrival = this.remoteFrameTime;
      this.remotePresentationTime = this.state?.time ?? 0;
      this.presentationOffset = { x: 0, y: 0, z: 0 };
    }
    this.paused = paused; this.keys.clear(); this.touch = { x: 0, z: 0 }; this.actions = { boost:false, lift:false }; this.accumulator = 0;
    this.sim?.setInput(0, { x: 0, z: 0 }); this.sim?.setInput(1, { x: 0, z: 0 });
    if (paused) cancelAnimationFrame(this.raf);
    else if (!this.holding) { this.last = performance.now(); this.raf = requestAnimationFrame(this.frame); }
  }
  frame(now) {
    if (this.paused || this.destroyed) return;
    if (this.pacer && !this.pacer.due(now)) { this.raf = requestAnimationFrame(this.frame); return; }
    const elapsed = now - this.last, dt = Math.min(elapsed / 1000, 0.1); this.last = now;
    this.world.governor.sample(elapsed, this.pacer?.target);
    if (this.mode === 'host') {
      this.accumulator += dt; this.sim.setInput(0, this.input());
      const inputGrace = Math.min(1000, Math.max(300, (this.network?.rtt ?? 100) * 2));
      if (now - (this.remoteInputTime ?? 0) > inputGrace) this.sim.setInput(1, { x: 0, z: 0, cruise: true });
      while (this.accumulator >= STEP) { this.previousPlayers = this.sim.state.players.map(p => ({ ...p })); this.sim.tick(); this.accumulator -= STEP; }
      this.state = this.sim.state; this.snapshotClock += dt; this.hudClock += dt;
      if (this.network && (this.snapshotClock >= 0.05 || this.state.over)) { const { obstacles, ...snapshot } = this.sim.snapshot(); this.network.send({ type: 'snapshot', state: snapshot }); this.snapshotClock = 0; }
      if (this.hudClock >= 0.1 || this.state.over) { this.onHud(this.sim.hudSnapshot()); this.hudClock = 0; }
    }
    if (this.mode === 'client' && this.state && this.predictedPlayer) {
      this.accumulator += dt;
      while (this.accumulator >= STEP && this.clientTime + STEP <= this.state.time + .2) {
        const predictionDt = STEP; this.accumulator -= STEP;
        this.clientTime += predictionDt;
        const input = this.input(); if (this.predictedPlayer.hp > 0) advanceFlight(this.predictedPlayer, input, predictionDt, this.clientTime);
        this.predictionSteps.push({ time: this.clientTime, dt: predictionDt, input });
      }
      this.accumulator = Math.min(this.accumulator, STEP);
    }
    if (this.mode === 'attract') { const h = this.hangar; h.time += dt; h.entry *= Math.exp(-dt * 6); h.ability = Math.max(0, (h.ability ?? 0) - dt); }
    this.statsClock += dt; this.statsFrames++;
    if (this.statsClock >= .5) {
      const network = this.network?.telemetry?.() ?? this.networkStats;
      this.onStats?.({ fps: Math.round(this.statsFrames / this.statsClock), packetLoss: network?.packetLoss ?? null, rtt: network?.rtt ?? null });
      this.statsClock = 0; this.statsFrames = 0;
    }
    if (this.mode === 'client') {
      const smoothing = Math.exp(-dt * 18);
      this.presentationOffset.x *= smoothing; this.presentationOffset.y *= smoothing; this.presentationOffset.z *= smoothing;
      this.advanceRemotePresentation(now);
    }
    this.draw(dt); this.world.render(this.renderTime(), this.renderPlayer() ?? HANGAR, dt, this.state?.settings?.difficulty === 'brutal', this.mode === 'attract' ? this.hangar : null);
    if (this.state?.over) { this.setPaused(true); return; }
    this.raf = requestAnimationFrame(this.frame);
  }
  renderTime() { return this.mode === 'client' && this.state ? this.clientTime ?? this.state.time : this.mode === 'host' && this.state ? Math.max(0, this.state.time - STEP + this.accumulator) : this.attractTime; }
  advanceRemotePresentation(now) {
    if (this.mode !== 'client' || !this.latestSnapshotTime || !this.latestSnapshotArrival) return;
    const age = Math.max(0, now / 1000 - this.latestSnapshotArrival);
    const desired = this.latestSnapshotTime - REMOTE_INTERPOLATION_DELAY + Math.min(age, REMOTE_INTERPOLATION_DELAY + REMOTE_MAX_EXTRAPOLATION);
    const upper = this.latestSnapshotTime + REMOTE_MAX_EXTRAPOLATION;
    const elapsed = Math.min(.1, Math.max(0, now / 1000 - (this.remoteFrameTime ?? now / 1000)));
    this.remoteFrameTime = now / 1000;
    // Adjust playback speed gently; packet arrival must not directly move the
    // presentation clock forward by a whole snapshot or a burst of snapshots.
    const rate = Math.max(.8, Math.min(1.2, 1 + (desired - this.remotePresentationTime) * 2));
    this.remotePresentationTime = Math.max(this.remotePresentationTime, Math.min(upper, this.remotePresentationTime + elapsed * rate));
  }
  remotePlayer(id) {
    if (this.mode !== 'client' || id === this.localId || this.remoteSnapshots.length === 0) return this.state?.players[id];
    // Keep a small authoritative presentation buffer for the wingmate. Local
    // input remains predicted immediately; only the remote pilot is delayed a
    // fraction of a snapshot so packet jitter does not read as rubber-banding.
    // Keep a presentation clock behind the newest authoritative state. It
    // advances from wall time during a short packet gap, then extrapolates
    // only a bounded distance instead of jumping to each late snapshot.
    const fallbackTarget = Math.min(this.state.time, this.renderTime() - REMOTE_INTERPOLATION_DELAY);
    const snapshots = this.remoteSnapshots;
    const target = Math.max(snapshots[0].time, Math.min(snapshots.at(-1).time + REMOTE_MAX_EXTRAPOLATION, this.remotePresentationTime > 0 ? this.remotePresentationTime : fallbackTarget));
    let before = snapshots[0], after = snapshots.at(-1);
    for (let i = 0; i < snapshots.length; i++) {
      if (snapshots[i].time <= target) before = snapshots[i];
      if (snapshots[i].time >= target) { after = snapshots[i]; break; }
    }
    const a = before.players[id], b = after.players[id];
    if (!a || !b) return this.state?.players[id];
    const span = after.time - before.time;
    const t = span > 0 ? Math.max(0, Math.min(1, (target - before.time) / span)) : 1;
    const lerp = (key, fallback = 0) => (a[key] ?? fallback) + ((b[key] ?? fallback) - (a[key] ?? fallback)) * t;
    const result = { ...b, x: lerp('x'), z: lerp('z'), y: lerp('y'), vx: lerp('vx'), vy: lerp('vy'), boost: lerp('boost') };
    const extrapolated = Math.max(0, target - after.time);
    result.x += result.vx * extrapolated;
    result.y += result.vy * extrapolated;
    result.z -= result.boost * extrapolated;
    // The world is rendered at the local prediction clock. Compensate for
    // that route-frame difference while retaining the remote pilot's own
    // authoritative motion above.
    result.z += (this.renderTime() - target) * FLIGHT_SPEED;
    return result;
  }
  hostPlayer(id) {
    const b = this.state?.players[id], a = this.previousPlayers?.[id];
    if (!a || !b) return b;
    const t = Math.min(1, this.accumulator / STEP), p = { ...b };
    for (const key of ['x', 'y', 'z', 'vx', 'vy', 'boost']) p[key] = a[key] + (b[key] - a[key]) * t;
    return p;
  }
  renderPlayer() {
    if (this.mode === 'host') return this.hostPlayer(this.localId);
    if (this.mode !== 'client' || !this.predictedPlayer) return this.state?.players[this.localId];
    return { ...this.predictedPlayer, x: this.predictedPlayer.x + this.presentationOffset.x, y: this.predictedPlayer.y + this.presentationOffset.y, z: this.predictedPlayer.z + this.presentationOffset.z };
  }
  draw(dt) {
    const time = this.renderTime(), age = time - (this.state?.time ?? time);
    const orient = (object, z) => {
      const f=courseFrame(time*FLIGHT_SPEED-z);
      this.frameRight.set(f.right.x,f.right.y,f.right.z); this.frameUp.set(f.up.x,f.up.y,f.up.z); this.frameBack.set(-f.forward.x,-f.forward.y,-f.forward.z);
      object.quaternion.setFromRotationMatrix(this.orientationBasis.makeBasis(this.frameRight,this.frameUp,this.frameBack));
    };
    const presentedPlayers = [];
    const attract = this.mode === 'attract', night = this.world.lighting?.night ?? 0;
    this.ships.forEach((model, i) => {
      const ship = model.group;
      if (attract) {
        ship.visible = i === 0; if (i) return;
        const h = this.hangar, slide = h.entry * h.direction * 9, point = worldPosition(HANGAR.x + slide, HANGAR.y + Math.sin(h.time * 1.4) * .12, HANGAR.z, time);
        ship.position.set(point.x, point.y, point.z); orient(ship, HANGAR.z);
        ship.rotateZ(-h.entry * h.direction * .9 + Math.sin(h.time * .9) * .07); ship.scale.setScalar(1);
        const spec = shipSpec({ ship: model.type }), ability = h.ability > 0 ? Math.min(spec.duration, h.ability) : 0;
        model.update({ time: h.time, dt, x: 0, vx: 0, vy: 0, boost: 25, surge: ability ? .8 : .1, ability, abilityDir: 1, abilityTime: ability ? spec.duration - ability : 0, duration: spec.duration, charge: 1, invulnerable: false, night });
        return;
      }
      const remote = this.mode === 'client' && i !== this.localId;
      const source = remote ? this.remotePlayer(i) : this.mode === 'host' ? this.hostPlayer(i) : this.state?.players[i];
      const extrapolation = remote || this.mode === 'host' ? 0 : age;
      const p = this.mode === 'client' && i === this.localId ? this.renderPlayer() : source ? {...source, z:source.z-(source.boost ?? 0)*extrapolation, x:source.x+(source.vx ?? 0)*extrapolation} : null; ship.visible = Boolean(p) && p.active && p.hp > 0;
      presentedPlayers[i] = p; if (!ship.visible) return;
      const z = p.z, point = worldPosition(p.x, (p.y ?? 0) + Math.sin(time*2.6+i)*.07, z, time);
      ship.position.set(point.x,point.y,point.z);orient(ship,z);
      const bank=Math.max(-1.15,Math.min(1.15,-(p.vx ?? 0)/13));
      ship.rotateZ(bank*.8);ship.rotateY(bank*.13);ship.rotateX((p.vy ?? 0)*.028);
      // Brief invulnerability blinks the hull; a dash shows its own roll.
      const spec = shipSpec(p);
      model.update({ time, dt, x: p.x, vx: p.vx ?? 0, vy: p.vy ?? 0, boost: p.boost ?? 0, surge: Math.max(0, ((p.boost ?? 0) - 25) / (spec.boost - 25)), ability: p.ability ?? 0, abilityDir: p.abilityDir ?? 0, abilityTime: p.ability > 0 ? spec.duration - p.ability : 0, duration: spec.duration, charge: p.charge ?? 1, invulnerable: p.invulnerable > 0, night });
    });
    this.deliveryVisuals.update({ delivery: this.state?.delivery ?? null, players: presentedPlayers, time, dt, night, stop: this.world.stop });

    const alive = this.alive ??= new Set(); alive.clear();
    const place = (object, x, y, z) => { const point = worldPosition(x, y, z, time); object.position.set(point.x, point.y, point.z); orient(object, z); };
    const sync = (items, prefix, kindOf, create, speed, update) => {
      for (const entity of items) {
        const key = prefix + entity.id; alive.add(key); let slot = this.objects.get(key);
        if (!slot) {
          const kind = kindOf(entity), view = this.pooled(prefix, kind, () => create(entity)); view.visible = true;
          if (!view.parent) this.world.scene.add(view);
          slot = { view, pool: `${prefix}:${kind}`, hp: entity.hp, hitUntil: 0 }; this.objects.set(key, slot);
        }
        place(slot.view, entity.x, entity.y ?? 0, entity.z + speed(entity) * age); update(slot.view, entity, slot);
      }
    };
    for (const b of this.state?.obstacles ?? cityObstacles(time, undefined, this.settings.world)) {
      const key = 't' + b.id; alive.add(key); let slot = this.objects.get(key);
      if (!slot) { slot = { view: this.world.acquireObstacle(b.type), obstacle: b.type }; this.objects.set(key, slot); }
      place(slot.view, b.x, b.kind === 'gate' ? b.y : 0, b.z + FLIGHT_SPEED * age);
    }
    // A lamp already dodged shrinks away before it can fill the lens.
    const eye = this.world.camera.position, lens = o => Math.min(1, Math.max(.001, (o.position.distanceTo(eye) - 3.5) / 6));
    sync(this.state?.rocks ?? [], 'r', () => 'orb', r => makeRock(r.seed), r => r.speed, (o, r, slot) => {
      if (r.hp < slot.hp) slot.hitUntil = time + .16; slot.hp = r.hp;
      const hit = Math.max(0, (slot.hitUntil - time) / .16);
      o.children[0].material.uniforms.hot.value = hit; o.scale.setScalar(r.r * (1 + hit * .12) * lens(o)); o.rotateX(time*r.spin); o.rotateY(time*.3); });
    sync(this.state?.pickups ?? [], 'p', p => p.type, p => makePickup(p.type), () => 1.8, o => { o.rotateY(Math.sin(time * 2.2) * .6); o.rotateZ(Math.sin(time * 1.7) * .12); o.position.y += Math.sin(time * 4) * .1; });
    sync(this.state?.effects ?? [], 'e', () => 'burst', e => makeImpactBurst(COLORS[e.color]), () => 0, (o, e) => { o.material.color.set(COLORS[e.color] ?? 0xffc96b).multiplyScalar(3); o.scale.setScalar((0.45 - e.life) * 7 + 0.4); o.material.opacity = e.life / 0.45; o.rotateY(time*2); });
    this.projectiles.begin();
    const shot = this.shot ??= new THREE.Object3D();
    for (const b of this.state?.bullets ?? []) {
      place(shot, b.x + b.vx * age, (b.y ?? 0) + (b.vy ?? 0) * age, b.z + b.vz * age);
      if (!b.wave) shot.quaternion.multiply(this.bulletRotation.setFromUnitVectors(this.bulletForward,this.bulletDirection.set(b.vx,b.vy ?? 0,b.vz).normalize()));
      this.projectiles.put(shot.position, shot.quaternion, SHIP_COLORS[this.state.settings?.colors?.[b.owner]] ?? COLORS.cyan, b.wave);
    }
    this.projectiles.end();
    for (const [key, slot] of this.objects) if (!alive.has(key)) { slot.obstacle ? this.world.releaseObstacle(slot.obstacle, slot.view) : this.recycle(slot.pool, slot.view); this.objects.delete(key); }
  }
  destroy() {
    this.destroyed = true; cancelAnimationFrame(this.raf); clearInterval(this.inputTimer);
    window.removeEventListener('keydown', this.keydown); window.removeEventListener('keyup', this.keyup); window.removeEventListener('blur', this.blur); document.removeEventListener('visibilitychange', this.visibility);
    this.world.renderer.domElement.removeEventListener('webglcontextlost', this.contextLost); this.world.renderer.domElement.removeEventListener('webglcontextrestored', this.contextBack); this.deliveryVisuals.dispose(); this.releaseAll(); for (const list of this.free.values()) for (const o of list) disposeObject(o); new Set([...this.ships, ...this.hangarShips.values()]).forEach(ship => ship.dispose()); this.projectiles.dispose(); this.world.dispose();
  }
}
