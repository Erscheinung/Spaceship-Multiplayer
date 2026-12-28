import { SHIPS } from './ships.js';
export const SHIP_COLORS = { cyan: '#19cddd', coral: '#ef657b', gold: '#efb941', violet: '#9d83e5', mint: '#62c695' };
export const WORLDS = Object.freeze({
  postlands: Object.freeze({ name: 'Hanging Postlands', short: 'Postlands', tagline: 'Neighbourhoods on stone piers above the clouds', districts: ['BLOSSOM TERRACE', 'BELL ISLES', 'CLOUD GARDENS'] }),
  lantern: Object.freeze({ name: 'Lantern Circuit', short: 'Lantern', tagline: 'Arches, markets and trams under paper lanterns', districts: ['TRAMLINE ARCADE', 'PAPER MARKET', 'CLOCK QUARTER'] })
});
export const DIFFICULTIES = {
  easy: { label: 'Scenic', spawn: 1.3, speed: .8, damage: 1, aim: true, repairSeconds: 14 },
  normal: { label: 'Survival', spawn: .72, speed: 1.2, damage: 1, aim: true, repairSeconds: 24 },
  brutal: { label: 'Brutal', spawn: .38, speed: 1.7, damage: 2, aim: false, repairSeconds: 0 }
};
export function flightSettings(value = {}) {
  return { mode: value.mode === 'delivery' ? 'delivery' : 'survival',
    difficulty: Object.hasOwn(DIFFICULTIES, value.difficulty) ? value.difficulty : 'normal',
    world: Object.hasOwn(WORLDS, value.world) ? value.world : 'postlands',
    ships: [0, 1].map(i => Object.hasOwn(SHIPS, value.ships?.[i]) ? value.ships[i] : i ? 'kestrel' : 'swallowtail'),
    colors: [0, 1].map(i => Object.hasOwn(SHIP_COLORS, value.colors?.[i]) ? value.colors[i] : i ? 'coral' : 'cyan') };
}
