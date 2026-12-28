import * as THREE from 'three';

const INK = 0x33283a;
const PAPER = 0xb8754d;
const PAPER_LIGHT = 0xdca06a;
const PAPER_DARK = 0x744332;
const CORD = 0x54332f;
const CORAL = 0xd85b54;
const BRASS = 0xe5a44e;
const WAX = 0xff725d;
const WAX_HOT = 0xffc05e;

const clamp01 = value => value < 0 ? 0 : value > 1 ? 1 : Number.isFinite(value) ? value : 0;

// The parcel is deliberately built as four shared meshes: rounded parcel
// body, hinged paper flaps/ribbon, glowing wax weak point, and a small brass
// propeller.  This keeps every copy expressive while staying cheap for the
// four-car train and makes each animation a transform of an existing child.
export function buildParcel(kit) {
  const body = kit.part('runaway parcel body');
  body.box(0, 0, 0, 1.42, 1.06, 1.08, .17, PAPER);
  body.box(0, .08, .54, 1.09, .64, .045, .045, PAPER_LIGHT, 0, .08);
  body.tube([[-.68, .02, .59], [.68, .02, .59]], .034, CORD, 5, .04);
  body.tube([[0, -.5, .59], [0, .5, .59]], .034, CORD, 5, .04);
  body.tube([[-.55, .53, .05], [0, .53, .05], [.55, .53, .05]], .03, CORD, 5, .04);
  body.plate([[-.62, .46], [0, .57], [.62, .46], [.49, .31], [0, .4], [-.49, .31]], .58, .022, .008, PAPER_DARK);
  body.decal('paper', 0, .05, .59, .85, .5, 0, .05);
  body.decal('stamp', .4, .3, .625, .27, .26, .12, .16);

  // The sleepy face sits above the address label, so the parcel reads as a
  // living post-office character rather than a plain box at a distance.
  body.ball(-.18, .19, .625, .065, .045, .035, INK, 7, 3);
  body.ball(.18, .19, .625, .065, .045, .035, INK, 7, 3);
  body.tube([[-.27, .25, .644], [-.18, .22, .647], [-.09, .25, .644]], .021, INK, 4, 0);
  body.tube([[.09, .25, .644], [.18, .22, .647], [.27, .25, .644]], .021, INK, 4, 0);
  body.tube([[-.12, .03, .64], [0, -.015, .646], [.12, .03, .64]], .018, INK, 4, 0);

  const flaps = kit.part('runaway parcel flaps');
  // The pivot is the parcel's upper seam. At open=0 these overlap the lid;
  // rotation around the child origin springs them toward the pilot.
  flaps.plate([[-.64, -.52], [.64, -.52], [.43, .28], [0, .52], [-.43, .28]], .02, .055, .035, PAPER_LIGHT, .13);
  flaps.plate([[-.56, -.47], [.56, -.47], [0, .34]], .065, .018, .008, CORAL, .16);
  flaps.tube([[0, -.04, .11], [.18, .28, .11], [.09, .58, .12], [.3, .82, .13]], .031, CORAL, 5, .3);
  flaps.tube([[.03, -.03, .125], [-.08, .35, .125], [-.02, .7, .13]], .024, BRASS, 5, .28);
  flaps.decal('letter', 0, .12, .13, .5, .34, 0, .12);

  const signal = kit.part('runaway parcel wax seal');
  signal.ball(0, .04, .68, .14, .14, .075, WAX, 10, 5, 0, 1.05);
  signal.decal('seal', 0, .04, .765, .28, .28, 0, 1.3);
  signal.ball(0, .04, .79, .035, .035, .018, WAX_HOT, 7, 3, 0, 1.15);
  signal.decal('stamp', -.42, .29, .635, .23, .23, -.1, .22);

  const propeller = kit.part('runaway parcel propeller');
  propeller.ring(0, 0, -.61, .31, .042, BRASS, 12, 5, .18);
  propeller.plate([[-.065, .02], [-.11, .49], [.04, .66], [.16, .06]], -.61, .045, .018, CORAL, .1);
  propeller.plate([[.065, -.02], [.11, -.49], [-.04, -.66], [-.16, -.06]], -.61, .045, .018, CORAL, .1);
  propeller.ball(0, 0, -.66, .105, .105, .075, WAX, 8, 4, 0, .42);
  propeller.tube([[-.58, 0, -.47], [-.35, 0, -.58]], .038, CORD, 5, .03);
  propeller.tube([[.58, 0, -.47], [.35, 0, -.58]], .038, CORD, 5, .03);
  // Two little swept paper wings sit outside the parcel silhouette and catch
  // the pilot's view even though the spinning propeller is behind the body.
  propeller.plate([[-.62, .02], [-1.02, .2], [-.9, .42], [-.38, .25]], .58, .045, .018, CORAL, .12);
  propeller.plate([[.62, .02], [1.02, .2], [.9, .42], [.38, .25]], .58, .045, .018, CORAL, .12);

  return () => {
    const group = new THREE.Group();
    const bodyMesh = body.mesh();
    const flapMesh = flaps.mesh();
    const signalMesh = signal.mesh();
    const propellerMesh = propeller.mesh();
    flapMesh.position.set(0, .51, .03);
    signalMesh.position.set(0, 0, 0);
    propellerMesh.position.set(0, 0, 0);
    group.add(bodyMesh, flapMesh, signalMesh, propellerMesh);

    return {
      group,
      update(state) {
        const open = clamp01(state.open);
        const ready = state.ready ? 1 : 0;
        const done = clamp01(state.done);
        const calm = state.calm ? 1 : 0;
        const time = Number.isFinite(state.time) ? state.time : 0;
        const index = Number.isFinite(state.index) ? state.index : 0;
        const variant = ((index % 3) + 3) % 3;
        // The lead parcel is vulnerable while deliveryVisuals still reports
        // open=0. Keep a generous half-open reveal in that state so the wax
        // seal is visible and the flaps never pop back shut after the tell.
        const reveal = open > .02 ? open : ready ? .48 : 0;
        const drift = calm ? 0 : Math.sin(time * (1.45 + variant * .18) + index * .7) * .055;
        const nod = calm ? 0 : Math.sin(time * 2.2 + index * .9) * .035;
        const propSpin = calm ? 0 : time * (3.8 + variant * .7) * (index % 2 ? -1 : 1);
        const burst = done > 0 ? Math.sin(done * Math.PI) * (1 - done * .22) : 0;

        bodyMesh.position.set(0, drift, 0);
        bodyMesh.rotation.set(nod, drift * .6, drift * .35);
        bodyMesh.scale.setScalar(1 + burst * .09);
        bodyMesh.userData.light = .28 + done * .42;
        bodyMesh.userData.night = state.night;

        flapMesh.position.set(0, .51 + drift * .3, .03);
        flapMesh.rotation.set(Math.PI / 2 - reveal * 1.55 + nod * .25, drift * .35, drift * .7);
        flapMesh.scale.set(1 + burst * .08, .86 + reveal * .14 + burst * .04, 1);
        flapMesh.userData.light = .2 + reveal * .34 + done * .35;
        flapMesh.userData.night = state.night;

        signalMesh.position.set(0, drift * .45, .01 + reveal * .02);
        signalMesh.rotation.set(0, 0, drift * .25);
        signalMesh.scale.setScalar(1 + (ready ? .08 : 0) + burst * .2);
        signalMesh.userData.light = !ready && open < .01 ? .01 : .18 + ready * 1.18 + reveal * .28 + done * .55 + burst * .35;
        signalMesh.userData.night = state.night;

        propellerMesh.position.set(0, drift * .2, 0);
        propellerMesh.rotation.set(nod * .2, drift * .3, propSpin);
        propellerMesh.scale.set(1 + variant * .035, 1 - variant * .02, 1);
        propellerMesh.userData.light = .22 + done * .25;
        propellerMesh.userData.night = state.night;
      }
    };
  };
}

