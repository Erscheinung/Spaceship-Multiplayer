import * as THREE from 'three';

const ink = 0x38263e, gold = 0xffb748, cream = 0xfff5ca;

// Draw this behind the enamel and paper, so the filament and wax stamp
// stay crisp on phone renderers that have no bloom pass.
export function createHalos() {
  const geometry = new THREE.PlaneGeometry();
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec2 v;
      void main() {
        v = 2.0 * uv - 1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec2 v;
      void main() {
        float radial = max(0., 1. - dot(v, v));
        gl_FragColor = vec4(1., .53, .12, .43 * radial * radial * radial);
        #include <colorspace_fragment>
      }`
  });
  return {
    make() { return new THREE.Mesh(geometry, material); },
    dispose() { geometry.dispose(); material.dispose(); }
  };
}

// A little roll keeps the face readable even as a release flies up to the
// cockpit. The engine already owns its trajectory and final shrink.
function release(pattern, halos, isLetter) {
  return () => {
    const group = new THREE.Group(), body = pattern.mesh(), glow = halos.make();
    glow.position.set(0, isLetter ? 0 : .14, -.18);
    glow.scale.set(isLetter ? 3.85 : 2.95, isLetter ? 2.95 : 3.05, 1);
    body.add(glow); group.add(body);
    return { group, update({ time, index, held, calm }) {
      const phase = time * 3.4 + 2.4 * index;
      const float = calm ? 0 : (1 - held) * Math.sin(phase);
      body.position.y = .095 * float;
      body.rotation.set(.08 * float, .22 * float, (isLetter ? .17 : .24) * ((index & 1) ? -1 : 1)
        + .13 * float + (calm ? 0 : .45 * held));
      body.userData.light = 1 + .1 * float + .7 * held;
    } };
  };
}

export function buildLetter(kit, halos) {
  const b = kit.part('Sunrise air mail');
  // Indigo piping, red and blue airmail edging and a thick folded flap. The
  // two high corners bend forward to catch the light on the edge of the sheet.
  b.box(0, 0, 0, 1.88, 1.22, .14, .057, ink);
  b.box(0, 0, .048, 1.795, 1.145, .104, .04, 0xffd488, 0, .20);
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * .211;
    b.plate([[x - .079,-.539],[x + .039,-.539],[x + .091,-.45],[x - .027,-.45]],
      .104, .009, 0, i & 1 ? 0xd74238 : 0x265c86);
  }
  b.plate([[-.87,-.447],[0,.23],[.87,-.447]], .112, .02, 0, 0xa86546);
  b.plate([[-.84,-.452],[0,.159],[.84,-.452]], .128, .014, 0, cream, .24);
  b.plate([[-.878,.523],[.878,.523],[.09,-.213],[-.09,-.213]], .145, .019, 0, 0x77454a);
  b.plate([[-.865,.548],[.865,.548],[.078,-.149],[-.078,-.149]], .169, .032, .012, cream, .26);
  // Two creases under the flap and a cancelled corner stamp.
  for (const side of [-1, 1]) {
    b.tube([[.86 * side,-.444,.158],[.175 * side,.047,.158]], .015, 0x814334, 4);
  }
  b.decal('stamp', .54, .347, .221, .278, .29, -.1);
  for (let i = 0; i < 3; i++) {
    const y = .285 + i * .047;
    b.tube([[.261,y,.243],[.381,y+.031,.243],[.512,y+.025,.243]], .009, 0x694943, 3);
  }
  b.ball(0, -.107, .196, .257, .237, .075, 0x851c36, 12, 5);
  b.ball(0, -.087, .234, .216, .2, .069, 0xe32632, 12, 5, 0, .12);
  b.decal('star', 0, -.085, .308, .278, .278, 0, .85);

  const make = release(b, halos, true);
  let bent = false;
  return () => {
    const item = make();
    if (!bent) {
      const { geometry } = item.group.children[0], p = geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i), y = p.getY(i);
        p.setZ(i, p.getZ(i) + .052 * x * y);
      }
      geometry.computeBoundingSphere();
      bent = true;
    }
    return item;
  };
}

export function buildBulb(kit, halos) {
  const b = kit.part('Nightjar lamp');
  // A single meridian echoes the larger armillary lamps. The porcelain
  // insulator and three screw threads keep this one readable as a bulb.
  b.ring(0, .137, 0, .682, .047, 0xb66c2d, 16, 4, .15);
  b.ball(0, .14, 0, .564, .584, .532, 0xff9415, 14, 6, 0, .46);
  b.ball(0, -.365, 0, .303, .243, .29, 0xf17a1b, 7, 3, 0, .33);
  b.ball(0, -.646, 0, .274, .307, .24, ink, 6, 3);
  for (let j = 0; j < 3; j++) {
    b.ball(0, -.468 - .123 * j, 0, .361 - j * .03, .077, .386 - j * .02,
      j === 0 ? gold : 0xde8f3c, 8, 3, .057, .16);
  }
  b.tube([[-.1,-.408,.32],[-.193,.186,.519],[-.093,.094,.552],[0,.232,.551],
    [.09,.097,.552],[.192,.186,.519],[.1,-.408,.32]], .038, 0xfff8b9, 4, 1.04);
  b.decal('star', -.318, .426, .45, .243, .31, -.35, 1.25);
  return release(b, halos, false);
}
