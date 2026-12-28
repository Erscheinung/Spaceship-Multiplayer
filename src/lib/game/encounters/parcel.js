import * as THREE from 'three';

const INK = 0x39283a;
const KRAFT = 0xd9a86c;
const KRAFT_LIGHT = 0xe9bd7e;
const KRAFT_SHADE = 0xc78b59;
const CREAM = 0xffe9b1;
const FEATHER = 0xfff4d4;
const CORAL = 0xe65b59;
const CORAL_DARK = 0xb82f3e;
const WAX = 0xef4c55;
const WAX_EDGE = 0x8f2638;

const clamp01 = value => value < 0 ? 0 : value > 1 ? 1 : Number.isFinite(value) ? value : 0;

// A bright, rounded paper character rather than a hard carton. Four merged
// parts keep the two wings independently animatable while all geometry is
// shared by pooled copies.
export function buildParcel(kit) {
  const body = kit.part('light kraft parcel pillow');
  body.ball(0, 0, 0, .8, .6, .56, KRAFT, 18, 9, 0, .16);
  // Sculpt the single lathed pillow once, avoiding intersecting lobes.
  const sculpt = body.mesh(), position = sculpt.geometry.attributes.position;
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
    position.setXYZ(i,
      Math.sign(x) * Math.pow(Math.abs(x) / .8, .72) * .8,
      Math.sign(y) * Math.pow(Math.abs(y) / .6, .72) * .6,
      Math.sign(z) * Math.pow(Math.abs(z) / .56, .72) * .56);
  }
  position.needsUpdate = true;
  sculpt.geometry.computeVertexNormals();
  sculpt.geometry.computeBoundingBox();
  sculpt.geometry.computeBoundingSphere();

  const ribbon = kit.part('parcel cream coral ribbon bow face');
  ribbon.plate([[-.17, -.62], [.17, -.62], [.17, .62], [-.17, .62]], .61, .038, .014, CREAM, .08);
  ribbon.plate([[-.73, -.15], [.73, -.15], [.73, .15], [-.73, .15]], .635, .04, .014, CORAL, .06);
  ribbon.tube([[0, -.62, .55], [0, .3, .55], [0, .64, .16], [0, .62, -.4]], .075, CREAM, 6, .08);
  ribbon.tube([[-.68, .02, .61], [.68, .02, .61]], .075, CORAL, 6, .05);
  ribbon.ball(-.27, .68, .16, .3, .18, .1, CORAL, 9, 4, -.12, .1);
  ribbon.ball(.27, .68, .16, .3, .18, .1, CORAL, 9, 4, .12, .1);
  // Dark inset ellipsoids make the two bow loops read as folded openings.
  ribbon.ball(-.27, .68, .265, .13, .08, .025, INK, 8, 3);
  ribbon.ball(.27, .68, .265, .13, .08, .025, INK, 8, 3);
  ribbon.ball(0, .67, .42, .14, .14, .11, CORAL_DARK, 8, 4, 0, .1);
  ribbon.plate([[-.08, .54], [-.3, .36], [-.16, .34], [.02, .52]], .18, .035, .008, CREAM);
  ribbon.plate([[.08, .54], [.3, .36], [.16, .34], [-.02, .52]], .18, .035, .008, CREAM);

  // One large red seal is the weak point. Curved tubes above it form the
  // sleepy face without atlas/decal clutter.
  ribbon.ball(0, -.06, .7, .235, .225, .085, WAX, 10, 5, 0, .12);
  ribbon.ring(0, -.06, .79, .235, .027, WAX_EDGE, 10, 5, .07);
  ribbon.tube([[-.36, .37, .72], [-.3, .32, .74], [-.22, .29, .74], [-.14, .32, .74], [-.08, .37, .72]], .027, INK, 4, 0);
  ribbon.tube([[.08, .37, .72], [.14, .32, .74], [.22, .29, .74], [.3, .32, .74], [.36, .37, .72]], .027, INK, 4, 0);

  const wing = side => {
    const b = kit.part(side < 0 ? 'parcel cream dove left wing' : 'parcel cream dove right wing');
    const s = side;
    // Three overlapping cream ellipsoids read as swept dove feathers at 50px;
    // rising centres create the feathered tip without flat wing plates.
    b.ball(s * .34, .27, .47, .4, .1, .085, CREAM, 9, 4, 0, .1);
    b.ball(s * .12, .17, .48, .26, .11, .085, FEATHER, 9, 4, 0, .1);
    b.ball(s * .36, .28, .48, .3, .1, .08, CREAM, 9, 4, 0, .1);
    b.ball(s * .56, .43, .47, .23, .075, .07, FEATHER, 9, 4, 0, .1);
    return b;
  };
  const leftWing = wing(-1), rightWing = wing(1);

  return () => {
    const group = new THREE.Group();
    const bodyMesh = body.mesh();
    const ribbonMesh = ribbon.mesh();
    const leftMesh = leftWing.mesh();
    const rightMesh = rightWing.mesh();
    leftMesh.position.x = -.69;
    rightMesh.position.x = .69;
    group.add(bodyMesh, ribbonMesh, leftMesh, rightMesh);

    return {
      group,
      update(state) {
        const open = clamp01(state.open);
        const ready = state.ready ? 1 : 0;
        const done = clamp01(state.done);
        const calm = state.calm ? 1 : 0;
        const time = Number.isFinite(state.time) ? state.time : 0;
        const index = Number.isFinite(state.index) ? state.index : 0;
        const reveal = open > .02 ? open : ready ? .35 : 0;
        const phase = calm ? 0 : Math.sin(time * 8.4 + index * .7);
        const float = calm ? 0 : Math.sin(time * 2.1 + index) * .035;
        const flap = phase * (.08 + reveal * .12 + done * .16);
        const burst = done > 0 ? Math.sin(done * Math.PI) : 0;
        const sealed = !ready && open < .01;

        bodyMesh.position.set(0, float, 0);
        bodyMesh.rotation.set(0, float * .35, float * .18);
        bodyMesh.scale.setScalar(1 + burst * .08);
        bodyMesh.userData.light = .2 + done * .28 + burst * .22;
        bodyMesh.userData.night = state.night;

        ribbonMesh.position.set(0, float * .35 + burst * .03, .015 + reveal * .025);
        ribbonMesh.rotation.set(-reveal * .07 + burst * .05, float * .18, float * .12);
        ribbonMesh.scale.setScalar(1 + burst * .13);
        ribbonMesh.userData.light = sealed ? .01 : .18 + ready * .62 + reveal * .2 + done * .3 + burst * .24;
        ribbonMesh.userData.night = state.night;

        leftMesh.position.set(-.69, float * .3, .01);
        rightMesh.position.set(.69, -float * .3, .01);
        leftMesh.rotation.set(0, .04 * reveal, -.1 - flap);
        rightMesh.rotation.set(0, -.04 * reveal, .1 + flap);
        leftMesh.scale.set(1 + burst * .08, 1 + reveal * .1 + burst * .08, 1);
        rightMesh.scale.set(1 + burst * .08, 1 + reveal * .1 + burst * .08, 1);
        leftMesh.userData.light = .13 + reveal * .22 + done * .3;
        rightMesh.userData.light = .13 + reveal * .22 + done * .3;
        leftMesh.userData.night = state.night;
        rightMesh.userData.night = state.night;
      }
    };
  };
}
