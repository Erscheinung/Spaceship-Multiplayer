import * as THREE from 'three';
import { createAirframe } from './shared.js';

const IVORY = 0xf1e7d5;
const CORAL = 0xe76f72;
const DARK = 0x202d46;
const AMBER = 0xffb04d;
const INK = 0x2a2540;

function pulseGeometry() {
  const positions = new Float32Array(2 * 16 * 4 * 3);
  const indices = [];
  for (let ring = 0; ring < 2; ring++) {
    const b = ring * 64;
    for (let i = 0; i < 16; i++) {
      const v = b + i * 4, next = b + ((i + 1) % 16) * 4;
      indices.push(v, v + 1, next, next, v + 1, next + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  return geometry;
}

function makePulseMesh() {
  const geometry = pulseGeometry();
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: .72, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
  mesh.visible = false; mesh.frustumCulled = false; mesh.castShadow = false; mesh.receiveShadow = false;
  return { mesh, geometry };
}

export function createKestrel({ color = 0x19cddd, owner = 0 } = {}) {
  const kit = createAirframe(color);
  const b = kit.batch(kit.root);
  // Low pilot dye keeps the signature lacquer red intact. Selected trim is
  // intentionally stronger so the chosen pilot remains identifiable.
  const shellRose = kit.livery(0xe33128, .12);
  const shellLight = kit.livery(0xff6858, .12);
  const shellDark = kit.livery(0x991d2c, .12);
  const trim = kit.livery(color, .58);

  b.loft([
    [-2.32, .001, .001, .08], [-1.92, .39, .21, .10], [-1.15, .60, .34, .05],
    [-.2, .72, .46, .02], [.53, .635, .425, 0], [.84, .57, .408, 0], [1.12, .49, .385, 0], [1.25, .001, .001, 0]
  ], 16, IVORY, 0, 0, 0, .72);
  // The dorsal shell is a long stamped cargo spine. Its last stations sit
  // over the rear hatch so the red shell remains visible from chase view.
  b.loft([
    [-1.22, .30, .11, .39], [-.84, .58, .18, .50], [.06, .68, .22, .55],
    [.82, .63, .19, .49], [1.20, .57, .15, .44], [1.48, .43, .105, .37],
    [1.56, .26, .055, .26], [1.60, .035, .009, .16]
  ], 16, (u, v) => v < .30 ? shellDark : v < .68 ? shellRose : shellLight, 1, 0, 0, .72);

  const airfoilPoint = (side, u, v) => [
    side * (.41 + 1.86 * u),
    .145 - .20 * u + .115 * (1 - .78 * u) * Math.sin(Math.PI * 2 * v),
    -.52 + .92 * u + (.92 - .74 * u) * Math.cos(Math.PI * 2 * v)
  ];
  for (const side of [-1, 1]) {
    b.grid(24, 16, (u, v) => airfoilPoint(side, u, v),
      (u, v) => u > .77 || Math.cos(Math.PI * 2 * v) < -.73 ? 0xd93933 : 0xffe0ba);
    // Two restrained ink panel lines sit inside the foil, following its
    // curved cross-section instead of floating above the wing.
    for (const v of [.18, .48, .78]) b.tube(24, 4, t => airfoilPoint(side, t, v), .012, INK, 5);
  }

  b.loft([[-1.50, .001, .001, .47], [-1.46, .36, .10, .47], [-1.10, .59, .20, .61], [-.39, .70, .27, .65], [.14, .60, .22, .60], [.40, .27, .10, .44], [.44, .001, .001, .40]], 14, INK, 1, 0, 0, .68);
  b.loft([[-1.45, .001, .001, .53], [-1.40, .29, .08, .53], [-1.06, .51, .17, .67], [-.39, .62, .23, .70], [.12, .52, .18, .64], [.36, .22, .08, .47], [.40, .001, .001, .43]], 14, 0x152c52, 2, 0, 0, .68);
  // Small raised shell plates reinforce the stamped construction. They are
  // integrated before the skin projection below, so their seams sit on the
  // curvature instead of floating above it.
  b.loft([[-.86,.015,.018,.70],[-.80,.26,.035,.73],[-.20,.30,.048,.76],
    [.38,.27,.043,.71],[.82,.20,.032,.62],[.88,.015,.018,.59]], 10, shellLight, 1, 0, 0, .62);
  b.loft([[.90,.012,.016,.57],[.95,.19,.03,.58],[1.38,.20,.026,.47],
    [1.53,.12,.017,.33],[1.58,.012,.012,.22]], 10, shellDark, 1, 0, 0, .62);
  const surface = b.skin();
  for (const z of [-.74, -.12, .56, 1.12]) {
    b.tube(12, 4, t => surface((t - .5) * (.74 - .10 * Math.abs(z)), z, .008),
      .009, trim, 5);
  }
  for (const x of [-.24, .24]) {
    b.tube(14, 4, t => surface(x, -.86 + t * 2.25, .010), .011, trim, 1);
  }

  // The shared hauler builder owns the rear cargo cap, nacelles, exhaust and
  // six animated feather vanes per side. It adds its own deforming batch.
  kit.hauler(b);

  const pulses = makePulseMesh();
  kit.root.add(pulses.mesh);

  const ship = kit.finish((state, glow, phase) => {
    const active = state.ability > 0;
    pulses.mesh.visible = active && glow > .002;
    const pp = pulses.geometry.attributes.position.array;
    const settledPhase = active ? phase : 0;
    for (let ring = 0; ring < 2; ring++) {
      const travel = (settledPhase * 1.8 + ring * .5) % 1;
      const z = 1.32 - travel * 2.20, r = .30 + travel * .36, w = .05 + (1 - travel) * .045;
      const base = ring * 16 * 4 * 3;
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * Math.PI * 2, an = (i + 1) / 16 * Math.PI * 2, q = base + i * 12;
        pp[q] = Math.cos(a) * r; pp[q + 1] = .78 + Math.sin(a) * r * .38; pp[q + 2] = z;
        pp[q + 3] = Math.cos(a) * (r + w); pp[q + 4] = .78 + Math.sin(a) * (r + w) * .38; pp[q + 5] = z;
        pp[q + 6] = Math.cos(an) * r; pp[q + 7] = .78 + Math.sin(an) * r * .38; pp[q + 8] = z;
        pp[q + 9] = Math.cos(an) * (r + w); pp[q + 10] = .78 + Math.sin(an) * (r + w) * .38; pp[q + 11] = z;
      }
    }
    pulses.geometry.attributes.position.needsUpdate = true;
    pulses.mesh.material.opacity = active ? glow * (.42 + .46 * (1 - phase)) : 0;
  });
  ship.owner = owner;
  return ship;
}
