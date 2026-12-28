import * as THREE from 'three';
import { Block } from './blocks.js';

const ivory = [1, .91, .76];
const brass = [1, .59, .18];
const teal = [.035, .19, .21];
const tealLight = [.07, .34, .35];
const vermilion = [.67, .075, .045];
const vermilionLight = [.94, .19, .085];
const ink = [.035, .055, .075];
const glass = [1, .56, .2];
const cyan = [.14, .62, .72];

const words = ['NIGHTJAR RADIO', 'COMET COFFEE', 'MOSS & MOON'];
// The cord carries a nearly complete festive arc; only the lowest 60 degrees
// stay clear of the roadway. The lampions remain on the camera side.
const lampAngles = [-2.62, -2.18, -1.75, -1.31, -.87, -.44, 0, .44, .87, 1.31, 1.75, 2.18, 2.62];

const clamp01 = value => Math.max(0, Math.min(1, value));
const smooth = value => { const t = clamp01(value); return t * t * (3 - 2 * t); };

function panel(builder, x, y, z, width, height, tile, color, angle = 0) {
  const a = Math.cos(angle) * width / 2, b = Math.sin(angle) * width / 2;
  return builder.face([x - a, y, z - b], [x + a, y, z + b], [x + a, y + height, z + b], [x - a, y + height, z - b], tile, color);
}

function sidePanel(builder, side, x, y, z, width, height, tile, color) {
  const a = width / 2;
  return builder.face([side * x, y, z - a], [side * x, y, z + a], [side * x, y + height, z + a], [side * x, y + height, z - a], tile, color);
}

function mark(builder, ranges, kind, phase, build) {
  const start = builder.count;
  build();
  const end = builder.count;
  if (end > start) ranges.push({ start, end, kind, phase });
}

function signTexture() {
  if (typeof document === 'undefined') {
    const data = new Uint8Array([20, 49, 57, 255]);
    const texture = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
    return { texture, canvas: null, context: null };
  }
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 128;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const context = canvas.getContext('2d');
  return { texture, canvas, context };
}

function paintSign(context, canvas, district) {
  if (!context || !canvas) return;
  const name = words[district];
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#102e38';
  context.fillRect(2, 2, 508, 124);
  context.fillStyle = '#d18444';
  context.fillRect(9, 9, 494, 110);
  context.fillStyle = '#173642';
  context.fillRect(14, 14, 484, 100);
  context.strokeStyle = '#f1b761';
  context.lineWidth = 3;
  context.strokeRect(18, 18, 476, 92);
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.font = '700 48px "Arial Narrow", Impact, sans-serif';
  context.fillStyle = '#fff0c6';
  context.fillText(name, 256, 64);
  context.fillStyle = '#4bc2c6';
  context.beginPath(); context.arc(33, 64, 7, 0, Math.PI * 2); context.fill();
  context.beginPath(); context.arc(479, 64, 7, 0, Math.PI * 2); context.fill();
}

function buildMain(detail) {
  const builder = new Block();
  const ranges = [];

  // A suspended cable car: the hard volume begins above y=24, leaving the
  // lower gate full of soft paper, rope and warm light.
  builder.beam([-31, 31.52, 0], [31, 31.52, 0], .085, 27, brass);
  builder.beam([-29, 31.3, .18], [0, 31.08, .18], .05, 14, ink);
  builder.beam([0, 31.08, .18], [29, 31.3, .18], .05, 14, ink);
  for (const x of [-6.2, -2.1, 2.1, 6.2]) {
    builder.beam([x, 31.48, 0], [x - Math.sign(x || 1) * 1.65, 29.08, 0], .075, 27, brass);
    builder.beam([x, 31.48, 0], [x + Math.sign(x || 1) * 1.65, 29.08, 0], .055, 14, ink);
  }
  builder.slab(0, 24.15, 0, 15.6, 3.12, 10.8, 10, teal);
  builder.slab(0, 24.18, 5.48, 15.82, .18, .18, 27, brass);
  builder.slab(0, 24.18, -5.48, 15.82, .18, .18, 27, brass);
  builder.slab(0, 26.48, 0, 15.82, .17, 10.98, 27, brass);
  builder.slab(0, 27.08, 0, 16.02, .38, 11.12, 27, vermilion);
  builder.hip(0, 27.46, 0, 16.7, 1.3, 11.42, 11.35, 8.34, 17, tealLight);
  builder.slab(0, 28.72, 0, 11.7, .2, 8.42, 17, vermilionLight);
  builder.beam([-8.35, 27.48, -5.78], [-8.35, 27.48, 5.78], .16, 27, brass);
  builder.beam([8.35, 27.48, -5.78], [8.35, 27.48, 5.78], .16, 27, brass);
  for (const z of [-3.6, -1.8, 0, 1.8, 3.6]) builder.beam([-5.65, 28.81, z], [5.65, 28.81, z], .07, 27, brass);
  // Four broad grip carriages, with visible hanging links under the cable.
  for (const x of [-6.2, -2.1, 2.1, 6.2]) {
    builder.ring(x, 31.25, 0, .56, .34, .7, 10, 27, brass);
    builder.ring(x, 31.19, 5.78, .5, .3, .62, 10, 27, brass);
    builder.beam([x, 30.86, 0], [x, 31.48, 0], .08, 27, brass);
    builder.beam([x, 31.3, 0], [x, 31.3, 5.78], .075, 27, brass);
    builder.beam([x - .44, 29.18, 5.78], [x, 31.2, 5.78], .06, 27, brass);
    builder.beam([x + .44, 29.18, 5.78], [x, 31.2, 5.78], .06, 27, brass);
  }

  // Four warm front panes and a pair of side panes make the tram read from a
  // turn as well as on approach. Their bounce values are updated in place.
  for (let i = 0; i < 7; i++) {
    const x = -5.92 + i * 1.97;
    mark(builder, ranges, 'window', i * .11, () => panel(builder, x, 25.1, 5.57, 1.36, 1.18, 16, glass));
    builder.beam([x - .68, 25.06, 5.59], [x - .68, 26.34, 5.59], .04, 27, brass);
  }
  builder.beam([-6.62, 25.69, 5.59], [6.62, 25.69, 5.59], .04, 27, brass);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const z = -3.55 + i * 3.55;
      mark(builder, ranges, 'window', .32 + i * .15, () => sidePanel(builder, side, 7.86, 25.1, z, 1.56, 1.18, 16, glass));
    }
    builder.beam([side * 7.89, 25.69, -4.35], [side * 7.89, 25.69, 4.35], .04, 27, brass);
  }

  // A little postal counter, sacks and pigeonholes make the suspended car a
  // destination rather than a generic box.
  builder.slab(0, 24.45, 5.86, 7.8, .22, .65, 14, brass);
  builder.slab(0, 24.64, 5.95, 7.38, .74, .16, 11, vermilion);
  for (let i = 0; i < 5; i++) {
    const x = -3.0 + i * 1.5;
    builder.slab(x, 24.84, 6.06, 1.12, .45, .16, 3, ink);
    builder.slab(x, 25.29, 6.07, 1.22, .08, .2, 27, brass);
  }
  for (const x of [-2.8, 0, 2.8]) {
    builder.ring(x, 24.04, 5.77, .52, .78, .62, 8, 11, [1, .74, .46]);
    builder.slab(x, 24.81, 5.77, .78, .08, .7, 27, ivory);
  }

  // The gate is a rope hoop, not a hard architectural wall. It stays inside
  // the flight lane and carries the cyan pre-delivery cue through the same
  // pooled vertex attribute as the lanterns.
  const radius = 13.02, hoopCount = detail > .75 ? 24 : 20;
  for (let i = 0; i < hoopCount; i++) {
    const a = i * Math.PI * 2 / hoopCount, c = (i + 1) * Math.PI * 2 / hoopCount;
    const p = [Math.sin(a) * radius, 9 + Math.cos(a) * radius, .72];
    const q = [Math.sin(c) * radius, 9 + Math.cos(c) * radius, .72];
    builder.beam(p, q, .4, 27, ink);
  }
  // A small alternating bunting strand gives the opening a lived-in market
  // silhouette without adding another material or draw call.
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * .06 + i * Math.PI * .88 / 8;
    const x = Math.sin(a) * radius, y = 9 + Math.cos(a) * radius;
    const down = i % 2 ? 1.08 : .72;
    builder.beam([x, y, .74], [x, y - down, .74], .035, 14, brass);
    panel(builder, x, y - down - .18, .74, .7, .52, 16, i % 2 ? vermilionLight : ivory);
  }
  for (const side of [-1, 1]) {
    const x = side * 10.75;
    builder.beam([x, 11.4, .76], [x, 9.7, .76], .04, 14, brass);
    panel(builder, x, 8.55, .76, 1.05, 1.24, 16, side < 0 ? vermilionLight : ivory);
  }

  // Paper lanterns hang on the rope at the sides and crown of the gate.
  const lanternCount = detail > .75 ? lampAngles.length : 7, lanternRadius = 13.1;
  for (let i = 0; i < lanternCount; i++) {
    const a = detail > .75 ? lampAngles[i] : lampAngles[Math.floor(i * lampAngles.length / lanternCount)];
    const x = Math.sin(a) * lanternRadius, y = 9 + Math.cos(a) * lanternRadius;
    const long = i % 2 === 0, h = long ? 2.25 : 1.76, r = long ? .78 : .98;
    const shade = i % 2 ? [1.28, .24, .1] : [1.28, .9, .4];
    builder.beam([x, y, .78], [x, y, 1.22], .08, 27, brass);
    builder.ring(x, y - h * .5, 1.22, r * .72, h * .18, r, 10, 16, shade);
    builder.ring(x, y - h * .32, 1.22, r, h * .64, r * .94, 10, 16, shade);
    builder.ring(x, y + h * .32, 1.22, r * .94, h * .18, r * .72, 10, 16, shade);
    builder.ring(x, y - h * .19, 1.22, r * .92, .08, r * .98, 10, 27, brass);
    builder.ring(x, y + h * .18, 1.22, r * .96, .08, r * .9, 10, 27, brass);
    builder.slab(x, y - h * .53, 1.22, r * 1.4, .11, r * 1.4, 27, ink);
    builder.slab(x, y + h * .5, 1.22, r * 1.4, .11, r * 1.4, 27, ink);
    builder.beam([x, y + h * .5, 1.22], [x, y + .9, 1.22], .045, 14, brass);
    builder.beam([Math.sin(a) * radius, 9 + Math.cos(a) * radius, 1.02], [x, y, 1.22], .05, 14, brass);
    builder.beam([x, y - h * .53, 1.22], [x, y - h * .53 - .8, 1.22], .045, 14, brass);
    panel(builder, x, y - h * .53 - 1.18, 1.22, .28, .48, 16, shade);
    for (let rib = 0; rib < 4; rib++) {
      const t = a + rib * Math.PI * .5;
      builder.beam([x + Math.cos(t) * r * .88, y - h * .36, 1.22 + Math.sin(t) * r * .18],
        [x + Math.cos(t) * r * .88, y + h * .36, 1.22 + Math.sin(t) * r * .18], .022, 27, ink);
    }
  }

  const geometry = builder.geometry();
  const bounce = new THREE.BufferAttribute(new Float32Array(builder.count * 2), 2);
  geometry.setAttribute('bounce', bounce);
  return { geometry, bounce, ranges, triangles: geometry.index.count / 3 };
}

function buildGlow(detail) {
  const builder = new Block();
  const ranges = [];
  const add = (kind, phase, build) => {
    const start = builder.count; build(); const end = builder.count;
    if (end > start) ranges.push({ start, end, kind, phase });
  };
  const radius = 13.02, count = detail > .75 ? 24 : 20;
  for (let i = 0; i < count; i++) {
    const a = i * Math.PI * 2 / count, c = (i + 1) * Math.PI * 2 / count;
    add(0, i / count, () => builder.beam([Math.sin(a) * radius, 9 + Math.cos(a) * radius, 1.02], [Math.sin(c) * radius, 9 + Math.cos(c) * radius, 1.02], .13, 19, cyan));
  }
  const lanternCount = detail > .75 ? lampAngles.length : 7, lanternRadius = 13.1;
  for (let i = 0; i < lanternCount; i++) {
    const a = detail > .75 ? lampAngles[i] : lampAngles[Math.floor(i * lampAngles.length / lanternCount)], x = Math.sin(a) * lanternRadius, y = 9 + Math.cos(a) * lanternRadius;
    const h = i % 2 === 0 ? 2.25 : 1.76, r = i % 2 === 0 ? .78 : .98;
    const shade = i % 2 ? [1.28, .24, .1] : [1.28, .9, .4];
    add(1, i / lanternCount, () => builder.ring(x, y - h * .45, 1.42, r * .78, h * .9, r * .88, 10, 19, shade));
  }
  const geometry = builder.geometry();
  const phase = new THREE.BufferAttribute(new Float32Array(builder.count), 1);
  const kind = new THREE.BufferAttribute(new Float32Array(builder.count), 1);
  for (const range of ranges) {
    phase.array.fill(range.phase, range.start, range.end);
    kind.array.fill(range.kind, range.start, range.end);
  }
  geometry.setAttribute('phase', phase); geometry.setAttribute('kind', kind);
  return { geometry, phase, kind, ranges, triangles: geometry.index.count / 3 };
}

function buildBell(material) {
  const builder = new Block();
  builder.beam([0, 1.18, 0], [0, .42, 0], .075, 27, brass);
  builder.ring(0, -.12, 0, .56, .82, .72, 12, 19, brass);
  builder.slab(0, -.2, 0, 1.42, .14, 1.42, 27, ivory);
  builder.ring(0, -.34, 0, .12, .32, .18, 8, 27, ink);
  const mesh = builder.mesh(material, { shadow: false });
  mesh.position.set(0, 23.48, 6.18);
  return mesh;
}

function buildTassels(material) {
  const builder = new Block();
  for (const x of [-.58, 0, .58]) {
    builder.beam([x, .42, 0], [x + .08, -.52 - Math.abs(x) * .14, 0], .035, 14, brass);
    panel(builder, x + .08, -.92 - Math.abs(x) * .14, 0, .22, .45, 16, x ? vermilionLight : ivory);
  }
  const mesh = builder.mesh(material, { shadow: false });
  mesh.position.set(10.7, 8.22, .75);
  return mesh;
}

function createGlowMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { lit: { value: 0 }, night: { value: 0 } },
    vertexShader: `attribute float phase; attribute float kind; varying float vPhase; varying float vKind; varying vec3 vColor;
      void main(){ vPhase=phase; vKind=kind; vColor=color; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float lit; uniform float night; varying float vPhase; varying float vKind; varying vec3 vColor;
      void main(){
        float wave=vKind<.5?1.0:smoothstep(vPhase-.08,vPhase+.28,lit*1.32);
        vec3 cool=vec3(.04,.78,1.0), warm=vec3(1.0,.42,.055);
        vec3 paperEdge=mix(vColor,vec3(1.0,.20,.035),.34);
        vec3 hue=vKind<.5?mix(cool,warm,smoothstep(.12,.78,lit)):mix(paperEdge,vec3(1.0,.56,.12),lit*.45);
        float intensity=vKind<.5?mix(1.08,1.72,lit)+night*.12:mix(.2,1.12,wave)+night*.12;
        float alpha=vKind<.5?mix(.78,1.0,lit):mix(.24,.98,wave);
        gl_FragColor=vec4(hue*intensity,alpha);
      }`,
    vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, toneMapped: false
  });
}

export function createStop({ material, detail = 1 }) {
  const group = new THREE.Group();
  group.name = 'lantern-circuit-stop';
  const main = buildMain(detail);
  const mainMesh = new THREE.Mesh(main.geometry, material);
  mainMesh.castShadow = true; mainMesh.receiveShadow = true;
  const glow = buildGlow(detail), glowMaterial = createGlowMaterial();
  const glowMesh = new THREE.Mesh(glow.geometry, glowMaterial);
  glowMesh.renderOrder = 1; glowMesh.frustumCulled = false;
  group.add(mainMesh, glowMesh);

  const sign = signTexture();
  const signMaterial = new THREE.MeshBasicMaterial({ map: sign.texture, side: THREE.DoubleSide, toneMapped: false });
  const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(13.8, 3.65), signMaterial);
  signMesh.position.set(0, 21.45, 6.02);
  signMesh.renderOrder = 2;
  group.add(signMesh);

  const bell = buildBell(material), tassels = buildTassels(material);
  const bellPivot = new THREE.Group(), tasselPivot = new THREE.Group();
  bellPivot.add(bell); tasselPivot.add(tassels); group.add(bellPivot, tasselPivot);
  let district = -1;

  function updateSign(next) {
    district = next;
    paintSign(sign.context, sign.canvas, district);
    sign.texture.needsUpdate = true;
  }

  updateSign(0);
  return {
    group,
    triangles: main.triangles + glow.triangles + (signMesh.geometry.index?.count ?? signMesh.geometry.attributes.position.count) / 3 + (bell.geometry.attributes.position.count + tassels.geometry.attributes.position.count) / 3,
    update({ time = 0, night = 0, calm = false, lit = 0, district: nextDistrict = 0 } = {}) {
      const chosen = Math.max(0, Math.min(words.length - 1, nextDistrict | 0));
      if (chosen !== district) updateSign(chosen);
      const level = smooth(lit), motion = calm ? .35 : 1;
      const values = main.bounce.array;
      for (let i = 0; i < main.ranges.length; i++) {
        const range = main.ranges[i], offset = range.start * 2, count = (range.end - range.start) * 2;
        let amber = .02, blue = .05;
        if (range.kind === 'hoop') blue = .15 + .09 * Math.sin(time * 1.35 + range.phase * 6.28);
        if (range.kind === 'lantern') {
          const arrival = clamp01(level * 2.05 - range.phase * .92);
          amber = level * (.16 + .84 * smooth(arrival));
          blue = level > .08 ? .025 : .12;
        }
        if (range.kind === 'window') amber = .1 + level * .9;
        for (let j = 0; j < count; j += 2) { values[offset + j] = amber; values[offset + j + 1] = blue; }
      }
      main.bounce.needsUpdate = true;
      glowMaterial.uniforms.lit.value = level;
      glowMaterial.uniforms.night.value = night;
      bellPivot.rotation.z = Math.sin(time * 7.2) * .12 * level * motion;
      tasselPivot.rotation.z = Math.sin(time * 3.4 + .4) * .08 * motion;
      tasselPivot.rotation.x = Math.sin(time * 2.1) * .035 * motion;
    },
    dispose() {
      group.removeFromParent();
      main.geometry.dispose();
      glow.geometry.dispose(); glowMaterial.dispose();
      signMesh.geometry.dispose(); signMaterial.dispose(); sign.texture.dispose();
      bell.geometry.dispose(); tassels.geometry.dispose();
    }
  };
}
