import * as THREE from 'three';

const clamp01 = value => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const smooth = value => { const t = clamp01(value); return t * t * (3 - 2 * t); };

const CORAL = 0xe65361;
const CORAL_LIGHT = 0xff9278;
const CORAL_DARK = 0xb43e58;
const TEAL = 0x176773;
const TEAL_DARK = 0x104754;
const CREAM = 0xffe0b0;
const BRASS = 0xe3a24f;
const BRASS_HOT = 0xffd77c;
const INK = 0x28233d;
const AMBER = 0xffc563;
const CYAN_DARK = 0x08758d;
const CYAN = 0x27eaf6;
const CYAN_HOT = 0xc9ffff;

/**
 * Build the shared Sign Crab geometry and return its pooled factory.
 *
 * The character is intentionally built from rounded ellipsoids, tubes and
 * rings.  There are no box primitives: the wide coral dome, split pincers,
 * stalk eyes and splayed brass limbs must read as a creature in silhouette.
 */
export function buildCrab(kit) {
  const shell = kit.part('sign crab domed shell');
  shell.ball(0, .02, -.08, 2.28, 1.06, .68, CORAL, 16, 8, 0, .04);
  shell.ball(0, .18, .34, 2.06, .78, .40, CORAL_LIGHT, 14, 7, 0, .08);
  shell.ball(0, -.42, .28, 1.84, .46, .42, TEAL_DARK, 12, 5, 0, .03);
  // Brass eye stalks stand above the shell and remain visible when the claws
  // close over the belly door.
  shell.tube([[-.42, .61, .68], [-.48, .91, .72], [-.50, 1.06, .74]], .058, BRASS, 5, .12);
  shell.tube([[.42, .61, .68], [.48, .91, .72], [.50, 1.06, .74]], .058, BRASS, 5, .12);
  shell.ball(-.50, 1.12, .76, .22, .22, .115, CREAM, 9, 5, 0, .12);
  shell.ball(.50, 1.12, .76, .22, .22, .115, CREAM, 9, 5, 0, .12);
  shell.ball(-.50, 1.12, .875, .095, .125, .038, INK, 8, 4, 0, 0);
  shell.ball(.50, 1.12, .875, .095, .125, .038, INK, 8, 4, 0, 0);
  shell.ball(-.53, 1.17, .912, .030, .040, .014, AMBER, 6, 3, 0, .8);
  shell.ball(.47, 1.17, .912, .030, .040, .014, AMBER, 6, 3, 0, .8);
  // A small smile and brow ridges make the crab friendly rather than a prop.
  shell.tube([[-.24, .10, .73], [0, .035, .77], [.24, .10, .73]], .035, INK, 5, 0);
  shell.tube([[-.72, 1.32, .72], [-.50, 1.37, .78], [-.28, 1.32, .74]], .045, CORAL_DARK, 5, 0);
  shell.tube([[.28, 1.32, .74], [.50, 1.37, .78], [.72, 1.32, .72]], .045, CORAL_DARK, 5, 0);
  // This warm core sits behind the cyan service socket and is exposed when
  // completion pulls the socket assembly back.
  shell.ring(0, -.30, .78, .46, .05, AMBER, 16, 5, 1.0);
  shell.ball(0, -.30, .80, .30, .30, .04, AMBER, 12, 6, 0, 1.35);

  const legs = kit.part('sign crab splayed legs');
  const rows = [.28, -.10, -.43];
  for (let sideIndex = 0; sideIndex < 2; sideIndex++) {
    const side = sideIndex ? 1 : -1;
    for (let row = 0; row < rows.length; row++) {
      const y = rows[row];
      const rootX = side * (1.48 + row * .08);
      const kneeX = side * (1.88 + row * .15);
      const ankleX = side * (2.25 + row * .17);
      const tipX = side * (2.60 + row * .14);
      const rootZ = -.20 + row * .18;
      const kneeZ = .06 + row * .08;
      const ankleZ = .13 + row * .07;
      const tipZ = .30 + row * .07;
      const kneeY = y - .16;
      const ankleY = y - .08;
      const tipY = y - .70;
      legs.tube([[rootX, y, rootZ], [kneeX, kneeY, kneeZ], [ankleX, ankleY, ankleZ], [tipX, tipY, tipZ]], .112, BRASS, 6, .18);
      legs.ball(kneeX, kneeY, kneeZ, .18, .18, .18, BRASS_HOT, 8, 5, 0, .18);
      legs.ball(ankleX, ankleY, ankleZ, .155, .155, .155, BRASS_HOT, 8, 5, 0, .16);
      legs.ball(tipX, tipY, tipZ, .135, .135, .135, BRASS, 7, 4, 0, .10);
      legs.tube([[tipX, tipY, tipZ], [tipX + side * .24, tipY - .08, tipZ + .05]], .078, BRASS_HOT, 5, .12);
    }
  }

  // Each pincer is a separate pooled mesh so it can swing and rise without
  // allocating a pivot.  Local coordinates are centered on the palm, with
  // the two coral lobes opening toward the cream belly door.
  const makeClaw = (side, name) => {
    const b = kit.part(name);
    b.tube([[-side * .68, -.02, -.02], [-side * .38, .25, .26], [0, .50, .52]], .145, BRASS, 6, .14);
    b.ball(-side * .39, .25, .26, .19, .19, .19, BRASS_HOT, 8, 5, 0, .15);
    b.ball(0, .52, .62, .62, .58, .40, CORAL, 12, 7, 0, .06);
    b.ring(0, .52, 1.00, .38, .055, BRASS_HOT, 12, 5, .16);
    b.ball(-side * .44, .91, .78, .43, .22, .29, CORAL_LIGHT, 10, 6, side * .28, .08);
    b.ball(-side * .44, .16, .78, .43, .22, .29, CORAL_DARK, 10, 6, -side * .28, .05);
    b.ball(-side * .73, .96, .82, .22, .17, .24, CORAL_LIGHT, 8, 5, side * .30, .08);
    b.ball(-side * .73, .11, .82, .22, .17, .24, CORAL, 8, 5, -side * .30, .06);
    return b;
  };
  const leftClaw = makeClaw(-1, 'sign crab left round claw');
  const rightClaw = makeClaw(1, 'sign crab right round claw');

  const door = kit.part('sign crab cream belly door');
  door.ball(0, -.30, .76, .72, .52, .13, CREAM, 14, 7, 0, 0);
  door.ring(0, -.30, .87, .60, .055, BRASS, 16, 5, .12);
  door.decal('letter', 0, -.30, .91, .55, .40, 0, 0);

  const socket = kit.part('sign crab cyan socket');
  socket.ring(0, -.30, .68, .53, .09, CYAN_DARK, 16, 6, .35);
  socket.ring(0, -.30, .70, .43, .06, CYAN, 16, 6, 1.35);
  socket.ball(0, -.30, .77, .34, .34, .11, CYAN_HOT, 14, 7, 0, 1.5);
  socket.decal('dial', 0, -.30, .84, .50, .50, 0, 1.3);

  return function createCrab() {
    const group = new THREE.Group();
    group.name = 'sign-crab';

    const shellMesh = shell.mesh();
    const legsMesh = legs.mesh();
    const leftMesh = leftClaw.mesh();
    const rightMesh = rightClaw.mesh();
    const doorMesh = door.mesh();
    const socketMesh = socket.mesh();
    group.add(shellMesh, legsMesh, leftMesh, rightMesh, doorMesh, socketMesh);

    return {
      group,
      update(state) {
        const time = Number.isFinite(state?.time) ? state.time : 0;
        const index = Number.isFinite(state?.index) ? state.index : 0;
        const calm = state?.calm ? 1 : 0;
        const repairing = clamp01(state?.repairing);
        const done = clamp01(state?.done);
        const ready = state?.ready ? 1 : 0;
        const idle = 1 - calm;
        const phase = index * .73;
        const bob = Math.sin(time * 2.1 + phase) * .024 * idle;
        const sway = Math.sin(time * 1.15 + phase) * .014 * idle;
        const celebrate = smooth(done);
        // Completion is authoritative even when the delivery target reports
        // open=0; a restored crab must open and show its warm core.
        const opening = Math.max(smooth(state?.open), done > 0 ? 1 : 0);
        const gap = opening + celebrate * .08;
        const pulse = (.5 + .5 * Math.sin(time * 7.2 + phase)) * idle;

        shellMesh.position.set(0, bob + celebrate * .08, 0);
        shellMesh.rotation.set(0, 0, sway + celebrate * .028 * Math.sin(time * 3.2 + phase) * idle);
        shellMesh.scale.set(1, 1 + celebrate * .10, 1);
        shellMesh.userData.light = .24 + celebrate * 1.16;

        legsMesh.position.set(0, bob * .35, 0);
        legsMesh.rotation.set(0, 0, sway * .55);
        legsMesh.userData.light = .28 + celebrate * .24;

        // Guarded pincers close over the door.  Vulnerable pincers swing
        // clearly outward and upward; completion lifts them higher still.
        const clawX = .95 + opening * .63 + celebrate * .12;
        const clawY = bob * .24 + opening * .12 + celebrate * .12 - (1 - opening) * .62;
        leftMesh.position.set(-clawX, clawY, .16);
        rightMesh.position.set(clawX, clawY, .16);
        leftMesh.rotation.set(0, 0, -gap * .38 - celebrate * .12);
        rightMesh.rotation.set(0, 0, gap * .38 + celebrate * .12);
        leftMesh.scale.set(1 + celebrate * .05, 1 + celebrate * .08, 1);
        rightMesh.scale.set(1 + celebrate * .05, 1 + celebrate * .08, 1);
        leftMesh.userData.light = .32 + celebrate * .58;
        rightMesh.userData.light = .32 + celebrate * .58;

        // The cream mail door covers the socket while guarded.  Once opening
        // starts it leaves the large cyan target unobstructed.
        doorMesh.position.set(0, bob * .45, 0);
        doorMesh.rotation.set(0, 0, sway * .25);
        doorMesh.visible = opening < .98;
        doorMesh.userData.light = .18 + celebrate * .24;

        socketMesh.position.set(0, bob * .45, done > 0 ? -.18 : 0);
        socketMesh.rotation.set(0, 0, 0);
        socketMesh.scale.setScalar(1 + repairing * .035 * Math.sin(time * 5.3 + phase) * idle);
        socketMesh.visible = true;
        socketMesh.userData.light = done > 0
          ? .16 + celebrate * .08
          : ready
            ? .82 + .18 * pulse
            : repairing > 0
              ? .28 + repairing * (.58 + .14 * pulse)
              : .14 + opening * .20;
      }
    };
  };
}
