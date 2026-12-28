import * as THREE from 'three';
import { createAirframe } from './shared.js';

const PEARL = 0xf5e9de, CORAL = 0xef6d70, INK = 0x252b4b;
const GOLD = 0xe7b66f, BLUE = 0x2e70c2, CANOPY = 0x102b5f;
const CYAN = 0x55f1ff, PINK = 0xff70d5;
const smooth = t => t * t * (3 - 2 * t);
const wingPoint = (side, u, v) => [
  side*(.35 + 1.925*u),
  .11 - .24*Math.sin(Math.PI*u) + .34*u**3 + .11*u**4 + .13*(1-u)*Math.sin(2*Math.PI*v),
  -.30 + 1.14*u - .08*u*u + 2.00*(.94*(1-u)**1.08 + .004)*Math.cos(2*Math.PI*v) - (.24 + .70*u)
];
const wingTipZ = wingPoint(1, 1, 0)[2];

export function createSwallowtail({ color = 0x19cddd } = {}) {
  const kit = createAirframe(color), { root } = kit;
  const pearl = kit.livery(PEARL, .12);
  const coral = kit.livery(CORAL, .50);
  const gold = kit.livery(GOLD, .50);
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
  body.loft([[-2.20,.001,.001,.02],[-1.84,.24,.18,.05],[-1.35,.44,.30,.10],[-.55,.61,.43,.16],[.35,.58,.44,.14],[1.08,.45,.34,.09],[1.23,.16,.18,.04],[1.50,.001,.001,.01]], 32, pearl, 0, 0, 0, .72);
  body.loft([[-1.30,.128,.10,.34],[-1.10,.296,.25,.43],[-.66,.408,.35,.47],[-.10,.344,.31,.43],[.38,.152,.15,.33]], 24, CANOPY, 2);
  kit.courier(body);
  const wingCoral = 0xff3b24;
  for (const side of [-1, 1]) body.grid(32, 16, (u, v) => wingPoint(side, u, v), u => u > .68 ? wingCoral : pearl, 0, 0, u => u);
  body.grid(1, 1, (u, v) => [-.030 + u*.060, .65, -1.10 + v*.84], color, 4, u => u);
  body.grid(1, 1, (u, v) => [-.014 + u*.028, .67, -.78 + v*.40], gold, 5);
  body.grid(1, 1, (u, v) => [-.36 + u*.72, .665, -.73 + v*.025], gold, 5);
  for (const side of [-1, 1]) body.grid(16, 1, (u, v) => {
    const span = .08 + .84*u, chord = .37 + .012*(v-.5);
    const point = wingPoint(side, span, chord); point[1] += .006; return point;
  }, INK, 5);
  for (const side of [-1, 1]) body.tube(22, 4, t => {
    const p = wingPoint(side, .08 + .88*t, .06); p[1] += .012; return p;
  }, t => .010*(1-.38*t), gold, 1);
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
  ], 32, (_, v) => v > .68 ? coral : pearl, 0, 0, 0, .62);

  const engines = kit.batch(root, '');
  for (const x of [-.54, .54]) {
    engines.loft([[.36,.36,.33,.06,x],[.66,.35,.32,.06,x],[.98,.328,.30,.06,x],[1.18,.304,.28,.06,x]], 32, 0xe7d4b9, 1, 0, 0, .72);
    engines.turbine(x, .06, 1.245, .2952);
  }
  kit.jet(-.54, .06, 1.255, .27*.2952, .27*.2952, 2.40, PINK, 0xffe6ff);
  kit.jet(.54, .06, 1.255, .27*.2952, .27*.2952, 2.40, PINK, 0xffe6ff);

  const ribbons = kit.batch(root, `
    if (kind > 2.5) {
      float side = sign(tag-.5);
      float after = step(1.5,tag);
      float trailT = tag > 1.5 ? clamp(param-4.8,0.,1.) : clamp(param-1.7,0.,1.);
      float cruiseWave = trailT*(1.-abilityGlow);
      float neutralSweep = (1.-abs(progress*2.-1.))*step(.01,1.-abs(direction));
      float currentPhase = smoothstep(0.,1.,progress);
      float pastPhase = progress*(1.-.82*trailT);
      float angle = direction*6.283185*(currentPhase-smoothstep(0.,1.,pastPhase))*abilityGlow;
      float cs = cos(angle), sn = sin(angle);
      p.xy = vec2(cs*p.x-sn*p.y,sn*p.x+cs*p.y);
      // Cruise motion is a restrained wake. The ability uses the historical
      // arc above, which starts at zero at the wingtip and cannot tangle.
      p.x += side*sin(clockTime*3.2-p.z*1.7+side)*(.014+.025*surge)*cruiseWave;
      p.y += (lift*.018 + turn*.012*side + sin(clockTime*2.4+p.z*2.2)*.012)*cruiseWave;
      p.y += (sin(clockTime*3.2+7.)*.012*surge + neutralSweep*.14)*trailT;
      p.z += abilityGlow*.12*trailT + neutralSweep*.46*trailT;
      // Keep the two bright afterimages out of the idle pose while making
      // them bloom at the peak of the dash.
      p.y += after*(1.-abilityGlow)*30.;
    }
  `, false);
  for (const side of [-1, 1]) {
    const tip = wingPoint(side, 1, 0);
    ribbons.tube(22, 5, t => [tip[0] + side*.018*t, tip[1] + Math.sin(t*Math.PI)*.17, tip[2] + t*4.95], t => .026*(1-t*.88), 0xff4c52, 3, t => 1.7+t, side > 0 ? 1 : 0);
    ribbons.tube(22, 5, t => [tip[0] + side*.012*t, tip[1] + Math.sin(t*Math.PI)*.13, tip[2] + t*4.70], t => .017*(1-t*.88), color, 3, t => 1.7+t, side > 0 ? 1 : 0);
  }
  // Two short, analytic afterimage blades live in the same no-shadow ribbon
  // batch. They are displaced out of view until abilityGlow rises.
  ribbons.tube(32, 4, t => [-.54, .12, 1.25 + smooth(t)*3.1], t => .055*(1-t*.72), 0xd9fbff, 3, t => 4.8+smooth(t), 2);
  ribbons.tube(32, 4, t => [.54, .12, 1.25 + smooth(t)*3.1], t => .055*(1-t*.72), 0xd9fbff, 3, t => 4.8+smooth(t), 3);
  return kit.finish((state, glow, progress) => {
    const dir = Math.sign(state.abilityDir ?? 0), phase = smooth(progress);
    root.rotation.z = dir ? -dir * Math.PI * 2 * phase : 0;
    root.position.y = dir ? 0 : Math.sin(Math.PI*phase)*.22;
    tailNode.scale.x = 1 + .10*(state.surge ?? 0) + .22*Math.sin(Math.PI*phase);
  });
}
