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

  b.loft([
    [-2.32, .001, .001, .08], [-1.92, .39, .21, .10], [-1.15, .60, .34, .05],
    [-.2, .72, .46, .02], [.53, .635, .425, 0], [.84, .57, .408, 0], [1.12, .49, .385, 0], [1.25, .001, .001, 0]
  ], 16, IVORY, 0, 0, 0, .72);
  b.loft([
    [-1.22, .28, .11, .39], [-.84, .54, .17, .49], [.06, .62, .20, .53],
    [.91, .48, .15, .41], [1.28, .20, .07, .405], [1.38, .10, .04, .33]
  ], 14, 0xd9484f, 1, 0, 0, .75);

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
  // Layered coral dorsal cover. The centre seam sits above the panel faces,
  // making the shell read as joined pieces instead of one smooth blob.
  b.grid(3, 1, (u, v) => [(-.58 + u * .40), .715, -.84 + v * .48], 0xf06a61, 1);
  b.grid(3, 1, (u, v) => [(.18 + u * .40), .715, -.84 + v * .48], 0xc9323d, 1);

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
