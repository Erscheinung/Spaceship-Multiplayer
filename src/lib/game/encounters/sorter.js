import * as THREE from 'three';

// The Night Sorter is an owl first and a cabinet second: a round teal body,
// cream breast, enormous amber eyes and soft layered wings are the silhouette.
// Each construction pass becomes one cached kit geometry; only Mesh wrappers
// and child transforms belong to a pooled copy.
const clamp01 = value => value <= 0 ? 0 : value >= 1 ? 1 : value;
const finite = (value, fallback = 0) => Number.isFinite(value) ? value : fallback;

const INK = 0x152337;
const TEAL = 0x176479;
const TEAL_LIGHT = 0x39a5a7;
const TEAL_DARK = 0x123d55;
const CREAM = 0xfff4d2;
const CREAM_SHADE = 0xffd6a6;
const CORAL = 0xd85c65;
const CORAL_LIGHT = 0xf18470;
const BRASS = 0xffc875;
const BRASS_DARK = 0x9c5d45;
const AMBER = 0xffa13e;
const CYAN = 0x27e4ed;

function buildBody(kit) {
  const part = kit.part('sorter-body');
  // A broad lathed barrel gives the sorter a soft, sleepy shoulder line.
  part.ball(0, -.10, 0, 2.42, 1.98, .84, TEAL, 12, 7);
  part.ball(0, 1.08, .02, 1.92, .76, .76, TEAL_LIGHT, 10, 5);
  part.ball(0, -.42, .82, 1.57, 1.48, .16, CREAM, 12, 7);
  // Overlapping ellipsoids make the breast read as layered feathers instead
  // of a flat bib, while remaining one merged draw.
  part.ball(0, -.98, .98, .70, .56, .14, CREAM, 9, 5);
  part.ball(0, -.28, .98, .82, .64, .14, CREAM, 10, 5);
  // Tapered, swept-up tufts break the round body into an owl silhouette.
  part.plate([[-1.98, 1.20], [-1.58, 2.92], [-.88, 1.52]], .02, .72, .12, TEAL_DARK);
  part.plate([[1.98, 1.20], [1.58, 2.92], [.88, 1.52]], .02, .72, .12, TEAL_DARK);
  part.plate([[-1.73, 2.14], [-1.58, 2.68], [-1.35, 2.16]], .40, .16, .035, CREAM);
  part.plate([[1.73, 2.14], [1.58, 2.68], [1.35, 2.16]], .40, .16, .035, CREAM);
  // A small brass chest seal anchors the vertical drawer stack.
  part.ring(0, -.48, 1.00, .30, .045, BRASS_DARK, 12, 5, .12);
  part.ball(0, -.48, 1.055, .11, .11, .035, AMBER, 8, 4, 0, .38);
  return part;
}

function appendWing(part, side) {
  const s = side < 0 ? -1 : 1;
  const rz = side < 0 ? -.16 : .16;
  // Rounded feather layers, staggered like a fan rather than a single plate.
  part.ball(s * 2.18, .18, .02, .68, 1.58, .28, TEAL_DARK, 10, 6, rz);
  part.ball(s * 2.68, -.16, .06, .64, 1.34, .25, TEAL, 10, 6, rz);
  part.ball(s * 3.08, -.68, .10, .56, 1.08, .22, TEAL_LIGHT, 10, 5, rz);
  part.ball(s * 3.27, -1.27, .15, .46, .82, .20, TEAL_DARK, 9, 5, rz);
  part.ball(s * 2.55, .82, .30, .40, .64, .18, CREAM_SHADE, 9, 5, rz);
  part.ball(s * 3.01, .42, .32, .34, .56, .16, CREAM, 9, 5, rz);
}

function buildWings(kit) {
  const part = kit.part('sorter-wings');
  appendWing(part, -1);
  appendWing(part, 1);
  return part;
}

function buildDrawer(kit) {
  const part = kit.part('sorter-drawer');
  // Rounded capsule drawers sit in front of the chest. Their common geometry
  // is copied three times and translated by the factory.
  part.ball(0, 0, .91, .78, .27, .18, CORAL, 11, 5);
  part.ball(0, .01, 1.07, .67, .18, .07, CORAL_LIGHT, 10, 5);
  part.ball(0, -.12, 1.10, .58, .045, .025, BRASS_DARK, 8, 4, 0, .12);
  part.ring(0, -.01, 1.19, .16, .05, BRASS, 12, 5);
  part.ball(0, -.01, 1.245, .052, .052, .025, CREAM, 8, 4);
  part.decal('wood', 0, -.06, 1.145, .60, .22, 0, .06);
  // Cream envelopes peek over the back edge as soon as a drawer is pulled.
  part.plate([[-.27, .15], [-.15, .39], [.20, .35], [.30, .15]], 1.20, .055, .018, CREAM, .16);
  part.decal('letter', .02, .27, 1.24, .34, .18, -.08, .28);
  return part;
}

function buildFace(kit) {
  const part = kit.part('sorter-face');
  // Oversized sockets and amber irises carry the face at 120 pixels.
  part.ball(-.93, 1.15, .83, .73, .70, .16, INK, 12, 7);
  part.ball(.93, 1.15, .83, .73, .70, .16, INK, 12, 7);
  part.ball(-.93, 1.15, 1.00, .56, .58, .13, AMBER, 12, 7, 0, .58);
  part.ball(.93, 1.15, 1.00, .56, .58, .13, AMBER, 12, 7, 0, .58);
  part.ball(-.93, 1.13, 1.125, .19, .27, .045, INK, 9, 5);
  part.ball(.93, 1.13, 1.125, .19, .27, .045, INK, 9, 5);
  part.ball(-.76, 1.37, 1.15, .09, .12, .025, CREAM, 8, 4, 0, .2);
  part.ball(.76, 1.37, 1.15, .09, .12, .025, CREAM, 8, 4, 0, .2);
  // A crisp triangle between the eyes reads as a beak even in the tiny shot.
  part.plate([[-.28, .48], [0, .08], [.28, .48], [0, .69]], 1.20, .15, .045, BRASS);
  part.ball(0, .37, 1.29, .05, .06, .02, BRASS_DARK, 8, 4);
  part.ball(-1.03, 1.47, .86, .38, .20, .10, CREAM_SHADE, 8, 4, -.18);
  part.ball(1.03, 1.47, .86, .38, .20, .10, CREAM_SHADE, 8, 4, .18);
  part.decal('stamp', 0, 1.72, .78, .42, .27, 0, .08);
  return part;
}

function buildLids(kit) {
  const part = kit.part('sorter-lids');
  // Dark upper-lid wedges sit in front of the amber pupils while working and
  // lift as one child on completion. They are broad enough to read as sleepy
  // half-lids in the 120px shot.
  part.plate([[-1.62, 1.10], [-1.39, 1.67], [-.92, 1.72], [-.28, 1.45], [-.40, 1.16], [-.93, 1.32], [-1.40, 1.24]], 1.30, .06, .035, INK);
  part.plate([[1.62, 1.10], [1.39, 1.67], [.92, 1.72], [.28, 1.45], [.40, 1.16], [.93, 1.32], [1.40, 1.24]], 1.30, .06, .035, INK);
  return part;
}

function buildActiveRing(kit) {
  const part = kit.part('sorter-active-ring');
  part.ring(0, 0, 0, .31, .08, CYAN, 16, 5, 1.5);
  return part;
}

/**
 * Build the pooled Night Sorter. Kit geometry is lazy and cached by each
 * builder; every factory invocation creates fresh Mesh wrappers only.
 */
export function buildSorter(kit) {
  const bodyBuilder = buildBody(kit);
  const wingsBuilder = buildWings(kit);
  const drawerBuilder = buildDrawer(kit);
  const faceBuilder = buildFace(kit);
  const lidsBuilder = buildLids(kit);
  const activeRingBuilder = buildActiveRing(kit);

  return function createSorter() {
    const group = new THREE.Group();
    const bodyMesh = bodyBuilder.mesh();
    const wingsMesh = wingsBuilder.mesh();
    const drawer0 = drawerBuilder.mesh();
    const drawer1 = drawerBuilder.mesh();
    const drawer2 = drawerBuilder.mesh();
    const faceMesh = faceBuilder.mesh();
    const lidMesh = lidsBuilder.mesh();
    const activeRing = activeRingBuilder.mesh();
    // Keep the top capsule below the eyes and triangular beak; the chest has
    // enough height to carry this lower, more legible vertical stack.
    drawer0.position.y = -1.65;
    drawer1.position.y = -.94;
    drawer2.position.y = -.23;
    drawer0.userData.sorterDrawer = 0;
    drawer1.userData.sorterDrawer = 1;
    drawer2.userData.sorterDrawer = 2;
    drawer0.userData.light = drawer1.userData.light = drawer2.userData.light = 0;
    bodyMesh.userData.sorterPart = 'body';
    wingsMesh.userData.sorterPart = 'wings';
    faceMesh.userData.sorterPart = 'face';
    lidMesh.userData.sorterPart = 'lids';
    lidMesh.userData.light = 0;
    activeRing.userData.sorterPart = 'active-ring';
    activeRing.userData.light = 0;
    group.add(bodyMesh, wingsMesh, drawer0, drawer1, drawer2, faceMesh, lidMesh, activeRing);

    let p0 = 0, p1 = 0, p2 = 0, lastDrawers = -1;
    const update = state => {
      const time = finite(state?.time);
      const dt = Math.min(.12, Math.max(.001, finite(state?.dt, 1 / 60)));
      const night = clamp01(finite(state?.night));
      const calm = Boolean(state?.calm);
      const done = clamp01(finite(state?.done));
      // Completion is a happy all-drawers-out state even if the fixture still
      // reports the last hit's drawer count.
      const drawers = done > 0 ? 3 : Math.max(0, Math.min(3, Math.floor(finite(state?.drawers))));
      const ready = Boolean(state?.ready);
      const motion = calm ? 0 : 1;
      const settle = 1 - Math.exp(-dt * (calm ? 28 : 14));
      const target0 = drawers > 0 ? 1 : 0;
      const target1 = drawers > 1 ? 1 : 0;
      const target2 = drawers > 2 ? 1 : 0;
      // Ease normal one-drawer steps. Snap larger jumps so pooled reuse never
      // leaves a previous encounter's drawer visibly hanging.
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
      drawer0.position.z = p0 * .88;
      drawer1.position.z = p1 * .88;
      drawer2.position.z = p2 * .88;
      drawer0.rotation.x = -.035 * p0;
      drawer1.rotation.x = -.035 * p1;
      drawer2.rotation.x = -.035 * p2;

      wingsMesh.rotation.z = motion * Math.sin(time * 2.0) * .012;
      bodyMesh.position.y = motion * Math.sin(time * 1.35) * .018;
      bodyMesh.rotation.z = motion * Math.sin(time * .73) * .006;

      // Work mode is a sleepy half-lid; completion forces wide, bright eyes.
      const blinkWave = done > 0 ? 0 : motion * Math.max(0, Math.sin(time * .71 + .9));
      const blink = blinkWave * blinkWave * blinkWave * blinkWave * blinkWave * blinkWave * blinkWave * blinkWave;
      faceMesh.scale.y = done > 0 ? 1.08 : .96 - blink * .04;
      faceMesh.scale.x = 1 + done * .04;
      faceMesh.position.y = .035 * done + motion * Math.sin(time * 1.8 + .4) * .009;
      faceMesh.rotation.z = motion * Math.sin(time * .83 + .2) * .008;
      lidMesh.position.y = done > 0 ? .68 : 0;
      faceMesh.userData.light = done > 0 ? 1.35 : .92;

      const pulse = done > 0 ? (calm ? 0 : .5 + .5 * Math.sin(time * 4.2)) : calm ? 0 : .5 + .5 * Math.sin(time * (ready ? 5.6 : 3.2));
      if (done > 0) {
        // The success pose turns the cyan rack lights off; the eyes and
        // ivory chest carry the happy read instead.
        drawer0.userData.light = drawer1.userData.light = drawer2.userData.light = 0;
        activeRing.visible = false;
        activeRing.userData.light = 0;
      } else {
        const activeDrawer = drawers < 3 ? drawers : -1;
        activeRing.visible = activeDrawer >= 0;
        if (activeDrawer >= 0) {
          const activeY = activeDrawer === 0 ? -1.65 : activeDrawer === 1 ? -.94 : -.23;
          const activeP = activeDrawer === 0 ? p0 : activeDrawer === 1 ? p1 : p2;
          activeRing.position.y = activeY;
          activeRing.position.z = 1.18 + activeP * .88;
          activeRing.userData.light = 1.95 + night * .25 + (ready ? .55 * pulse : .18);
        } else activeRing.userData.light = 0;
        drawer0.userData.light = drawer1.userData.light = drawer2.userData.light = 0;
      }
    };

    return { group, update };
  };
}

