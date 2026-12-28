import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { FXAAShader } from 'three/addons/shaders/FXAAShader.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { disposeObject } from './procedural.js';
import { worldPosition, courseFrame, cityObstacles, FLIGHT_SPEED, OBSTACLE_TYPES } from './course.js';
import { createAtmosphere } from './atmosphere.js';
import { detectQuality, createResolutionGovernor } from './quality.js';
import { WORLD_MODULES } from './worlds/index.js';

// Hangar camera per world: turn around the ship, and height over distance.
// The Postlands look out to open sky, Lantern Circuit looks down its street.
const HANGAR_VIEW = { postlands: [.52, .27], lantern: [-.32, -.08] };

export function createScene(container, { clock, quality = detectQuality(), world = 'postlands' } = {}) {
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xa5ddd6, 80, 260);
  // The phone tier renders straight to the canvas: tile GPUs resolve MSAA
  // almost for free, while every full-screen pass costs them dearly.
  const renderer = new THREE.WebGLRenderer({ antialias: !quality.bloom, powerPreference: 'high-performance' });
  const maxRatio = Math.min(window.devicePixelRatio || 1, quality.dpr);
  renderer.setPixelRatio(maxRatio); renderer.toneMapping = THREE.NoToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
  renderer.domElement.setAttribute('aria-label', 'Neon Wing illustrated 3D city flight'); container.appendChild(renderer.domElement);
  const camera = new THREE.PerspectiveCamera(65, 1, .3, quality.far + 420);
  const hemisphere = new THREE.HemisphereLight(0xffffff, 0x789597, 2.2); scene.add(hemisphere);
  const sun = new THREE.DirectionalLight(0xffefd3, 2.4); sun.castShadow = true; sun.shadow.mapSize.set(quality.shadow, quality.shadow);
  Object.assign(sun.shadow.camera, { left: -46, right: 46, top: 56, bottom: -56, near: 1, far: 190 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .06; scene.add(sun, sun.target);
  const sightGeometry = new THREE.BufferGeometry().setFromPoints([[-.8, 0], [-.25, 0], [.25, 0], [.8, 0], [0, -.8], [0, -.25], [0, .25], [0, .8]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
  const sight = new THREE.LineSegments(sightGeometry, new THREE.LineBasicMaterial({ color: 0xfff4d9, depthTest: false, transparent: true, opacity: .9 })); sight.renderOrder = 10; scene.add(sight);
  let composer = null, bloom = null, output = null, antialias = null;
  if (quality.bloom) {
    composer = new EffectComposer(renderer); composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), .16, .3, 1.1); composer.addPass(bloom); output = new OutputPass(); composer.addPass(output); antialias = new ShaderPass(FXAAShader); composer.addPass(antialias);
  }
  const atmosphere = createAtmosphere(scene, hemisphere, sun, bloom ?? { strength: 0 }, clock);
  let portrait = false, initialized = false, frames = 0;
  const resize = () => {
    const w = container.clientWidth, h = container.clientHeight; if (!w || !h) return;
    camera.aspect = w / h; portrait = camera.aspect < .85; camera.fov = portrait ? 76 : 63; camera.updateProjectionMatrix();
    renderer.setSize(w, h); composer?.setSize(w, h);
    const ratio = renderer.getPixelRatio(); antialias?.uniforms.resolution.value.set(1 / (w * ratio), 1 / (h * ratio));
  };
  const governor = createResolutionGovernor({ max: maxRatio, min: Math.min(maxRatio, quality.minDpr) }, ratio => { renderer.setPixelRatio(ratio); composer?.setPixelRatio(ratio); resize(); });
  const observer = new ResizeObserver(resize); observer.observe(container); resize();

  // Exactly one world is alive. Its obstacle landmarks are built once per
  // type; later copies are clones that share geometry, material and textures.
  let current = null, currentId = null, stop = null, prototypes = new Map(), idle = new Map();
  function clearWorld() {
    if (!current) return;
    stop?.group.removeFromParent(); stop = null; current.dispose(); for (const list of idle.values()) for (const o of list) o.removeFromParent();
    prototypes.forEach(o => disposeObject(o)); prototypes = new Map(); idle = new Map(); current = null;
  }
  function setWorld(id) {
    if (id === currentId) return current;
    clearWorld(); currentId = id;
    current = WORLD_MODULES[id]({ scene, renderer, camera, quality });
    atmosphere.setPalette(current.sky);
    for (const piece of OBSTACLE_TYPES[id]) prototypes.set(piece.type, current.obstacle(piece));
    stop = current.stop?.() ?? null; if (stop) { stop.group.visible = false; scene.add(stop.group); }
    initialized = false;
    return current;
  }
  const acquireObstacle = type => { const free = idle.get(type)?.pop(); if (free) { free.visible = true; return free; } const o = prototypes.get(type).clone(); scene.add(o); return o; };
  const releaseObstacle = (type, o) => { o.visible = false; if (!idle.has(type)) idle.set(type, []); idle.get(type).push(o); };

  const draw = () => composer ? composer.render() : renderer.render(scene, camera);
  // Compile every program and upload every buffer behind the menu, so the
  // first bell tower, bullet or impact never costs a frame in flight.
  async function warm(extra = []) {
    const id = currentId;
    await Promise.all(current.ready ? [current.ready] : []);
    if (id !== currentId) return;
    const stage = new THREE.Group(), hidden = [];
    for (const o of prototypes.values()) stage.add(o);
    for (const o of [...extra, ...(stop ? [stop.group] : [])]) { if (!o.visible) { o.visible = true; hidden.push(o); } if (!o.parent) stage.add(o); }
    stage.position.copy(camera.position).add(camera.getWorldDirection(new THREE.Vector3()).multiplyScalar(60)); scene.add(stage);
    const culled = []; scene.traverse(o => { if (o.frustumCulled) { o.frustumCulled = false; culled.push(o); } });
    try { await renderer.compileAsync(scene, camera); if (id === currentId) { const target = new THREE.WebGLRenderTarget(16, 16); renderer.setRenderTarget(target); renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera); renderer.setRenderTarget(null); target.dispose(); } }
    finally { for (const o of culled) o.frustumCulled = true; for (const o of hidden) o.visible = false; stage.removeFromParent(); for (const o of [...stage.children]) stage.remove(o); }
  }

  const look = new THREE.Vector3(), desired = new THREE.Vector3(), cameraUp = new THREE.Vector3(), sway = new THREE.Vector3(), chased = new THREE.Vector3(), trail = new THREE.Vector3();
  const pose = { rise: .27, angle: 0, radius: 8, x: 0, y: 0 }; let swoop = 0, clockTime = 0;
  function orbit(frame, point, angle, radius, height) {
    const ahead = Math.cos(angle) * radius, aside = Math.sin(angle) * radius;
    for (const k of ['x', 'y', 'z']) desired[k] = point[k] - frame.forward[k] * ahead + frame.right[k] * aside + frame.up[k] * height;
  }
  // The lens trails the ship, so a landmark the pilot has just rounded would
  // swallow it. Follow the way the pilot went (left, right, over or under),
  // chosen once per landmark while the ship is beside it, and ease throughout.
  const lensAt = new THREE.Vector3(), LENS = 1.5, EASE = 13, ways = new Map(), aside = { x: 0, y: 0, vx: 0, vy: 0 };
  const ramp = value => { const t = Math.min(1, Math.max(0, value)); return t * t * (3 - 2 * t); };
  function clearLens(time, player, back, dt) {
    const z = player.z + back, frame = courseFrame(time * FLIGHT_SPEED - z), origin = worldPosition(0, 0, z, time);
    lensAt.copy(camera.position).sub(sway.set(origin.x, origin.y, origin.z));
    const dot = axis => lensAt.x * axis.x + lensAt.y * axis.y + lensAt.z * axis.z;
    const x = dot(frame.right), y = dot(frame.up), py = player.y ?? 0; let moveX = 0, moveY = 0;
    // Ask from behind the lens: the course drops a landmark soon after the ship.
    const list = cityObstacles(time, [{ z: z + 30 }], currentId);
    for (const id of ways.keys()) if (!list.some(o => o.id === id)) ways.delete(id);
    for (const o of list) {
      const near = ramp(1 - (Math.abs(o.z - z) - o.depth / 2 - LENS) / EASE);
      if (!near) { ways.delete(o.id); continue; }
      const gate = o.kind === 'gate', reach = o.width / 2 + LENS, off = x - o.x;
      const low = gate ? o.y - o.height / 2 - LENS * .7 : -Infinity, high = (gate ? o.y + o.height / 2 : o.height - 4) + LENS;
      // The choice may still change until the ship is level with the landmark.
      if (!ways.has(o.id) || o.z < player.z - o.depth / 2) ways.set(o.id, gate ? (py < o.y ? 'under' : 'over') : py > o.height - 4 ? 'over' : player.x < o.x ? 'left' : 'right');
      const way = ways.get(o.id);
      if (way === 'over' || way === 'under') moveY += (way === 'over' ? Math.max(0, high - y) : Math.min(0, low - y)) * near * ramp((reach + 3 - Math.abs(off)) / 3);
      else moveX += (way === 'right' ? Math.max(0, reach - off) : Math.min(0, -reach - off)) * near * ramp((high + 3 - y) / 3);
    }
    // A critically damped spring: no step in position or in speed.
    const w = 22, decay = Math.exp(-w * dt);
    for (const [k, v, goal] of [['x', 'vx', moveX], ['y', 'vy', moveY]]) {
      const gap = aside[k] - goal, lead = (aside[v] + w * gap) * dt;
      aside[v] = (aside[v] - w * lead) * decay; aside[k] = goal + (gap + lead) * decay;
    }
    camera.position.addScaledVector(sway.set(frame.right.x, frame.right.y, frame.right.z), aside.x).addScaledVector(sway.set(frame.up.x, frame.up.y, frame.up.z), aside.y);
  }
  setWorld(world);
  return {
    scene, renderer, camera, quality, setWorld, warm, acquireObstacle, releaseObstacle, governor,
    get stop() { return stop; },
    get worldId() { return currentId; }, get lighting() { return atmosphere.lighting; },
    setSkyPreset: atmosphere.setSkyPreset, resetCamera() { initialized = false; },
    render(time, player = { x: 0, z: 7 }, dt = 1 / 60, brutal = false, hangar = null) {
      const distance = time * FLIGHT_SPEED - player.z, frame = courseFrame(distance), point = worldPosition(player.x, player.y ?? 0, player.z, time);
      const boost = player.boost ?? 0, surge = Math.max(0, boost - 25) / 35;
      if (hangar) {
        // Hangar view: a slow three-quarter look around the hovering ship. The
        // view is offset so the ship sits in the space the interface leaves.
        const w = container.clientWidth, h = container.clientHeight, stage = hangar.stage;
        const free = Math.min(stage.w * w, stage.h * h * 1.75) / h;
        const [turn, rise] = HANGAR_VIEW[currentId] ?? HANGAR_VIEW.postlands;
        pose.angle = turn + Math.sin(hangar.time * .13) * .22; pose.rise = rise; pose.radius = 4.7 / (Math.tan(Math.PI * 21 / 180) * Math.max(.3, free));
        pose.x = .5 - stage.x; pose.y = .5 - stage.y; swoop = 1;
        orbit(frame, point, pose.angle, pose.radius, pose.radius * pose.rise);
        look.set(point.x, point.y, point.z);
        camera.setViewOffset(w, h, pose.x * w, pose.y * h, w, h);
        camera.position.copy(desired); camera.up.set(0, 1, 0);
        const fov = 42; if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
        initialized = false;
      } else {
        const back = 13 + surge * 1.5;
        desired.set(point.x - frame.forward.x * back + frame.up.x * 3.1, point.y - frame.forward.y * back + frame.up.y * 3.1, point.z - frame.forward.z * back + frame.up.z * 3.1);
        // Yield a little toward the centreline: the ship drifts across frame.
        desired.addScaledVector(sway.set(frame.right.x, frame.right.y, frame.right.z), -player.x * (portrait ? .035 : .1));
        // Keep pace along the route, so speed alone never shrinks the ship; only
        // turns and sideways moves are allowed to trail.
        if (initialized) camera.position.copy(trail).addScaledVector(sway.set(frame.forward.x, frame.forward.y, frame.forward.z), (point.x - chased.x) * frame.forward.x + (point.y - chased.y) * frame.forward.y + (point.z - chased.z) * frame.forward.z);
        chased.set(point.x, point.y, point.z);
        camera.position.lerp(desired, initialized ? 1 - Math.exp(-dt * 10) : 1);
        trail.copy(camera.position); if (!initialized) { aside.x = aside.y = aside.vx = aside.vy = 0; ways.clear(); }
        clearLens(time, player, back, dt);
        const ahead = worldPosition(player.x * (portrait ? .985 : .95), (player.y ?? 0) + .2, player.z - 20, time); look.set(ahead.x, ahead.y, ahead.z);
        camera.up.lerp(cameraUp.set(frame.up.x, frame.up.y, frame.up.z), initialized ? 1 - Math.exp(-dt * 5) : 1).normalize();
        const fov = (portrait ? 76 : 63) + surge * 8;
        camera.fov += (fov - camera.fov) * (initialized ? 1 - Math.exp(-dt * 4) : 1); initialized = true;
        if (swoop > 0) {
          // Launch: sweep from the hangar pose to the chase position in one move.
          swoop = Math.max(0, swoop - dt / 1.15); const e = swoop * swoop * (3 - 2 * swoop), w = container.clientWidth, h = container.clientHeight;
          orbit(frame, point, pose.angle * e, back + (pose.radius - back) * e, 3.1 + (pose.radius * pose.rise - 3.1) * e);
          camera.position.copy(desired); camera.fov = fov + (42 - fov) * e;
          look.lerp(sway.set(point.x, point.y, point.z), e); camera.up.lerp(sway.set(0, 1, 0), e).normalize();
          if (swoop > 0) camera.setViewOffset(w, h, pose.x * w * e, pose.y * h * e, w, h); else camera.clearViewOffset();
        }
        camera.updateProjectionMatrix();
      }
      const lighting = atmosphere.update(camera, point);
      camera.lookAt(look); camera.updateMatrixWorld();
      clockTime += dt;
      current.update({ distance, time: clockTime, dt, night: lighting.night, gold: lighting.gold, camera, point, boost: surge, jumped: frames === 0 });
      sight.visible = brutal && !hangar;
      if (sight.visible) { const aim = worldPosition(player.x, player.y ?? 0, player.z - 35, time); sight.position.set(aim.x, aim.y, aim.z); sight.quaternion.copy(camera.quaternion); }
      renderer.shadowMap.needsUpdate = frames++ % quality.shadowEvery === 0;
      draw();
    },
    dispose() { observer.disconnect(); clearWorld(); disposeObject(scene); sun.shadow.dispose(); bloom?.dispose(); output?.dispose(); antialias?.dispose(); composer?.dispose(); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); }
  };
}
