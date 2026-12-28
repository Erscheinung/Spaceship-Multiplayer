// Ship identities are plain data: the host simulation, guest prediction, the
// hangar UI and the renderer all read this one table.
export const SHIPS = Object.freeze({
  swallowtail: Object.freeze({
    name: 'Swallowtail', role: 'Agile courier', ability: 'Swallow Dash', accent: 'cyan',
    hint: 'Barrel-roll the way you steer. Nothing can touch you mid-roll.',
    steer: 15, response: 12, climb: 11, sink: 6, boost: 58, magnet: 5, recharge: 6, duration: .5,
    traits: { Agility: 5, Speed: 4, Reach: 2 }
  }),
  kestrel: Object.freeze({
    name: 'Kestrel Express', role: 'Mail hauler', ability: 'Mail Call', accent: 'coral',
    hint: 'Fan the tail feathers. Every letter and upgrade nearby flies to you.',
    steer: 13.5, response: 10, climb: 10, sink: 6, boost: 54, magnet: 9, recharge: 11, duration: 4,
    traits: { Agility: 3, Speed: 3, Reach: 5 }
  }),
  manta: Object.freeze({
    name: 'Manta', role: 'Long glider', ability: 'Tidal Wave', accent: 'violet',
    hint: 'Your shots become wide waves that sweep through whole groups.',
    steer: 14, response: 7.5, climb: 9, sink: 2.6, boost: 62, magnet: 5, recharge: 10, duration: 3.5,
    traits: { Agility: 2, Speed: 5, Reach: 3 }
  })
});
export const SHIP_IDS = Object.freeze(Object.keys(SHIPS));
export const shipSpec = pilot => SHIPS[pilot?.ship] ?? SHIPS.swallowtail;
export const abilityActive = (pilot, ship) => pilot.ability > 0 && (pilot.ship ?? 'swallowtail') === ship;
export const MAIL_CALL_REACH = 30;
export const magnetReach = pilot => abilityActive(pilot, 'kestrel') ? MAIL_CALL_REACH : shipSpec(pilot).magnet;
export const WAVE_RADIUS = 2.1;

// Runs inside shared movement so a guest predicts its own roll immediately.
export function advanceAbility(p, input, dt) {
  const spec = shipSpec(p);
  if (p.ability > 0) { p.ability = Math.max(0, p.ability - dt); return; }
  p.charge = Math.min(1, (p.charge ?? 1) + dt / spec.recharge);
  if (input.ability && p.charge >= 1) {
    p.charge = 0; p.ability = spec.duration;
    p.abilityDir = Math.abs(input.x) > .2 ? Math.sign(input.x) : 0;
  }
}
