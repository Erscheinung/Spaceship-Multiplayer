import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Small gameplay props that belong to no world. Each is at most two draws and
// is pooled by the Engine, so nothing here is built during a flight.
export const COLORS = { cyan: 0x19cddd, magenta: 0xef657b, orange: 0xffa342 };

const ring = (radius, tube, x, y, z = 0) => new THREE.TorusGeometry(radius, tube, 5, 28).applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(x, y, z)));
function merged(parts, material) {
  const mesh = new THREE.Mesh(mergeGeometries(parts), material);
  parts.forEach(part => part.dispose()); return mesh;
}

// Disconnected rays communicate an instantaneous burst, never a solid orb.
export function makeImpactBurst(color) {
  const points = [];
  for (let i = 0; i < 14; i++) {
    const y = 1 - 2 * (i + .5) / 14, angle = i * 2.399963;
    const radius = Math.sqrt(1 - y * y);
    const x = Math.cos(angle) * radius, z = Math.sin(angle) * radius;
    points.push(x * .52, y * .52, z * .52, x, y, z);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  return new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ color: new THREE.Color(color).multiplyScalar(3), transparent: true, depthWrite: false }));
}

// Runaway lamp: an amber glass flame caught inside a brass armillary. Its open
// rings keep it distinct from the solid cyan and coral gems you want to catch.
export function makeRock(seed) {
  const group = new THREE.Group(), turn = (seed % 7) * .4;
  const flame = new THREE.Mesh(new THREE.IcosahedronGeometry(.6, 2), new THREE.ShaderMaterial({ uniforms: { hot: { value: 0 } },
    vertexShader: 'varying float rim;varying float high;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);rim=1.-abs(dot(n,normalize(p.xyz)));high=n.y;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform float hot;varying float rim;varying float high;void main(){vec3 c=mix(vec3(1.9,1.35,.55),vec3(1.25,.34,.06),smoothstep(.1,.8,rim));gl_FragColor=vec4(c*(.9+.16*high+hot*1.4),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
  }));
  const brass = merged([ring(.92, .06, Math.PI / 2, 0), ring(.92, .06, .5, turn), ring(.8, .035, 1.1, turn + 1.7), new THREE.OctahedronGeometry(.15).translate(0, .95, 0), new THREE.OctahedronGeometry(.15).translate(0, -.95, 0)].map(g => g.index ? g.toNonIndexed() : g),
    new THREE.MeshStandardMaterial({ color: 0xffd48a, emissive: 0x7a3a08, roughness: .35, metalness: .35 }));
  brass.castShadow = true; group.add(flame, brass);
  return group;
}

// A cut jewel: flat table, bright crown, long pavilion.
function jewel(sides, radius, height, x = 0, y = 0, lean = 0) {
  const crown = new THREE.CylinderGeometry(radius * .56, radius, height * .24, sides), point = new THREE.ConeGeometry(radius, height * .76, sides);
  crown.translate(0, height * .12, 0); point.rotateX(Math.PI).translate(0, -height * .38, 0);
  return [crown, point].map(g => { g.translate(0, height * .26, 0).rotateZ(lean).translate(x, y, 0); const flat = g.toNonIndexed(); g.dispose(); flat.computeVertexNormals(); return flat; });
}
// Three overlapping feathers, swept back like the courier's own wings.
function feathers(side) {
  return [[.98, .5, .3], [.84, .2, .26], [.62, -.06, .22]].map(([length, rise, width], i) => {
    const g = new THREE.SphereGeometry(1, 7, 5); g.scale(length / 2, width / 2, .06);
    g.translate(length / 2, 0, 0).rotateZ(rise).translate(.36, .16 - i * .13, -.06 * i);
    if (side < 0) g.rotateY(Math.PI);
    const flat = g.toNonIndexed(); g.dispose(); return flat;
  });
}
// Upgrades are winged jewels set in brass. One tall cyan stone fires faster;
// a fan of three coral stones fires wider.
export function makePickup(type) {
  const rapid = type === 'rate', group = new THREE.Group();
  const stones = rapid ? jewel(6, .5, 1.75) : [...jewel(6, .36, 1.35, 0, .08), ...jewel(6, .27, 1, -.5, -.02, .5), ...jewel(6, .27, 1, .5, -.02, -.5)];
  const gem = merged(stones, new THREE.ShaderMaterial({ uniforms: { tint: { value: new THREE.Color(rapid ? COLORS.cyan : COLORS.magenta) } },
    vertexShader: 'varying vec3 n;varying vec3 v;varying float h;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(p.xyz);h=position.y;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 tint;varying vec3 n;varying vec3 v;varying float h;void main(){vec3 m=normalize(n);float facet=.5+.5*dot(m,normalize(vec3(-.55,.7,.45)));vec3 c=mix(tint*.12,tint*1.3,pow(facet,1.7));c+=tint*.22*smoothstep(-.9,.1,h)*(1.-facet);c+=vec3(1.,.97,.9)*(.9*smoothstep(.86,.97,facet)+.35*pow(1.-abs(dot(m,v)),3.));gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'
  }));
  const paint = (g, hex) => { const c = new THREE.Color(hex), a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) c.toArray(a, i); return g.setAttribute('color', new THREE.BufferAttribute(a, 3)); };
  const flat = g => { const f = g.toNonIndexed(); g.dispose(); return f; };
  const setting = [paint(flat(ring(rapid ? .52 : .4, .07, Math.PI / 2, 0).translate(0, rapid ? .45 : .43, 0)), 0xffc766), ...[1, -1].flatMap(side => feathers(side).map((g, i) => paint(g, [0xfff4dc, 0xffe3b4, 0xffc766][i])))];
  const wings = merged(setting, new THREE.MeshStandardMaterial({ vertexColors: true, emissive: 0xa08468, roughness: .5, metalness: .1 }));
  gem.castShadow = wings.castShadow = true; group.add(gem, wings);
  return group;
}

export function disposeObject(object) {
  object.traverse(child => {
    child.geometry?.dispose();
    if (child.material) for (const m of Array.isArray(child.material) ? child.material : [child.material]) { m.map?.dispose(); m.dispose(); }
  });
  object.removeFromParent();
}
