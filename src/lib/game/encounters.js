import * as THREE from 'three';
// Placeholder creatures. See docs/world-contract.md, "Encounters".
export function createEncounters() {
  const geometry = new THREE.BoxGeometry(2, 1.6, 1), material = new THREE.MeshToonMaterial({ color: 0xffcb74 });
  const make = () => { const group = new THREE.Group(); group.add(new THREE.Mesh(geometry, material)); return { group, update() {} }; };
  return { moth: make, parcel: make, crab: make, sorter: make, letter: make, bulb: make, dispose() { geometry.dispose(); material.dispose(); } };
}
