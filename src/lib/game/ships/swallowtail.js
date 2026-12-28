import * as THREE from 'three';
import { createAirframe } from './shared.js';

const PEARL = 0xf5e9de, CORAL = 0xef6d70, INK = 0x252b4b;
const GOLD = 0xe7b66f, BLUE = 0x2e70c2, CANOPY = 0x102b5f;
const CYAN = 0x55f1ff, PINK = 0xff70d5;
const smooth = t => t * t * (3 - 2 * t);
const wingPoint = (side, u, v) => [
  side*(.36 + 1.88*u),
  .13 - .27*Math.sin(Math.PI*u) + .28*u**4 + .14*(1-u)*Math.sin(2*Math.PI*v),
  -.40 + 1.19*u + 1.5*(.88*(1-u)**1.15 + .002)*Math.cos(2*Math.PI*v) - (.25 + .74*u)
];
const wingTipZ = wingPoint(1, 1, 0)[2];

export function createSwallowtail({ color = 0x19cddd } = {}) {
  const kit = createAirframe(color), { root } = kit;
  const tailNode = new THREE.Group(); root.add(tailNode);
  const body = kit.batch(root, `
    if (kind < .5) {
      float span = abs(p.x)/2.35;
      p.y += lift*.018*span*span + turn*.012*sign(p.x)*span*span;
      float neutralSweep = (1.-abs(progress*2.-1.))*step(.01,1.-abs(direction));
      p.z += neutralSweep*span*.46;
      p.y += neutralSweep*span*.14;
    }
    if (tag > .5 && kind < 1.5) p.y += sin(clockTime*3.2 + tag*7.)*.018*tag*surge;
  `);
  body.loft([[-2.20,.001,.001,.02],[-1.84,.30,.18,.05],[-1.35,.56,.30,.10],[-.55,.78,.43,.16],[.35,.75,.44,.14],[1.08,.57,.34,.09],[1.23,.20,.18,.04],[1.50,.001,.001,.01]], 32, PEARL, 0, 0, 0, .72);
  body.loft([[-1.30,.16,.10,.34],[-1.10,.37,.25,.43],[-.66,.51,.35,.47],[-.10,.43,.31,.43],[.38,.19,.15,.33]], 24, CANOPY, 2);
  kit.courier(body);
  for (const side of [-1, 1]) body.grid(32, 16, (u, v) => wingPoint(side, u, v), u => u > .74 ? CORAL : PEARL, 0, 0, u => u);
  body.grid(1, 1, (u, v) => [-.030 + u*.060, .65, -1.10 + v*.84], color, 4, u => u);
  body.grid(1, 1, (u, v) => [-.014 + u*.028, .67, -.78 + v*.40], GOLD, 5);
  body.grid(1, 1, (u, v) => [-.36 + u*.72, .665, -.73 + v*.025], GOLD, 5);
  for (const side of [-1, 1]) body.grid(16, 1, (u, v) => {
    const span = .08 + .84*u, chord = .37 + .012*(v-.5);
    const point = wingPoint(side, span, chord); point[1] += .006; return point;
  }, INK, 5);
  body.tri([-.26,.69,-.94],[.16,.69,-.80],[-.04,.69,-.68], BLUE, 1);
  body.tri([-.04,.691,-.68],[.22,.691,-.73],[.16,.691,-.80], GOLD, 1);
  body.tube(6, 4, t => [-.36 + t*.72, .682, -.81 + t*.22], .017, GOLD, 1);

  const tail = kit.batch(tailNode, `
    p.x *= 1. + surge*.10 + abilityGlow*.22;
    p.y += sin(clockTime*2.4 + p.z*2.)*.012*surge;
  `);
  for (const side of [-1, 1]) tail.loft([
    [1.23,.16,.09,.18,side*.09],[1.56,.14,.08,.16,side*.105],[1.92,.095,.055,.08,side*.125],
    [2.30,.040,.028,-.12,side*.15],[2.44,.001,.001,-.38,side*.18]
  ], 32, (_, v) => v > .72 ? CORAL : PEARL, 0, 0, 0, .62);

  const engines = kit.batch(root, '');
  for (const x of [-.78, .78]) {
    engines.loft([[.36,.44,.40,.06,x],[.66,.43,.39,.06,x],[.98,.40,.36,.06,x],[1.18,.37,.34,.06,x]], 32, 0xe7d4b9, 1, 0, 0, .72);
    engines.turbine(x, .06, 1.245, .36);
  }
  kit.jet(-.78, .06, 1.255, .27*.36, .27*.36, 2.40, PINK, 0xffe6ff);
  kit.jet(.78, .06, 1.255, .27*.36, .27*.36, 2.40, PINK, 0xffe6ff);

  const ribbons = kit.batch(root, `
    if (kind > 2.5) {
      float side = sign(tag-.5);
      float after = step(1.5,tag);
      float trail = smoothstep(0.,.15,max(0.,p.z-(${wingTipZ})));
      float neutralSweep = (1.-abs(progress*2.-1.))*step(.01,1.-abs(direction));
      p.x += side*(sin(clockTime*5.-p.z*3.+side)*(.055+.11*surge) + abilityGlow*.20*sin(p.z*4.))*trail;
      p.y += lift*.018 + turn*.012*side + sin(clockTime*3.+p.z*5.)*.035*trail;
      p.y += sin(clockTime*3.2+7.)*.018*surge + neutralSweep*.14;
      float spiralDir = direction == 0. ? 1. : direction;
      p.x += side*abilityGlow*.20*sin(p.z*4.-spiralDir*elapsed*4.)*trail;
      p.y += abilityGlow*.15*cos(p.z*4.-spiralDir*elapsed*4.)*trail;
      p.z += abilityGlow*.12*sin(p.z*5.)*trail + neutralSweep*.46;
      p.y += after*(1.-abilityGlow)*30.;
    }
  `, false);
  for (const side of [-1, 1]) {
    const tip = wingPoint(side, 1, 0);
    ribbons.tube(22, 5, t => [tip[0] + side*.34*t, tip[1] + Math.sin(t*Math.PI)*.17, tip[2] + t*4.95], t => .026*(1-t*.88), CORAL, 3, 2, side > 0 ? 1 : 0);
    ribbons.tube(22, 5, t => [tip[0] + side*.22*t, tip[1] + Math.sin(t*Math.PI)*.13, tip[2] + t*4.70], t => .017*(1-t*.88), color, 3, 2, side > 0 ? 1 : 0);
  }
  // Two short, analytic afterimage blades live in the same no-shadow ribbon
  // batch. They are displaced out of view until abilityGlow rises.
  ribbons.tube(10, 3, t => [-.72, .30, .10 + t*1.25], t => .034*(1-t*.82), 0xd9fbff, 3, 4.8, 2);
  ribbons.tube(10, 3, t => [.72, .30, .10 + t*1.25], t => .034*(1-t*.82), 0xd9fbff, 3, 4.8, 3);
  return kit.finish((state, glow, progress) => {
    const dir = Math.sign(state.abilityDir ?? 0), phase = smooth(progress);
    root.rotation.z = dir ? -dir * Math.PI * 2 * phase : 0;
    root.position.y = dir ? 0 : Math.sin(Math.PI*phase)*.22;
    tailNode.scale.x = 1 + .10*(state.surge ?? 0) + .22*Math.sin(Math.PI*phase);
  });
}
