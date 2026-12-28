import * as THREE from 'three';

// Every shot in flight is one instanced draw. Bolts and Manta crests use two
// small geometries, so firing never allocates, compiles or uploads a mesh.
const CAPACITY = 220;
export function createProjectiles(scene) {
  const make = geometry => {
    const mesh = new THREE.InstancedMesh(geometry, new THREE.MeshBasicMaterial({ toneMapped: false, side: THREE.DoubleSide }), CAPACITY);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.setColorAt(0, new THREE.Color()); mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);
    mesh.count = 0; mesh.frustumCulled = false; scene.add(mesh); return mesh;
  };
  const boltShape = new THREE.OctahedronGeometry(.16, 1); boltShape.scale(.85, .85, 8);
  // A swept crescent, tips trailing: wide exactly as far as it can hit.
  const crest = new THREE.Shape(); crest.moveTo(-2.1, .95); crest.quadraticCurveTo(0, -1.15, 2.1, .95); crest.quadraticCurveTo(0, -.35, -2.1, .95);
  const waveShape = new THREE.ExtrudeGeometry(crest, { depth: .1, bevelEnabled: false, curveSegments: 10 }); waveShape.rotateX(Math.PI / 2); waveShape.translate(0, .05, 0);
  const bolts = make(boltShape), waves = make(waveShape);
  const dummy = new THREE.Object3D(), color = new THREE.Color();
  return {
    meshes: [bolts, waves],
    begin() { bolts.count = waves.count = 0; },
    put(position, quaternion, hex, wave) {
      const mesh = wave ? waves : bolts; if (mesh.count >= CAPACITY) return;
      dummy.position.copy(position); dummy.quaternion.copy(quaternion); dummy.updateMatrix();
      mesh.setMatrixAt(mesh.count, dummy.matrix); mesh.setColorAt(mesh.count, color.set(hex).multiplyScalar(wave ? 1.7 : 2.6)); mesh.count++;
    },
    end() { for (const m of [bolts, waves]) if (m.count) { for (const [a, n] of [[m.instanceMatrix, 16], [m.instanceColor, 3]]) { a.clearUpdateRanges(); a.addUpdateRange(0, m.count * n); a.needsUpdate = true; } } },
    dispose() { for (const m of [bolts, waves]) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); m.dispose(); } }
  };
}
