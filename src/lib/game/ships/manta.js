import * as THREE from 'three';
import { createAirframe } from './shared.js';

// Manta is a low, swept pressure hull with an intentionally oversized
// membrane planform. Copper spars are structural and the canopy is a separate
// loft so it catches a narrow sky highlight in the chase camera.
export function createManta({ color = 0x19cddd } = {}) {
  const kit = createAirframe(color);
  const { root } = kit;
  const indigo = 0x30255c, indigoLight = 0x49367c;
  const copper = 0xc87748, copperLight = 0xf0ae67;
  const violet = 0x9c55e8, cyan = 0x6feaff;

  // The wing batch owns the travelling deformation. `lift` is negative during
  // a glide and therefore deepens the membrane beat.
  const wingDeform = `
    float span = clamp(abs(p.x) / 2.25, 0.0, 1.0);
    float beat = (0.026 + max(0.0, -lift) * 0.055 + (1.0 - surge) * 0.018);
    float wave = sin(clockTime * 1.85 - span * 4.4) * beat * (0.18 + span * 0.82);
    p.y += wave;
    p.z += wave * (0.20 + span * 0.35);
    if (abilityGlow > 0.01) {
      p.y += sin(span * 11.0 - progress * 12.566) * abilityGlow * 0.075 * span;
      p.z += cos(span * 7.0 - progress * 6.283) * abilityGlow * 0.035 * span;
    }
    if (tag > 0.5) {
      float travel = .5 + .5*sin(elapsed*9.0 - abs(p.x)*4.0);
      float live = smoothstep(.015,.24,abilityGlow) * (.72 + .28*travel);
      if (live > .002) {
        paint = mix(paint, mix(vec3(.04,1.0,1.0), vec3(.54,.05,1.0), span), live);
        kind = 3.0;
        param = 2.0;
      }
    }
  `;

  const shell = kit.batch(root);
  const hull = shell;
  hull.loft([
    [-2.20, .045, .07, .32], [-1.82, .22, .16, .38], [-1.28, .43, .26, .16],
    [-.62, .57, .31, .15], [.08, .60, .30, .11], [.70, .56, .28, .09],
    [1.25, .58, .34, .08], [1.62, .66, .40, .08]
  ], 18, indigo, 0, .18, 0, .62);

  const dorsal = shell;
  dorsal.loft([
    [-1.72, .10, .055, .57], [-1.25, .26, .11, .34], [-.48, .31, .12, .34],
    [.34, .25, .10, .27], [1.08, .11, .055, .20]
  ], 12, indigoLight, 1, .22);

  const canopy = shell;
  canopy.loft([
    [-1.58, .0225, .0225, .22], [-1.28, .135, .0825, .29], [-.78, .225, .135, .38],
    [-.14, .255, .15, .42], [.28, .1875, .105, .35], [.46, .034, .03, .25]
  ], 14, 0x10284d, 2, .78, 1, .62);

  const wingGroup = new THREE.Group(); wingGroup.name = 'manta-membranes'; root.add(wingGroup);
  const wing = kit.batch(wingGroup, wingDeform);
  // One continuous profile per side. The rear .40 of the chord is copper,
  // while edge and ribs sample this exact function so nothing can float above
  // the membrane or z-fight against a duplicate surface.
  const wingPoint = (side, u, v) => {
    const q = (3 * u) % 1;
    const arch = Math.pow(4 * q * (1 - q), .6);
    const y = .24 * (1 - u) - .33 * Math.pow(u, 4) - .32 * v + .18 * arch * Math.pow(v, 3) + .12 * Math.sin(Math.PI * v);
    const fore = -1.2 + 2 * u;
    const back = 1.34 + .1 * u - .37 * arch;
    const z = fore * (1 - v) + back * v;
    return [side * (.10 + 2.16 * u), y, z];
  };
  const indigoPaint = new THREE.Color(indigo), copperPaint = new THREE.Color(copperLight);
  for (const side of [-1, 1]) {
    wing.grid(36, 14, (u, v) => wingPoint(side, u, v), (u, v) => {
      const mix = THREE.MathUtils.smoothstep(v, .48, 1);
      return indigoPaint.clone().lerp(copperPaint, mix);
    }, 1, (u, v) => v > .48 ? .55 : .12);
    wing.tube(36, 4, t => wingPoint(side, t, 0), t => .034 * (1 - t) + .002 * t, indigoLight, 1, .2, 1);
    wing.tube(36, 4, t => wingPoint(side, t, 1), t => .042 * (1 - t) + .002 * t, copperLight, 1, .35, 1);
    for (const chord of [1 / 3, 2 / 3]) wing.tube(14, 4, t => wingPoint(side, chord, t), .022, copper, 1, .22, 1);
  }

  const tail = shell;
  for (const side of [-1, 1]) {
    tail.loft([
      [1.34, .13, .075, .12, side * .60],
      [1.58, .10, .06, .12, side * .70],
      [1.86, .065, .04, .10, side * .82],
      [2.08, .018, .016, .08, side * .92]
    ], 8, indigo, 0, .2, 0, .72);
    tail.tube(12, 4, t => [side * (.61 + .30 * t), .205 - .08 * t, 1.36 + .70 * t], .018, copperLight, 1, .45);
  }

  const engine = kit.batch(root);
  // The shared annular turbine is a deep, circular bronze sleeve with a
  // violet-to-cyan lower gradient and a genuinely dark central bore.
  engine.turbine(0, .08, 1.69, .58, true);
  kit.jet(0, .08, 1.78, .24, .24, 1.35, violet, cyan);

  const effectGroup = new THREE.Group(); effectGroup.name = 'manta-tidal-effect'; root.add(effectGroup);
  const crescent = kit.batch(effectGroup);
  for (const side of [-1, 1]) crescent.tube(36, 4, t => wingPoint(side, t, 0), .017, (t) => {
    return new THREE.Color(0x46e9ff).lerp(new THREE.Color(0x9a38ff), t);
  }, 3, 1.7);

  // Inlaid charge gauge follows the turbine housing and shares its exact
  // center/radius, so it cannot hover above the dorsal skin.
  shell.gauge(0, .08, 1.69, .58);

  return kit.finish((state, active, progress) => {
    const turn = Math.max(-1, Math.min(1, state.vx / 15));
    const lift = Math.max(-1, Math.min(1, state.vy / 10));
    const speed = Math.max(0, Math.min(1, state.surge ?? 0));
    const descending = Math.max(0, -lift);
    const wave = .025 + descending * .06 + (1 - speed) * .02;
    // Every pose is derived from this frame's state. This is important when
    // snapshots skip frames or an instance is replaced during an ability.
    wingGroup.scale.y = 1 + wave * .5;
    wingGroup.rotation.z = turn * (.055 + descending * .07);
    wingGroup.rotation.x = -lift * .025;
    const flare = active * (0.35 + 0.65 * Math.sin(Math.PI * progress));
    effectGroup.visible = flare > .005;
    effectGroup.scale.setScalar(1);
    root.userData.abilityGlow = flare;
    root.userData.abilityProgress = progress;
    root.userData.abilityDirection = state.abilityDir ?? 0;
    root.userData.charge = state.charge ?? 0;
    root.userData.invulnerable = state.invulnerable ? 1 : 0;
  });
}
