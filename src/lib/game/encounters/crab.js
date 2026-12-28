import * as THREE from 'three';

// The sign crab is a small piece of stage machinery rather than a box with
// legs: an enamel post-box shell, brass joints, shutters that actually swing
// from their inner hinges, and a cyan service socket behind them. Each part
// is merged once by the encounter kit; factories only create meshes that share
// those cached geometries and materials.
const clamp01 = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const smooth = value => { const t = clamp01(value); return t * t * (3 - 2 * t); };

const ENAMEL = 0x176471;
const ENAMEL_LIGHT = 0x2d8a88;
const CORAL = 0xd7655b;
const CORAL_LIGHT = 0xf28a68;
const BRASS = 0xe0a04f;
const BRASS_HIGHLIGHT = 0xffd47a;
const INK = 0x27233b;
const CYAN_DARK = 0x08758d;
const CYAN = 0x2de8f1;
const CYAN_HOT = 0xbfffff;
const AMBER = 0xffc86e;

/**
 * Build the shared Sign Crab geometry and return its pooled factory.
 *
 * `kit.part(name)` owns the material policy and its lazy geometry cache. A
 * part is deliberately requested only once here; every call to `b.mesh()` in
 * the returned factory is a new Mesh over the same built resources.
 */
export function buildCrab(kit) {
  const shell = kit.part('crab-shell');
  shell.box(0, -0.02, -0.16, 3.16, 1.92, 1.12, .24, ENAMEL, 0);
  // The curved coral carapace sits on the pilot-facing face of the box. It is
  // intentionally proud of the enamel body so the crab cannot read as a bare
  // rectangular sign at encounter distance.
  shell.ball(0, .03, .35, 1.28, .78, .32, CORAL, 10, 6, 0, 0);
  shell.box(0, .83, -.12, 2.72, .27, 1.04, .10, BRASS, 0);
  shell.plate([[-1.28, .48], [-1.05, .76], [-.36, .88], [.36, .88], [1.05, .76], [1.28, .48]], .70, .10, .08, ENAMEL_LIGHT, 0);
  // Oversized sleepy eyes and an ink smile give the sign a living face. They
  // are all in the shell draw, with the highlights pulled forward over the
  // curved carapace rather than buried behind the post-box front.
  shell.tube([[-.42, .62, .70], [-.48, .91, .72], [-.50, 1.06, .74]], .058, BRASS, 5, .12);
  shell.tube([[.42, .62, .70], [.48, .91, .72], [.50, 1.06, .74]], .058, BRASS, 5, .12);
  shell.ball(-.50, 1.12, .76, .22, .22, .115, 0xffe5af, 9, 5, 0, .12);
  shell.ball(.50, 1.12, .76, .22, .22, .115, 0xffe5af, 9, 5, 0, .12);
  shell.ball(-.50, 1.12, .875, .095, .125, .038, INK, 8, 4, 0, 0);
  shell.ball(.50, 1.12, .875, .095, .125, .038, INK, 8, 4, 0, 0);
  shell.ball(-.53, 1.17, .912, .030, .040, .014, AMBER, 6, 3, 0, .8);
  shell.ball(.47, 1.17, .912, .030, .040, .014, AMBER, 6, 3, 0, .8);
  // Restored mail windows glow warm beneath the eyes after a successful hit.
  shell.ball(-.72, -.30, .70, .17, .14, .055, AMBER, 8, 4, 0, 1.15);
  shell.ball(.72, -.30, .70, .17, .14, .055, AMBER, 8, 4, 0, 1.15);
  shell.decal('halo', -.72, -.30, .76, .34, .27, 0, 1.25);
  shell.decal('halo', .72, -.30, .76, .34, .27, 0, 1.25);
  shell.tube([[-.24, .10, .73], [0, .035, .77], [.24, .10, .73]], .035, INK, 5, 0);
  shell.decal('stamp', -.82, .08, .735, .42, .32, -.08, 0);
  shell.decal('letter', .79, .08, .735, .48, .30, .07, 0);

  const legs = kit.part('crab-legs');
  // Six articulated legs fan out beyond the sign. Joint rings are in this
  // same mesh so the silhouette stays bold without spending draw calls.
  const legRows = [.36, 0, -.36];
  for (let sideIndex = 0; sideIndex < 2; sideIndex++) {
    const side = sideIndex ? 1 : -1;
    for (let row = 0; row < legRows.length; row++) {
      const y = legRows[row];
      const rootX = side * (1.02 + row * .08);
      const midX = side * (1.48 + row * .16);
      const tipX = side * (2.02 + row * .16);
      const z = -.10 + row * .14;
      legs.tube([[rootX, y - .22, z], [midX, y - .30, .02 + row * .06], [tipX, y - .52, .34 + row * .10]], .112, BRASS, 6, .14);
      legs.ball(midX, y - .30, .02 + row * .06, .145, .145, .145, BRASS_HIGHLIGHT, 7, 4, 0, .12);
      legs.ball(tipX, y - .52, .34 + row * .10, .125, .125, .125, BRASS, 7, 4, 0, .10);
      legs.ring(midX, y - .30, .02 + row * .06, .115, .038, BRASS_HIGHLIGHT, 8, 5, 0);
      legs.ring(tipX, y - .52, .34 + row * .10, .090, .030, BRASS, 8, 5, 0);
    }
  }

  // The two shutters are built around an inner hinge. Their meshes live in
  // pivot groups, which lets update() swing them away without rebuilding any
  // vertices or allocating a transform.
  const leftShutter = kit.part('crab-shutter-left');
  leftShutter.plate([[-1.47, -.72], [.06, -.67], [.04, .70], [-1.40, .77]], .76, .14, .10, CORAL, 0);
  leftShutter.tube([[-1.38, -.62, .86], [-.02, -.58, .86], [.00, .60, .86], [-1.31, .69, .86]], .047, BRASS_HIGHLIGHT, 5, .10);
  leftShutter.decal('stamp', -.76, .08, .85, .42, .30, -.10, 0);

  const rightShutter = kit.part('crab-shutter-right');
  rightShutter.plate([[-.06, -.67], [1.47, -.72], [1.40, .77], [-.04, .70]], .76, .14, .10, CORAL_LIGHT, 0);
  rightShutter.tube([[1.38, -.62, .86], [.02, -.58, .86], [.00, .60, .86], [1.31, .69, .86]], .047, BRASS_HIGHLIGHT, 5, .10);
  rightShutter.decal('letter', .76, .08, .85, .44, .29, .10, 0);

  const socket = kit.part('crab-socket');
  // The socket sits behind the shutter lips (the pilot faces +Z), so a
  // guarded crab genuinely hides its target until the panels swing aside.
  socket.ring(0, .01, .62, .43, .105, CYAN_DARK, 16, 5, .35);
  socket.ring(0, .01, .645, .34, .072, CYAN, 16, 5, 1.35);
  socket.ball(0, .01, .695, .245, .245, .082, CYAN_HOT, 10, 5, 0, 1.5);
  socket.decal('dial', 0, .01, .785, .32, .32, 0, 1.3);

  const claws = kit.part('crab-claws');
  // Broad coral pincers bracket the upper sign. Their plate silhouettes are
  // deliberately oversized so the character reads as a crab from 100 px,
  // while brass tubes and joint balls keep the construction legible.
  for (let sideIndex = 0; sideIndex < 2; sideIndex++) {
    const side = sideIndex ? 1 : -1;
    const pincer = side < 0
      ? [[-1.54, .56], [-1.86, 1.16], [-2.30, 1.30], [-2.54, 1.10], [-2.18, .86], [-2.53, .59], [-2.36, .43], [-1.90, .62]]
      : [[1.54, .56], [1.86, 1.16], [2.30, 1.30], [2.54, 1.10], [2.18, .86], [2.53, .59], [2.36, .43], [1.90, .62]];
    claws.plate(pincer, .86, .22, .08, side < 0 ? CORAL : CORAL_LIGHT, .08);
    claws.tube([[side * 1.04, .48, .10], [side * 1.43, .68, .30], [side * 1.76, .73, .64]], .15, BRASS, 6, .18);
    claws.ball(side * 1.43, .68, .30, .18, .18, .18, BRASS_HIGHLIGHT, 8, 5, 0, .15);
    claws.ball(side * 1.76, .73, .64, .20, .20, .18, BRASS, 8, 5, 0, .12);
    claws.tube([[side * 1.76, .73, .64], [side * 2.20, 1.03, .84]], .12, BRASS_HIGHLIGHT, 6, .22);
    claws.tube([[side * 1.76, .73, .64], [side * 2.19, .53, .84]], .12, BRASS, 6, .16);
  }

  return function createCrab() {
    const group = new THREE.Group();
    group.name = 'sign-crab';

    const bodyMesh = shell.mesh();
    const legsMesh = legs.mesh();
    const leftPivot = new THREE.Group();
    const rightPivot = new THREE.Group();
    leftPivot.name = 'left-shutter-hinge'; rightPivot.name = 'right-shutter-hinge';
    leftPivot.position.x = -.08; rightPivot.position.x = .08;
    const leftMesh = leftShutter.mesh();
    const rightMesh = rightShutter.mesh();
    const socketMesh = socket.mesh();
    const clawsMesh = claws.mesh();
    leftPivot.add(leftMesh); rightPivot.add(rightMesh);
    group.add(bodyMesh, legsMesh, leftPivot, rightPivot, socketMesh, clawsMesh);

    return {
      group,
      update(state) {
        const time = Number.isFinite(state?.time) ? state.time : 0;
        const index = Number.isFinite(state?.index) ? state.index : 0;
        const calm = state?.calm ? 1 : 0;
        const repairing = clamp01(state?.repairing);
        const done = clamp01(state?.done);
        // Delivery completion is authoritative: the lab and live delivery
        // state can leave `open` at zero while the crab is showing thanks.
        const opening = Math.max(smooth(state?.open), done > 0 ? 1 : 0);
        const ready = state?.ready ? 1 : 0;
        const idle = 1 - calm;
        const phase = index * .73;
        const bob = Math.sin(time * 2.15 + phase) * .026 * idle;
        const sway = Math.sin(time * 1.17 + phase) * .012 * idle;
        const pulse = (.5 + .5 * Math.sin(time * 7.4 + phase)) * idle;
        const celebrate = smooth(done);

        // Every transform is assigned from the current state. This is
        // important when a pooled crab changes from done back to guarded.
        bodyMesh.position.set(0, bob, 0);
        bodyMesh.rotation.set(0, 0, sway);
        legsMesh.position.set(0, bob * .45, 0);
        legsMesh.rotation.set(0, 0, sway * .7);

        const shutterAngle = opening * (1.08 + celebrate * .12);
        leftPivot.position.set(-.08 - opening * .025, bob * .65, 0);
        rightPivot.position.set(.08 + opening * .025, bob * .65, 0);
        leftPivot.rotation.set(0, -shutterAngle, sway * .35);
        rightPivot.rotation.set(0, shutterAngle, -sway * .35);
        leftMesh.rotation.set(0, 0, 0); rightMesh.rotation.set(0, 0, 0);

        const socketLight = ready
          ? .82 + .18 * pulse
          : repairing > 0
            ? .25 + repairing * (.58 + .17 * pulse)
            : .12 + opening * .18;
        socketMesh.position.set(0, bob * .6, 0);
        socketMesh.rotation.set(0, 0, 0);
        socketMesh.scale.setScalar(1 + (repairing * .035 + celebrate * .08 * (1 - calm)) * Math.sin(time * 5.2 + phase) * idle);
        socketMesh.visible = done < .98;
        socketMesh.userData.light = socketLight + celebrate * .12;

        // A single claw mesh still gets a legible happy pose: rise, spread,
        // and pulse the brass together so it reads at encounter distance.
        // Keep both red pincers in front of the sign at every stage; success
        // only gives them a slight celebratory lift instead of burying one in
        // the body during the folded pose.
        clawsMesh.position.set(0, bob * .35 + celebrate * (.16 + .035 * Math.sin(time * 5 + phase) * idle), .12);
        clawsMesh.rotation.set(celebrate * .045 * Math.sin(time * 3.4 + phase) * idle, 0, sway * .45);
        clawsMesh.scale.set(1 + celebrate * .035, 1 + celebrate * .12, 1);
        clawsMesh.userData.light = .18 + celebrate * .52;
        bodyMesh.userData.light = .08 + celebrate * 1.25;
        legsMesh.userData.light = .14 + celebrate * .22;
        leftMesh.userData.light = .06 + celebrate * .12;
        rightMesh.userData.light = .06 + celebrate * .12;
      }
    };
  };
}
