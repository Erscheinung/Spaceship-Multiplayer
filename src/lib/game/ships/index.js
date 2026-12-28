import { createSwallowtail } from './swallowtail.js';
import { createKestrel } from './kestrel.js';
import { createManta } from './manta.js';
const BUILDERS = { swallowtail: createSwallowtail, kestrel: createKestrel, manta: createManta };
export function createShip(type, options) { return (BUILDERS[type] ?? createSwallowtail)(options); }
