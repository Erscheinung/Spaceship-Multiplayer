import * as THREE from 'three';

const INK = 0x30283d;
const COLLAR = 0x674659;
const WING_TEAL = 0x2c7e86;
const WING_TEAL_DARK = 0x22566b;
const WING_CORAL = 0xd96560;
const WING_GOLD = 0xf1b65b;
const LAMP = 0xffa938;
const LAMP_HOT = 0xffe7a0;

const clamp01 = value => value < 0 ? 0 : value > 1 ? 1 : Number.isFinite(value) ? value : 0;

// A moth is three shared meshes: the lamp-and-collar body and one mesh for
// each stained-paper wing.  The wing meshes are built with their root at the
// local origin, so folding is a cheap child rotation rather than a geometry
// rewrite.  The chest remains a large, front-facing amber target in every
// state, including the folded tell.
export function buildMoth(kit) {
  const body = kit.part('static moth body');
  body.ball(0, 0, 0, .58, .72, .46, INK, 10, 6);
  body.ball(0, -.04, .36, .39, .46, .25, LAMP, 10, 6, 0, 1.25);
  body.ring(0, -.04, .59, .43, .045, LAMP_HOT, 12, 5, .9);
  body.decal('dial', 0, -.04, .66, .47, .45, 0, .72);

  // A soft, furry collar is made from overlapping low-sided tufts.  It gives
  // the lamp a characterful silhouette without adding a fourth draw call.
  body.ball(-.38, .34, .02, .23, .27, .22, COLLAR, 7, 4, -.24, .08);
  body.ball(-.19, .48, .03, .25, .29, .23, COLLAR, 7, 4, -.1, .08);
  body.ball(0, .54, .04, .27, .31, .24, COLLAR, 7, 4, 0, .08);
  body.ball(.19, .48, .03, .25, .29, .23, COLLAR, 7, 4, .1, .08);
  body.ball(.38, .34, .02, .23, .27, .22, COLLAR, 7, 4, .24, .08);

  // Sleepy, pin-like eyes and two feathered antennae face the pilot.
  body.ball(-.17, .21, .73, .09, .095, .052, INK, 7, 4);
  body.ball(.17, .21, .73, .09, .095, .052, INK, 7, 4);
  body.ball(-.153, .225, .78, .024, .026, .012, LAMP_HOT, 6, 3, 0, .2);
  body.ball(.153, .225, .78, .024, .026, .012, LAMP_HOT, 6, 3, 0, .2);
  body.tube([[-.23, .57, .05], [-.47, .86, .08], [-.72, 1.01, .11]], .034, COLLAR, 5, .08);
  body.tube([[.23, .57, .05], [.47, .86, .08], [.72, 1.01, .11]], .034, COLLAR, 5, .08);
  body.tube([[-.71, 1.01, .11], [-.83, 1.08, .12]], .024, WING_GOLD, 5, .16);
  body.tube([[.71, 1.01, .11], [.83, 1.08, .12]], .024, WING_GOLD, 5, .16);

  const wing = side => {
    const b = kit.part(side < 0 ? 'static moth left wing' : 'static moth right wing');
    const s = side;
    b.plate([[0, .28], [s * .48, 1.04], [s * 1.43, 1.7], [s * 2.45, 1.42],
      [s * 2.33, .65], [s * 1.68, .04], [s * .62, -.2]], .05, .12, .055, WING_TEAL);
    b.plate([[s * .16, .36], [s * .68, 1.0], [s * 1.44, 1.42], [s * 2.15, 1.25],
      [s * 1.7, .65], [s * .73, .08]], .13, .024, .012, WING_CORAL, .18);
    b.plate([[s * .27, .4], [s * .76, 1.0], [s * 1.37, 1.38], [s * 1.52, .93],
      [s * .77, .2]], .15, .014, 0, WING_GOLD, .16);
    b.tube([[0, .3, .14], [s * .82, .61, .14], [s * 1.78, 1.18, .14], [s * 2.38, 1.33, .14]], .034, WING_GOLD, 5, .25);
    b.tube([[0, .3, .145], [s * 1.16, .12, .145], [s * 2.2, .62, .145]], .028, WING_TEAL_DARK, 5, .08);
    b.decal('stamp', s * 1.62, .92, .18, .53, .53, s * .14, .18);
    b.decal('wing', s * 1.24, .84, .175, 1.25, 1.18, s * .1, .08);
    return b;
  };
  const leftWing = wing(-1), rightWing = wing(1);

  return () => {
    const group = new THREE.Group();
    const bodyMesh = body.mesh();
    const leftMesh = leftWing.mesh();
    const rightMesh = rightWing.mesh();
    leftMesh.position.x = -.57;
    rightMesh.position.x = .57;
    group.add(bodyMesh, leftMesh, rightMesh);

    return {
      group,
      update(state) {
        const open = clamp01(state.open);
        const done = clamp01(state.done);
        const ready = state.ready ? 1 : 0;
        const calm = state.calm ? 1 : 0;
        const time = Number.isFinite(state.time) ? state.time : 0;
        const index = Number.isFinite(state.index) ? state.index : 0;
        const sway = calm ? 0 : Math.sin(time * 4.7 + index * .9) * .045;
        const flutter = calm ? 0 : Math.sin(time * 8.2 + index * 1.7) * (.025 + done * .12);
        const fold = 1 - open;
        const burst = done > 0 ? Math.sin(done * Math.PI) * (1 - done * .25) : 0;

        bodyMesh.position.set(0, sway * .45, 0);
        bodyMesh.rotation.set(0, sway * .5, sway * .18);
        bodyMesh.scale.setScalar(1 + burst * .12);
        bodyMesh.userData.light = !ready && open < .01 ? .01 : .08 + ready * 1.12 + done * .5 + burst * .38;
        bodyMesh.userData.night = state.night;

        leftMesh.position.set(-.57, sway * .2, .02);
        rightMesh.position.set(.57, -sway * .2, .02);
        // Fold the stained-paper wings over the lamp around their vertical
        // roots as well as pitching them forward.  The yaw is what turns the
        // five-metre open silhouette into a compact, unmistakable cocoon.
        leftMesh.rotation.set(-fold * .22 + flutter, fold * 1.45 - .035 * open, -.06 * open + sway);
        rightMesh.rotation.set(fold * .22 - flutter, -fold * 1.45 + .035 * open, .06 * open - sway);
        leftMesh.scale.set(1 + burst * .08, 1 + burst * .06, 1);
        rightMesh.scale.set(1 + burst * .08, 1 + burst * .06, 1);
        leftMesh.userData.light = .28 + open * .38 + done * .42;
        rightMesh.userData.light = .28 + open * .38 + done * .42;
        leftMesh.userData.night = state.night;
        rightMesh.userData.night = state.night;
      }
    };
  };
}

