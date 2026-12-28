import * as THREE from 'three';
import { KitBuilder, createRibbon, paintedMaterial, DECK_Y } from './kit.js';
// Placeholder. Contract: docs/world-contract.md
export function createPostlands({ scene }) {
  const material = paintedMaterial();
  const deck = createRibbon(scene, material, { edges: [{ from: [-4.6, DECK_Y], to: [4.6, DECK_Y], color: 0xf3e3cc }] });
  return {
    sky: {},
    ready: Promise.resolve(),
    obstacle(b) {
      const g = new THREE.Group(), kit = new KitBuilder();
      kit.box(0, b.kind === 'gate' ? 0 : b.height / 2 + DECK_Y, 0, b.width, b.height, b.depth, [0, 0], [.9, .5, .4]);
      g.add(kit.mesh(material)); return g;
    },
    update({ distance }) { deck.update(distance); },
    dispose() { deck.dispose(); material.dispose(); }
  };
}
