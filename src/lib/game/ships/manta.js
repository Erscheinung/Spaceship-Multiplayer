import * as THREE from 'three';
import { createAirframe } from './shared.js';

// Manta is a low, swept pressure hull with an intentionally oversized
// membrane planform. Copper spars are structural and the canopy is a separate
// loft so it catches a narrow sky highlight in the chase camera.
export function createManta({ color = 0x19cddd } = {}) {
  const kit = createAirframe(color);
  const { root } = kit;
  const livery = kit.livery;
  const indigo = livery(0x30255c, .14), indigoLight = livery(0x49367c, .20);
  const copper = 0xe45b25, copperLight = livery(0xff7b2e, .14);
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
      float sweep = clamp(progress * 1.16, 0.0, 1.0);
      float crest = exp(-11.0 * pow(span - sweep, 2.0));
      float beat = sin(progress * 3.14159265) * abilityGlow;
      p.y += sin(span * 11.0 - progress * 12.566) * abilityGlow * 0.075 * span;
      p.z += cos(span * 7.0 - progress * 6.283) * abilityGlow * 0.035 * span;
      p.y += beat * (.045 + .10 * span) * (0.35 + .65 * crest);
      p.z -= beat * (.032 + .07 * span) * crest;
    }
    if (tag > 0.5) {
      float sweep = clamp(progress * 1.16, 0.0, 1.0);
      float crest = exp(-11.0 * pow(span - sweep, 2.0));
      float repeatSweep = fract(elapsed / 1.10);
      float band = 1.0 - smoothstep(.075, .19, abs(span - repeatSweep));
      band *= smoothstep(.01, .22, abilityGlow);
      float travel = .5 + .5*sin(elapsed*9.0 - abs(p.x)*4.0);
      float broad = smoothstep(.015,.24,abilityGlow) * .7 * (.55 + .45*crest) * (.8 + .2*travel);
      vec3 waveTint = mix(vec3(.025,.31,.85), vec3(.23,.048,.85), span);
      paint = mix(paint, waveTint, broad);
      vec3 bandTint = mix(vec3(.01,.78,1.0), vec3(.18,.055,.92), smoothstep(.0, .19, abs(span-repeatSweep)));
      paint = mix(paint, bandTint, band * (.54 + .42 * abilityGlow));
      if (tag > 1.5) {
        float ribLive = smoothstep(.015,.24,abilityGlow) * (.24 + .76*crest);
        vec3 ribTint = mix(vec3(.025,.79,1.4), vec3(.45,.055,1.28), span);
        paint = mix(paint, ribTint, ribLive);
        kind = 3.0;
        param = .92 + .40*abilityGlow*crest + .56*band;
        float front = exp(-70.0 * pow(span - (sweep - .08), 2.0));
        paint = mix(paint, vec3(.72,1.18,1.55), front*abilityGlow);
      }
    }
  `;

  const shell = kit.batch(root);
  const hull = shell;
  hull.loft([
    [-2.20, .045, .07, .32], [-1.82, .22, .16, .38], [-1.28, .43, .26, .16],
    [-.62, .53, .31, .15], [.08, .56, .30, .11], [.70, .52, .28, .09],
    [1.25, .47, .29, .08], [1.53, .34, .23, .08], [1.62, .045, .035, .08]
  ], 18, indigo, 0, .18, 0, .62);

  const dorsal = shell;
  dorsal.loft([
    [-1.72, .09, .055, .57], [-1.25, .23, .11, .34], [-.48, .27, .12, .34],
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
    const tip = THREE.MathUtils.smoothstep(u, .80, 1);
    const tipY = -.50, tipZ = 1.42;
    return [side * (.10 + 2.18 * u), THREE.MathUtils.lerp(y, tipY, tip), THREE.MathUtils.lerp(z, tipZ, tip)];
  };
  const indigoPaint = new THREE.Color(indigo), copperPaint = new THREE.Color(copperLight);
  for (const side of [-1, 1]) {
    wing.grid(36, 14, (u, v) => wingPoint(side, u, v), (u, v) => {
      const mix = THREE.MathUtils.smoothstep(v, .40, 1);
      return indigoPaint.clone().lerp(copperPaint, mix);
    }, 1, (u, v) => v > .48 ? .55 : .12, 1);
    wing.tube(36, 4, t => wingPoint(side, t, 0), t => .038 * (1 - t) + .002 * t, indigoLight, 1, .2, 2);
    wing.tube(36, 4, t => wingPoint(side, t, 1), t => .048 * (1 - t) + .002 * t, copperLight, 1, .35, 2);
    wing.tube(36, 4, t => wingPoint(side, t, .62), t => .012 * (1 - t) + .002 * t, 0xffc45d, 1, .31, 2);
    for (const chord of [1 / 3, 2 / 3]) wing.tube(14, 4, t => wingPoint(side, chord, t), .024, copper, 1, .22, 3);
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
  engine.turbine(0, .08, 1.69, .44, true);
  kit.jet(0, .08, 1.78, .19, .19, 1.35, violet, cyan);

  const effectGroup = new THREE.Group(); effectGroup.name = 'manta-tidal-effect'; root.add(effectGroup);
  const crescentDeform = `
    float span = clamp(abs(p.x) / 2.25, 0.0, 1.0);
    float sweep = clamp(progress * 1.16, 0.0, 1.0);
    float crest = exp(-11.0 * pow(span - sweep, 2.0));
    float repeatSweep = fract(elapsed / 1.10);
    float band = 1.0 - smoothstep(.075, .19, abs(span - repeatSweep));
    band *= smoothstep(.01, .22, abilityGlow);
    paint = mix(paint, mix(vec3(1.0), mix(vec3(.10, .98, 1.0), vec3(.66, .10, 1.0), span), .22), abilityGlow * (.18 + .82 * crest));
    paint = mix(paint, mix(vec3(.01,.78,1.0), vec3(.18,.055,.92), smoothstep(.0,.19,abs(span-repeatSweep))), band*.95);
    param = 1.3 + 4.2 * abilityGlow * crest + 1.6 * band;
  `;
  const crescent = kit.batch(effectGroup, crescentDeform, false);
  for (const side of [-1, 1]) crescent.tube(36, 4, t => wingPoint(side, t, 0), .019, (t) => {
    return new THREE.Color(0x46e9ff).lerp(new THREE.Color(0x9a38ff), t);
  }, 3, 1.7, 1);

  // Inlaid charge gauge follows the turbine housing and shares its exact
  // center/radius, so it cannot hover above the dorsal skin.
  shell.gauge(0, .08, 1.69, .44);

  return kit.finish((state, active, progress) => {
    const turn = Math.max(-1, Math.min(1, state.vx / 15));
    const lift = Math.max(-1, Math.min(1, state.vy / 10));
    const speed = Math.max(0, Math.min(1, state.surge ?? 0));
    const descending = Math.max(0, -lift);
    const wave = .025 + descending * .06 + (1 - speed) * .02;
    // Every pose is derived from this frame's state. This is important when
    // snapshots skip frames or an instance is replaced during an ability.
    const beat = active * Math.sin(Math.PI * progress);
    wingGroup.scale.y = 1 + wave * .5 + beat * .04;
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
