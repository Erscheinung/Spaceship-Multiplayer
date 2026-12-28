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

export function makePickup(type) {
  const color = type === 'rate' ? COLORS.cyan : COLORS.magenta, group = new THREE.Group();
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(.68), new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: .55, roughness: .22, metalness: .1, flatShading: true }));
  gem.castShadow = true;
  group.add(gem, new THREE.Mesh(new THREE.TorusGeometry(1, .045, 5, 28), new THREE.MeshBasicMaterial({ color: 0xfff2ba })));
  return group;
}

export function disposeObject(object) {
  object.traverse(child => {
    child.geometry?.dispose();
    if (child.material) for (const m of Array.isArray(child.material) ? child.material : [child.material]) { m.map?.dispose(); m.dispose(); }
  });
  object.removeFromParent();
}
