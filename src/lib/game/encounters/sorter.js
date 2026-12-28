import * as THREE from 'three';

// The sorter is deliberately assembled as a small cabinet rather than as a
// collection of loose props.  Every part below becomes one merged kit mesh;
// the three drawers are copies of one cached builder geometry.
const clamp01 = value => value <= 0 ? 0 : value >= 1 ? 1 : value;
const finite = (value, fallback = 0) => Number.isFinite(value) ? value : fallback;

const INK = 0x17152b;
const SHELL = 0x4b3555;
const SHELL_LIGHT = 0x76516b;
const WING = 0x293b5a;
const WING_LIGHT = 0x456685;
const BRASS = 0xffc878;
const BRASS_DARK = 0xa8664b;
const PAPER = 0xffe3b0;
const AMBER = 0xff9b42;
const CYAN = 0x2be0e7;

function wing(part, side) {
  const s = side < 0 ? -1 : 1;
  const point = (x, y) => [s * x, y];
  part.plate([
    point(2.08, -1.38), point(3.14, -1.18), point(4.04, -.38),
    point(3.82, .54), point(3.22, 1.52), point(2.45, 1.28), point(2.08, .42)
  ], .01, .34, .14, WING);
  part.plate([
    point(2.17, -.96), point(3.03, -.78), point(3.48, -.27),
    point(3.25, .40), point(2.47, .98), point(2.18, .52)
  ], .21, .17, .075, WING_LIGHT);
  // Three dark pigeonholes turn each broad wing into a sorting rack rather
  // than a generic feather slab. Their little paper marks survive at distance.
  part.box(s * 2.48, -.72, .35, .46, .30, .09, .028, INK);
  part.box(s * 2.93, -.06, .35, .50, .30, .09, .028, INK);
  part.box(s * 3.34, .58, .35, .43, .25, .09, .028, INK);
  part.decal('letter', s * 2.48, -.72, .405, .24, .14, s * -.04, .15);
  part.decal('stamp', s * 3.34, .58, .405, .20, .12, s * .05, .10);
  part.box(s * 2.78, -.18, .28, .14, 1.86, .12, .035, BRASS_DARK);
  part.box(s * 3.31, .12, .28, .13, 1.54, .12, .035, BRASS);
  part.tube([point(2.25, -.92).concat([.34]), point(2.67, -.45).concat([.35]), point(3.02, .15).concat([.35]), point(3.26, .82).concat([.35])], .055, BRASS, 5);
  part.decal('wing', s * 3.08, .28, .40, 1.18, 1.26, s * -.08, .08);
  return part;
}

function buildCabinet(kit) {
  const part = kit.part('sorter-cabinet');
  part.box(0, -.08, 0, 4.62, 3.16, 1.24, .24, SHELL);
  part.ball(0, 1.42, 0, 2.18, .66, .70, SHELL_LIGHT, 10, 5);
  part.plate([[-1.92, 1.40], [-1.72, 2.12], [-1.06, 1.50]], .02, .82, .12, SHELL);
  part.plate([[1.92, 1.40], [1.72, 2.12], [1.06, 1.50]], .02, .82, .12, SHELL);
  part.box(0, 1.18, .04, 3.88, .34, 1.40, .12, BRASS_DARK);
  part.box(0, 1.17, .13, 3.45, .14, 1.48, .045, BRASS);
  part.box(-1.42, .56, .66, .92, .62, .10, .04, INK);
  part.box(0, .56, .66, .92, .62, .10, .04, INK);
  part.box(1.42, .56, .66, .92, .62, .10, .04, INK);
  part.decal('stamp', -1.42, .56, .725, .44, .30, -.06, .12);
  part.decal('letter', 1.42, .56, .725, .44, .30, .06, .08);
  // Side racks remain visible around the three proud drawers. These six
  // recessed pigeonholes give the broad front a useful postal silhouette
  // instead of leaving a flat brown expanse beside the owl's face.
  part.box(-1.48, -.86, .69, .74, .44, .10, .035, INK);
  part.box(1.48, -.86, .69, .74, .44, .10, .035, INK);
  part.box(-1.48, -.18, .69, .74, .44, .10, .035, INK);
  part.box(1.48, -.18, .69, .74, .44, .10, .035, INK);
  part.box(-1.48, .50, .69, .74, .44, .10, .035, INK);
  part.box(1.48, .50, .69, .74, .44, .10, .035, INK);
  part.decal('letter', -1.48, -.86, .75, .34, .20, -.04, .08);
  part.decal('stamp', 1.48, -.86, .75, .28, .18, .04, .08);
  part.decal('letter', -1.48, -.18, .75, .34, .20, .03, .08);
  part.decal('stamp', 1.48, -.18, .75, .28, .18, -.04, .08);
  part.decal('stamp', -1.48, .50, .75, .28, .18, -.04, .08);
  part.decal('letter', 1.48, .50, .75, .34, .20, .04, .08);
  part.box(-1.86, -1.58, 0, .62, .24, .82, .08, BRASS_DARK);
  part.box(1.86, -1.58, 0, .62, .24, .82, .08, BRASS_DARK);
  part.box(0, -1.55, .02, 3.52, .20, 1.34, .065, BRASS);
  return part;
}

function buildDrawer(kit) {
  const part = kit.part('sorter-drawer');
  // The cabinet shell is 1.24 m deep, so the drawer fronts must be proud of
  // its +Z face; keeping them at z=0 would make the whole rack disappear into
  // the body from the pilot's view.
  const dz = .58;
  part.box(0, 0, dz, 1.22, .64, .78, .12, BRASS_DARK);
  part.box(0, .02, dz + .37, 1.06, .52, .12, .075, SHELL_LIGHT);
  part.box(0, .26, dz + .45, .88, .065, .035, .018, CYAN, 0, .92);
  part.box(0, -.25, dz + .45, .88, .055, .035, .016, BRASS, 0, .18);
  part.ring(0, .01, dz + .46, .16, .045, BRASS, 12, 5);
  part.ball(0, .01, dz + .515, .055, .055, .022, PAPER, 8, 4);
  part.decal('wood', 0, -.10, dz + .445, .65, .26, 0, .04);
  // A little folded letter rises above the back edge when this drawer slides
  // forward. It is part of the drawer mesh, so it never needs its own draw.
  part.plate([[-.31, .31], [-.16, .52], [.28, .46], [.35, .29]], dz + .15, .055, .022, PAPER, .15);
  part.decal('letter', .02, .38, dz + .185, .42, .24, -.08, .25);
  return part;
}

function buildFace(kit) {
  const part = kit.part('sorter-face');
  // Sleepy, very readable eyes: dark enamel sockets, warm pin lights and a
  // small brass beak make the cabinet read as an owl at portrait scale.
  part.ball(-.74, .76, .78, .39, .34, .14, INK, 10, 5);
  part.ball(.74, .76, .78, .39, .34, .14, INK, 10, 5);
  part.ball(-.74, .76, .925, .115, .15, .035, PAPER, 8, 4, 0, .35);
  part.ball(.74, .76, .925, .115, .15, .035, PAPER, 8, 4, 0, .35);
  part.tube([[-1.10, 1.08, .84], [-.74, 1.22, .87], [-.36, 1.08, .84]], .065, BRASS_DARK, 5);
  part.tube([[1.10, 1.08, .84], [.74, 1.22, .87], [.36, 1.08, .84]], .065, BRASS_DARK, 5);
  part.plate([[-.30, .33], [0, .06], [.30, .33], [0, .54]], .91, .18, .06, BRASS);
  part.ball(0, .34, 1.02, .09, .12, .035, AMBER, 8, 4, 0, .3);
  part.decal('stamp', 0, 1.52, .75, .52, .32, 0, .08);
  return part;
}

function buildGlow(kit) {
  const part = kit.part('sorter-socket');
  // This is the hit/readability landmark: a cyan-rimmed amber seal between
  // the owl's face and the active drawer bank.
  const z = 1.10;
  part.ring(0, -.17, z, .39, .075, CYAN, 14, 5, .95);
  part.ball(0, -.17, z + .06, .22, .22, .075, AMBER, 10, 5, 0, 1.2);
  part.plate([[-.25, -.33], [0, -.48], [.25, -.33], [0, -.20]], z + .13, .055, .028, PAPER, .2);
  part.decal('seal', 0, -.17, z + .145, .38, .34, 0, 1.1);
  return part;
}

/**
 * Build the pooled Night Sorter. Construction is intentionally front-loaded:
 * each part builder lazily creates one shared geometry/material, while every
 * factory invocation only creates Mesh wrappers around those cached resources.
 */
export function buildSorter(kit) {
  const cabinetBuilder = buildCabinet(kit);
  const leftWingBuilder = wing(kit.part('sorter-wing-left'), -1);
  const rightWingBuilder = wing(kit.part('sorter-wing-right'), 1);
  const drawerBuilder = buildDrawer(kit);
  const faceBuilder = buildFace(kit);
  const glowBuilder = buildGlow(kit);

  // Each factory exposes eight meshes: cabinet, two wings, three copies of a
  // drawer geometry, face and socket. Factory calls only wrap cached geometry.
  return function createSorter() {
    const group = new THREE.Group();
    const cabinetMesh = cabinetBuilder.mesh();
    const leftWingMesh = leftWingBuilder.mesh();
    const rightWingMesh = rightWingBuilder.mesh();
    const drawer0 = drawerBuilder.mesh();
    const drawer1 = drawerBuilder.mesh();
    const drawer2 = drawerBuilder.mesh();
    const faceMesh = faceBuilder.mesh();
    const glowMesh = glowBuilder.mesh();
    drawer0.position.y = -.86;
    drawer1.position.y = -.16;
    drawer2.position.y = .54;
    drawer0.userData.sorterDrawer = 0;
    drawer1.userData.sorterDrawer = 1;
    drawer2.userData.sorterDrawer = 2;
    drawer0.userData.light = drawer1.userData.light = drawer2.userData.light = 1;
    glowMesh.userData.light = 1;
    cabinetMesh.userData.sorterPart = 'cabinet';
    leftWingMesh.userData.sorterPart = 'wing-left';
    rightWingMesh.userData.sorterPart = 'wing-right';
    faceMesh.userData.sorterPart = 'face';
    glowMesh.userData.sorterPart = 'socket';
    group.add(cabinetMesh, leftWingMesh, rightWingMesh, drawer0, drawer1, drawer2, faceMesh, glowMesh);

    let p0 = 0, p1 = 0, p2 = 0, lastDrawers = -1;
    const update = state => {
      const time = finite(state?.time);
      const dt = Math.min(.12, Math.max(.001, finite(state?.dt, 1 / 60)));
      const night = clamp01(finite(state?.night));
      const calm = Boolean(state?.calm);
      const done = clamp01(finite(state?.done));
      const drawers = done > 0 ? 3 : Math.max(0, Math.min(3, Math.floor(finite(state?.drawers))));
      const ready = Boolean(state?.ready);
      const motion = calm ? 0 : 1;
      const settle = 1 - Math.exp(-dt * (calm ? 28 : 14));
      const target0 = drawers > 0 ? 1 : 0;
      const target1 = drawers > 1 ? 1 : 0;
      const target2 = drawers > 2 ? 1 : 0;
      // Normal one-drawer steps ease open. A pooled/reused target can jump
      // several steps (or jump back to zero); snap those discontinuities so a
      // previous encounter can never leave a stale drawer visibly hanging.
      if (lastDrawers < 0 || Math.abs(drawers - lastDrawers) > 1) {
        p0 = target0; p1 = target1; p2 = target2;
      } else {
        p0 += (target0 - p0) * settle;
        p1 += (target1 - p1) * settle;
        p2 += (target2 - p2) * settle;
      }
      lastDrawers = drawers;
      if (Math.abs(p0) < .0001) p0 = 0; else if (Math.abs(1 - p0) < .0001) p0 = 1;
      if (Math.abs(p1) < .0001) p1 = 0; else if (Math.abs(1 - p1) < .0001) p1 = 1;
      if (Math.abs(p2) < .0001) p2 = 0; else if (Math.abs(1 - p2) < .0001) p2 = 1;

      // Each drawer opens toward +Z. Resetting all three every call makes
      // pooled reuse safe even if the simulation jumps directly from 3 to 0.
      drawer0.position.z = p0 * .92;
      drawer1.position.z = p1 * .92;
      drawer2.position.z = p2 * .92;
      drawer0.rotation.x = -.035 * p0;
      drawer1.rotation.x = -.035 * p1;
      drawer2.rotation.x = -.035 * p2;

      const flutter = motion * Math.sin(time * 2.1) * .055;
      leftWingMesh.rotation.z = -flutter;
      rightWingMesh.rotation.z = flutter;
      cabinetMesh.position.y = motion * Math.sin(time * 1.45) * .018;
      cabinetMesh.rotation.z = motion * Math.sin(time * .77) * .006;

      // A deterministic blink gives the sorter a life without a timer or an
      // allocation. Completion forces the eyes open for its happy stamp.
      const blinkWave = done > 0 ? 0 : motion * Math.max(0, Math.sin(time * .71 + .9));
      const blink = blinkWave * blinkWave * blinkWave * blinkWave * blinkWave * blinkWave * blinkWave * blinkWave;
      faceMesh.scale.y = 1 - blink * .30 + done * .06;
      faceMesh.scale.x = 1 + done * .04;
      faceMesh.position.y = .035 * done + motion * Math.sin(time * 1.8 + .4) * .009;
      faceMesh.rotation.z = motion * Math.sin(time * .83 + .2) * .008;

      const pulse = done > 0 ? (calm ? 0 : .5 + .5 * Math.sin(time * 4.2)) : calm ? 0 : .5 + .5 * Math.sin(time * (ready ? 5.6 : 3.2));
      const activeDrawer = drawers < 3 ? drawers : 2;
      const glowBase = .76 + night * .34 + done * .42;
      if (done > 0) {
        const successLight = 1.28 + night * .30 + pulse * .28;
        drawer0.userData.light = drawer1.userData.light = drawer2.userData.light = successLight;
        glowMesh.userData.light = 1.55 + night * .30 + pulse * .42;
        glowMesh.rotation.z = (.12 + .05 * pulse) * done;
      } else {
        drawer0.userData.light = glowBase + (activeDrawer === 0 ? .72 * (ready ? .65 + .35 * pulse : .72) : 0);
        drawer1.userData.light = glowBase + (activeDrawer === 1 ? .72 * (ready ? .65 + .35 * pulse : .72) : 0);
        drawer2.userData.light = glowBase + (activeDrawer === 2 ? .72 * (ready ? .65 + .35 * pulse : .72) : 0);
        glowMesh.userData.light = .9 + night * .35 + pulse * (ready ? .7 : .18);
        glowMesh.rotation.z = 0;
      }
    };

    return { group, update };
  };
}

