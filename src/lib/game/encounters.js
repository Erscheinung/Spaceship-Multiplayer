import { createKit } from './encounters/kit.js';
import { buildMoth } from './encounters/moth.js';
import { buildParcel } from './encounters/parcel.js';
import { buildCrab } from './encounters/crab.js';
import { buildSorter } from './encounters/sorter.js';
import { buildLetter, buildBulb, createHalos } from './encounters/pickups.js';

// Each pattern is cut once. Only transforms and lamp intensities belong to
// individual characters, so a row of moths can signal at different times.
export function createEncounters() {
  const kit = createKit(), halos = createHalos();
  // A completion snapshot may still carry the guarded pose. Play the
  // farewell from the released pose without mutating the engine's state.
  const released = {};
  function pool(build) {
    const make = build(kit, halos);
    return () => {
      const item = make(), meshes = [];
      item.group.traverse(child => {
        if (!child.isMesh) return;
        child.userData.night = 0;
        meshes.push(child);
      });
      const animate = item.update;
      item.update = state => {
        for (let i = 0; i < meshes.length; i++) meshes[i].userData.night = state.night;
        if (state.done > 0 && state.open < 1) {
          Object.assign(released, state);
          released.open = 1;
          animate(released);
        } else animate(state);
      };
      return item;
    };
  }
  return {
    moth: pool(buildMoth), parcel: pool(buildParcel), crab: pool(buildCrab),
    sorter: pool(buildSorter), letter: pool(buildLetter), bulb: pool(buildBulb),
    dispose() { kit.dispose(); halos.dispose(); }
  };
}
