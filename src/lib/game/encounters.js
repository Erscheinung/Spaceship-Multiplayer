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
  // The key light grazes the camera-facing side. Lift the painted midtones
  // once per shared mesh so paper and enamel stay legible in that shadow.
  const painted = new WeakSet();
  function lift(geometry, gain) {
    if (painted.has(geometry)) return;
    painted.add(geometry);
    const { color: colors, normal } = geometry.attributes;
    for (let i = 0; i < colors.count; i++) {
      const r = colors.getX(i), g = colors.getY(i), b = colors.getZ(i);
      const lit = Math.max(0, normal.getY(i));
      const pigment = Math.min(1, Math.max(0, (Math.max(r, g, b) - .05) * 10));
      const amount = 1 + (gain - 1) * pigment * (1 - .8 * lit);
      colors.setXYZ(i, r * amount, g * amount, b * amount);
    }
  }
  function pool(build, gain = 1) {
    const make = build(kit, halos);
    return () => {
      const item = make(), meshes = [];
      item.group.traverse(child => {
        if (!child.isMesh) return;
        if (gain > 1) lift(child.geometry, gain);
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
    moth: pool(buildMoth), parcel: pool(buildParcel, 3.55), crab: pool(buildCrab, 2.1),
    sorter: pool(buildSorter, 2.4), letter: pool(buildLetter), bulb: pool(buildBulb),
    dispose() { kit.dispose(); halos.dispose(); }
  };
}
