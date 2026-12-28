import * as THREE from 'three';
import { courseFrame } from '../course.js';
import { surfaceLight } from '../surfaces.js';

// Shared construction kit. World modules bring the design; this file brings
// batching, the course frame, recycling and clearance, so no world can break
// the frame budget or put a wall inside the flight corridor by accident.
export const DECK_Y = -4;
export const CORRIDOR = 13.6;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function seeded(seed = 1) {
  let s = (seed * 2654435761) >>> 0;
  const next = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  next.range = (a, b) => a + next() * (b - a);
  next.pick = list => list[Math.floor(next() * list.length)];
  return next;
}

// Two-band cel ramp plus an atlas and an optional night-time emissive atlas.
// Night is one shared uniform, so changing the hour never recompiles.
let ramp;
export function paintedMaterial({ map = null, emissiveMap = null, dayGlow = .12, nightGlow = 1.5, alphaTest = .45, doubleSide = true } = {}) {
  if (!ramp) {
    ramp = new THREE.DataTexture(new Uint8Array([126, 126, 196, 255]), 4, 1, THREE.RedFormat);
    ramp.magFilter = ramp.minFilter = THREE.NearestFilter; ramp.needsUpdate = true;
  }
  const material = new THREE.MeshToonMaterial({ map, emissiveMap, emissive: emissiveMap ? 0xffffff : 0, vertexColors: true, gradientMap: ramp.clone(), alphaTest, side: doubleSide ? THREE.DoubleSide : THREE.FrontSide });
  material.gradientMap.needsUpdate = true;
  if (emissiveMap) {
    material.onBeforeCompile = shader => {
      shader.uniforms.cityNight = surfaceLight.night; shader.uniforms.glowRange = { value: new THREE.Vector2(dayGlow, nightGlow) };
      shader.fragmentShader = 'uniform float cityNight; uniform vec2 glowRange;\n' + shader.fragmentShader.replace('#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\n totalEmissiveRadiance *= mix(glowRange.x, glowRange.y, cityNight);');
    };
    material.customProgramCacheKey = () => 'world-painted-v1';
  }
  return material;
}

export function loadTexture(url, { srgb = true, anisotropy = 4 } = {}) {
  let settle; const ready = new Promise(resolve => { settle = resolve; });
  // Relative to the page, so the game also runs from a subfolder.
  const texture = new THREE.TextureLoader().load(url.replace(/^\//, ''), () => settle(true), undefined, () => settle(false));
  if (srgb) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy; texture.userData.ready = ready;
  return texture;
}

// Appends into plain arrays and becomes ONE geometry. Tiles index a square
// atlas grid from the top-left: [column, row].
export class KitBuilder {
  constructor({ grid = 8, inset = .012 } = {}) { this.grid = grid; this.inset = inset; this.p = []; this.n = []; this.u = []; this.c = []; this.matrix = null; }
  uv(tile, u, v) { const i = this.inset, w = tile[2] ?? 1, h = tile[3] ?? 1, g = this.grid; return [(tile[0] + i + u * (w - 2 * i)) / g, 1 - (tile[1] + h - i - v * (h - 2 * i)) / g]; }
  // Corners counter-clockwise from bottom-left as seen from the front.
  quad(a, b, c, d, tile = [0, 0], color = [1, 1, 1], { normal, rep = [0, 0, 1, 1] } = {}) {
    let P = [a, b, c, d].map(p => p.isVector3 ? p.clone() : V(...p));
    if (this.matrix) P = P.map(p => p.applyMatrix4(this.matrix));
    let n = normal ? V(...normal) : P[1].clone().sub(P[0]).cross(P[3].clone().sub(P[0]));
    if (normal && this.matrix) n.transformDirection(this.matrix);
    if (n.lengthSq() < 1e-10) n = P[2].clone().sub(P[0]).cross(P[3].clone().sub(P[0]));
    n.normalize();
    const T = [this.uv(tile, rep[0], rep[1]), this.uv(tile, rep[2], rep[1]), this.uv(tile, rep[2], rep[3]), this.uv(tile, rep[0], rep[3])];
    for (const k of [0, 1, 2, 0, 2, 3]) { this.p.push(P[k].x, P[k].y, P[k].z); this.n.push(n.x, n.y, n.z); this.u.push(...T[k]); this.c.push(...color); }
    return this;
  }
  box(x, y, z, w, h, d, tile, color, { top = tile, bottom = true } = {}) {
    const X = w / 2, Y = h / 2, Z = d / 2, q = (...p) => p.map(([a, b, c]) => V(x + a, y + b, z + c));
    this.quad(...q([-X, -Y, Z], [X, -Y, Z], [X, Y, Z], [-X, Y, Z]), tile, color); this.quad(...q([X, -Y, -Z], [-X, -Y, -Z], [-X, Y, -Z], [X, Y, -Z]), tile, color);
    this.quad(...q([X, -Y, Z], [X, -Y, -Z], [X, Y, -Z], [X, Y, Z]), tile, color); this.quad(...q([-X, -Y, -Z], [-X, -Y, Z], [-X, Y, Z], [-X, Y, -Z]), tile, color);
    this.quad(...q([-X, Y, Z], [X, Y, Z], [X, Y, -Z], [-X, Y, -Z]), top, color);
    if (bottom) this.quad(...q([-X, -Y, -Z], [X, -Y, -Z], [X, -Y, Z], [-X, -Y, Z]), tile, color);
    return this;
  }
  // Leaf/petal cards share one outward-facing normal field: soft, not faceted.
  foliage(x, y, z, rx, ry, count, size, tile, random, color = [1, 1, 1]) {
    for (let i = 0; i < count; i++) {
      const t = random() * 6.283, h = random() * 2 - 1, q = Math.sqrt(1 - h * h), n = V(Math.cos(t) * q, h, Math.sin(t) * q), k = random.range(.72, 1.05);
      const m = V(x + n.x * rx * k, y + n.y * ry * k, z + n.z * rx * k), r = V(random.range(-1, 1), random.range(-.4, .4), random.range(-1, 1)).normalize();
      const up = n.clone().cross(r).normalize().multiplyScalar(size * random.range(.7, 1.2)); r.copy(up).cross(n);
      const l = .84 + .2 * n.y;
      this.quad(m.clone().sub(r).sub(up), m.clone().add(r).sub(up), m.clone().add(r).add(up), m.clone().sub(r).add(up), tile, color.map(v => v * l), { normal: [n.x, n.y, n.z] });
    }
    return this;
  }
  at(matrix, draw) { const before = this.matrix; this.matrix = before ? before.clone().multiply(matrix) : matrix; draw(this); this.matrix = before; return this; }
  get triangles() { return this.p.length / 9; }
  geometry() {
    const g = new THREE.BufferGeometry();
    for (const [name, data, size] of [['position', this.p, 3], ['normal', this.n, 3], ['uv', this.u, 2], ['color', this.c, 3]]) g.setAttribute(name, new THREE.Float32BufferAttribute(data, size));
    return g;
  }
  mesh(material, { shadow = true } = {}) { const m = new THREE.Mesh(this.geometry(), material); m.castShadow = m.receiveShadow = shadow; return m; }
}

const right = new THREE.Vector3(), up = new THREE.Vector3(), back = new THREE.Vector3(), basis = new THREE.Matrix4();
// Object origin lands on the route at (x, y); +X is right, -Z is forward.
export function placeOnCourse(object, distance, x = 0, y = 0, { level = false } = {}) {
  const f = courseFrame(distance);
  object.position.set(f.x + f.right.x * x + f.up.x * y, f.y + f.right.y * x + f.up.y * y, f.z + f.right.z * x + f.up.z * y);
  if (level) { back.set(-f.forward.x, 0, -f.forward.z).normalize(); up.set(0, 1, 0); right.crossVectors(up, back); }
  else { right.set(f.right.x, f.right.y, f.right.z); up.set(f.up.x, f.up.y, f.up.z); back.set(-f.forward.x, -f.forward.y, -f.forward.z); }
  object.quaternion.setFromRotationMatrix(basis.makeBasis(right, up, back));
  return f;
}

// Horizontal distance from a world point to the nearest stretch of route, so
// scenery beside one leg cannot stand in the next leg of a hairpin.
export function routeClearance(x, z, around, span = 700, step = 9) {
  let best = Infinity;
  for (let d = around - span; d <= around + span; d += step) { const f = courseFrame(d), q = (f.x - x) ** 2 + (f.z - z) ** 2; if (q < best) best = q; }
  return Math.sqrt(best);
}

// Recycled scenery. `build(i)` returns a Group once per slot at load. Children
// may set userData.clear = {x, z, radius} (local, level frame); any child that
// would touch another leg of the route is hidden for that placement.
export function createSegments(scene, { count, spacing, behind = 1, offset = 0, level = true, build }) {
  const slots = Array.from({ length: count }, (_, i) => { const g = build(i); g.matrixAutoUpdate = false; g.traverse(o => { if (o !== g) { o.updateMatrix(); o.matrixAutoUpdate = false; } }); scene.add(g); return { g, section: null }; });
  const point = new THREE.Vector3();
  const placeSlot = (slot, section) => {
    slot.section = section;
    const distance = section * spacing + offset; placeOnCourse(slot.g, distance, 0, 0, { level }); slot.g.updateMatrix(); slot.g.updateMatrixWorld(true);
    for (const child of slot.g.children) {
      const c = child.userData.clear; if (!c) continue;
      point.set(c.x, 0, c.z).applyMatrix4(slot.g.matrixWorld);
      child.visible = routeClearance(point.x, point.z, distance) >= CORRIDOR + c.radius;
    }
  };
  return {
    slots,
    // One recycled slot per frame in flight; everything at once after a jump.
    update(distance, all = false) {
      const first = Math.floor((distance - offset) / spacing) - behind;
      let moved = 0;
      for (let s = first; s < first + count; s++) {
        const slot = slots[((s % count) + count) % count]; if (slot.section === s) continue;
        const near = slot.section === null || Math.abs(slot.section - s) !== count;
        if (moved && !all && !near) continue;
        placeSlot(slot, s); moved++;
      }
    },
    dispose() { for (const { g } of slots) g.removeFromParent(); }
  };
}

// A continuous ribbon swept along the course from a cross-section of edges:
// {from:[x,y], to:[x,y], tile:[c,r], color, length} where `length` is metres of
// route per atlas tile (a multiple of `step`). Decks, parapets, rails, cables.
export function createRibbon(scene, material, { edges, step = 3, ahead = 270, behind = 30, grid = 8, inset = .012, shadow = true, y = 0 }) {
  const count = Math.ceil((ahead + behind) / step), per = edges.length * 6, total = count * per;
  const position = new THREE.BufferAttribute(new Float32Array(total * 3), 3), normal = new THREE.BufferAttribute(new Float32Array(total * 3), 3), uv = new THREE.BufferAttribute(new Float32Array(total * 2), 2), color = new THREE.BufferAttribute(new Float32Array(total * 3), 3);
  for (const a of [position, normal, uv]) a.setUsage(THREE.DynamicDrawUsage);
  const tint = new THREE.Color();
  for (let i = 0; i < total; i++) { tint.set(edges[Math.floor((i % per) / 6)].color ?? 0xffffff).toArray(color.array, i * 3); }
  const geometry = new THREE.BufferGeometry(); for (const [k, a] of [['position', position], ['normal', normal], ['uv', uv], ['color', color]]) geometry.setAttribute(k, a);
  const mesh = new THREE.Mesh(geometry, material); mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = shadow; scene.add(mesh);
  const slots = new Array(count).fill(null), P = [V(), V(), V(), V()], n = V(), e = V();
  const put = (f, [x, h], out) => { h += y; out.set(f.x + f.right.x * x + f.up.x * h, f.y + f.right.y * x + f.up.y * h, f.z + f.right.z * x + f.up.z * h); };
  let previous = null;
  return {
    mesh,
    update(distance) {
      const base = Math.floor(distance / step); if (base === previous) return; previous = base;
      for (let s = base - Math.floor(behind / step), end = s + count; s < end; s++) {
        const slot = ((s % count) + count) % count; if (slots[slot] === s) continue; slots[slot] = s;
        const a = courseFrame(s * step), b = courseFrame((s + 1) * step);
        edges.forEach((edge, j) => {
          put(a, edge.from, P[0]); put(a, edge.to, P[1]); put(b, edge.to, P[2]); put(b, edge.from, P[3]);
          n.copy(P[1]).sub(P[0]).cross(e.copy(P[3]).sub(P[0])).normalize();
          const parts = Math.max(1, Math.round((edge.length ?? step) / step)), k = ((s % parts) + parts) % parts, t = edge.tile ?? [0, 0], w = 1 - 2 * inset;
          const U = u => (t[0] + inset + u * w) / grid, W = v => 1 - (t[1] + 1 - inset - v * w) / grid;
          const uvs = [[U(0), W(k / parts)], [U(1), W(k / parts)], [U(1), W((k + 1) / parts)], [U(0), W((k + 1) / parts)]];
          const at = (slot * edges.length + j) * 6;
          [0, 1, 2, 0, 2, 3].forEach((q, i) => { P[q].toArray(position.array, (at + i) * 3); n.toArray(normal.array, (at + i) * 3); uv.array.set(uvs[q], (at + i) * 2); });
        });
        position.addUpdateRange(slot * per * 3, per * 3); normal.addUpdateRange(slot * per * 3, per * 3); uv.addUpdateRange(slot * per * 2, per * 2);
      }
      position.needsUpdate = normal.needsUpdate = uv.needsUpdate = true;
    },
    dispose() { mesh.removeFromParent(); geometry.dispose(); }
  };
}
