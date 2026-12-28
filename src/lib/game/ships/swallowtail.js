import { makeShip, disposeObject } from '../procedural.js';
// Placeholder until the authored hull lands. Contract: docs/world-contract.md
export function createSwallowtail({ color = 0x19cddd, owner = 0 } = {}) {
  const group = makeShip(owner, color);
  return { group, update() {}, dispose() { disposeObject(group); } };
}
