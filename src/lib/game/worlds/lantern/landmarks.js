import * as THREE from 'three';
import { KitBuilder, DECK_Y } from '../kit.js';

// The landmark sheet is deliberately kept in one material.  These helpers use
// small, authored silhouettes and the painted facade tiles for the ink detail.
const tile = id => [id % 6, Math.floor(id / 6)];
const clampDetail = detail => Math.max(.45, Math.min(1, detail ?? 1));
const tint = hex => {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
};
const DARK = tint(0x51413f), WARM = tint(0xf2d4b2), CREAM = tint(0xffe9c5);
const ROSE = tint(0xd77b78), TEAL = tint(0x5b9e98), SLATE = tint(0x72859e);
const WOOD = tint(0x8f5847), GOLD = tint(0xffcf76), NIGHT = tint(0xffbe67);
const MINT = tint(0xb7e0cf);
const DEEP_TEAL = tint(0x285d64);

const frontQuad = (k, w, y0, y1, z, t, color = [1, 1, 1], x = 0) =>
  k.quad([x - w / 2, y0, z + Math.sign(z || 1) * .045], [x + w / 2, y0, z + Math.sign(z || 1) * .045], [x + w / 2, y1, z + Math.sign(z || 1) * .045], [x - w / 2, y1, z + Math.sign(z || 1) * .045], tile(t), color);
const sideQuad = (k, depth, y0, y1, x, t, color = [1, 1, 1], z = 0) =>
  k.quad([x + Math.sign(x || 1) * .045, y0, z - depth / 2], [x + Math.sign(x || 1) * .045, y0, z + depth / 2], [x + Math.sign(x || 1) * .045, y1, z + depth / 2], [x + Math.sign(x || 1) * .045, y1, z - depth / 2], tile(t), color);
const roof = (k, w, d, y, t, color = CREAM) => {
  k.box(0, y, 0, w, .42, d, tile(t), color, { top: tile(t) });
  k.box(0, y + .24, 0, Math.max(1.2, w - .36), .12, Math.max(1.2, d - .36), tile(t), color);
};
const wall = (k, b, t, color = WARM) => k.box(0, DECK_Y + b.height / 2, 0, b.width, b.height, b.depth, tile(t), color);

function clocktower(k, b, detail) {
  const w = b.width, d = b.depth, top = DECK_Y + b.height;
  // Stop the dressed core at the roof spring line.  The remaining 1.9 m is a
  // visibly stepped copper crown rather than a flat wall carried to the top.
  const bodyTop = 8.1, bodyHeight = bodyTop - DECK_Y;
  k.box(0, DECK_Y + bodyHeight / 2, 0, w - .5, bodyHeight, d - .5, tile(10), WARM);
  for (const x of [-w / 2 + .38, w / 2 - .38]) for (const z of [-d / 2 + .38, d / 2 - .38])
    k.box(x, DECK_Y + bodyHeight / 2, z, .58, bodyHeight - .35, .64, tile(10), CREAM);
  // Gilt cornices stitch the carved stone levels together and break the tall
  // mass into a readable street clock tower.
  for (const y of [DECK_Y + 3.1, DECK_Y + 7.0, bodyTop - .28]) {
    k.box(0, y, 0, w - .12, .22, d - .12, tile(17), GOLD);
    k.box(0, y - .18, 0, w - .28, .12, d - .28, tile(11), CREAM);
  }
  // Dark teal, oversized clock roundels appear on all four elevations.
  const dialY0 = bodyTop - 4.55, dialY1 = bodyTop - .25;
  frontQuad(k, 4.3, dialY0, dialY1, -d / 2 - .08, 20, DEEP_TEAL);
  frontQuad(k, 4.3, dialY0, dialY1, d / 2 + .08, 20, DEEP_TEAL);
  sideQuad(k, 4.3, dialY0, dialY1, -w / 2 - .08, 20, DEEP_TEAL);
  sideQuad(k, 4.3, dialY0, dialY1, w / 2 + .08, 20, DEEP_TEAL);
  // Vertical framed windows and a luminous clock door sit between the dial
  // and the lower cornice on every side.
  for (const x of [-1.75, 1.75]) {
    frontQuad(k, .72, DECK_Y + 4.0, DECK_Y + 6.0, -d / 2 - .09, 0, SLATE, x);
    frontQuad(k, .72, DECK_Y + 4.0, DECK_Y + 6.0, d / 2 + .09, 0, SLATE, x);
  }
  sideQuad(k, .72, DECK_Y + 4.0, DECK_Y + 6.0, -w / 2 - .09, 0, SLATE, -1.75);
  sideQuad(k, .72, DECK_Y + 4.0, DECK_Y + 6.0, w / 2 + .09, 0, SLATE, 1.75);
  frontQuad(k, 2.25, DECK_Y + .45, DECK_Y + 2.75, -d / 2 - .1, 4, CREAM);
  frontQuad(k, 2.25, DECK_Y + .45, DECK_Y + 2.75, d / 2 + .1, 4, CREAM);
  sideQuad(k, 2.25, DECK_Y + .45, DECK_Y + 2.75, -w / 2 - .1, 4, CREAM);
  sideQuad(k, 2.25, DECK_Y + .45, DECK_Y + 2.75, w / 2 + .1, 4, CREAM);
  // Tapered hipped copper roof, from the spring line through a gold peak.
  k.box(0, 8.25, 0, w - .1, .3, d - .1, tile(17), TEAL);
  k.box(0, 8.55, 0, w - .7, .3, d - .7, tile(12), ROSE);
  k.box(0, 8.9, 0, w - 1.4, .4, d - 1.4, tile(12), ROSE);
  k.box(0, 9.3, 0, w - 2.2, .4, d - 2.2, tile(17), TEAL);
  k.box(0, 9.65, 0, w - 3.0, .3, d - 3.0, tile(17), GOLD);
  k.box(0, 9.9, 0, .46, .2, .46, tile(17), GOLD);
  if (detail > .55) {
    frontQuad(k, .72, DECK_Y + 6.4, DECK_Y + 8.2, -d / 2 - .03, 18, NIGHT, -1.7);
    frontQuad(k, .72, DECK_Y + 6.4, DECK_Y + 8.2, -d / 2 - .03, 18, NIGHT, 1.7);
    frontQuad(k, .72, DECK_Y + 6.4, DECK_Y + 8.2, d / 2 + .03, 18, NIGHT, -1.7);
    frontQuad(k, .72, DECK_Y + 6.4, DECK_Y + 8.2, d / 2 + .03, 18, NIGHT, 1.7);
  }
}

function teahouse(k, b, detail) {
  k.box(0, DECK_Y + b.height / 2, 0, b.width - .5, b.height, b.depth - .5, tile(1), WOOD);
  const d = b.depth, top = DECK_Y + b.height;
  const levels = [
    { y: DECK_Y + 3.6, w: 6.65, h: 3.2, roof: 12 },
    { y: DECK_Y + 7.05, w: 6.0, h: 3.1, roof: 13 },
    { y: DECK_Y + 10.5, w: 4.75, h: 2.8, roof: 12 }
  ];
  levels.forEach((l, i) => {
    k.box(0, l.y, 0, l.w, l.h, d - .5, tile(i === 1 ? 1 : 11), i === 1 ? CREAM : WARM);
    roof(k, l.w + .28, d, l.y + l.h / 2 + .22, l.roof, i === 1 ? SLATE : ROSE);
    // Strong vermilion pagoda eaves project on every level and remain inside
    // the landmark's collision envelope by a comfortable margin.
    k.box(0, l.y + l.h / 2 + .02, 0, l.w + .5, .34, d + .2, tile(12), ROSE);
    k.box(0, l.y + l.h / 2 - .22, 0, l.w + .34, .12, d + .12, tile(17), GOLD);
    frontQuad(k, l.w - .7, l.y - l.h / 2 + .52, l.y + l.h / 2 - .38, -d / 2 - .04, i === 1 ? 1 : 0, i === 1 ? WOOD : SLATE);
    frontQuad(k, l.w - .7, l.y - l.h / 2 + .52, l.y + l.h / 2 - .38, d / 2 + .08, i === 1 ? 1 : 0, i === 1 ? WOOD : SLATE);
    sideQuad(k, d - .75, l.y - l.h / 2 + .52, l.y + l.h / 2 - .38, -l.w / 2 - .04, i === 1 ? 1 : 0, i === 1 ? WOOD : SLATE);
    sideQuad(k, d - .75, l.y - l.h / 2 + .52, l.y + l.h / 2 - .38, l.w / 2 + .04, i === 1 ? 1 : 0, i === 1 ? WOOD : SLATE);
    if (i < 2) frontQuad(k, l.w - .45, l.y - l.h / 2 + .08, l.y - l.h / 2 + .34, -d / 2 - .055, 6, WOOD);
    if (i < 2) frontQuad(k, l.w - .45, l.y - l.h / 2 + .08, l.y - l.h / 2 + .34, d / 2 + .1, 6, WOOD);
    if (i < 2) {
      sideQuad(k, d - .24, l.y - l.h / 2 + .08, l.y - l.h / 2 + .34, -l.w / 2 - .055, 6, WOOD);
      sideQuad(k, d - .24, l.y - l.h / 2 + .08, l.y - l.h / 2 + .34, l.w / 2 + .055, 6, WOOD);
    }
  });
  k.box(0, DECK_Y + 1.2, -d / 2 - .07, 5.8, .12, .13, tile(14), DARK);
  if (detail > .58) {
    frontQuad(k, .74, DECK_Y + 4.7, DECK_Y + 6.0, -d / 2 - .055, 25, GOLD, -2.15);
    frontQuad(k, .74, DECK_Y + 4.7, DECK_Y + 6.0, -d / 2 - .055, 25, GOLD, 2.15);
    frontQuad(k, .82, DECK_Y + 7.9, DECK_Y + 9.4, -d / 2 - .055, 18, NIGHT, -2.1);
    frontQuad(k, .82, DECK_Y + 7.9, DECK_Y + 9.4, -d / 2 - .055, 18, NIGHT, 2.1);
  }
  frontQuad(k, 4.9, DECK_Y + .7, DECK_Y + 2.8, d / 2 + .1, 4, CREAM);
  frontQuad(k, 1.0, DECK_Y + 4.8, DECK_Y + 6.2, d / 2 + .1, 18, NIGHT, -2.1);
  frontQuad(k, 1.0, DECK_Y + 4.8, DECK_Y + 6.2, d / 2 + .1, 18, NIGHT, 2.1);
  // Keep the silhouette inside the collision box while giving it a little
  // stepped roofline visible over the market street.
  k.box(0, top - .24, 0, 2.8, .22, 2.8, tile(12), ROSE);
}

function marketstack(k, b, detail) {
  // Leave a quarter metre reveal around the dressed frontage.  This gives the
  // canopies and painted panels a real lip instead of letting them disappear
  // into an opaque collision-sized cube.
  k.box(0, DECK_Y + b.height / 2, 0, b.width - .5, b.height, b.depth - .5, tile(3), WARM);
  const d = b.depth, top = DECK_Y + b.height;
  const tiers = [
    [DECK_Y + 2.15, 6.8, 4.0, 15, ROSE],
    [DECK_Y + 6.0, 6.4, 3.2, 16, CREAM],
    [DECK_Y + 9.1, 5.55, 2.6, 15, ROSE],
    [DECK_Y + 12.0, 4.35, 2.1, 11, WARM]
  ];
  tiers.forEach(([y, w, h, awning, col], i) => {
    k.box(0, y, 0, w, h, d - .5, tile(i === 3 ? 0 : 3), i === 1 ? CREAM : WARM);
    roof(k, w + .35, d, y + h / 2 + .22, i === 3 ? 12 : 13, i === 1 ? SLATE : ROSE);
    frontQuad(k, w - .45, y - h / 2 + .44, y + h / 2 - .32, -d / 2 - .045, i % 2 ? 2 : 3, col);
    frontQuad(k, w - .45, y - h / 2 + .44, y + h / 2 - .32, d / 2 + .045, i % 2 ? 2 : 3, col);
    sideQuad(k, d - .72, y - h / 2 + .44, y + h / 2 - .32, -w / 2 - .045, i % 2 ? 2 : 3, col);
    sideQuad(k, d - .72, y - h / 2 + .44, y + h / 2 - .32, w / 2 + .045, i % 2 ? 2 : 3, col);
    frontQuad(k, w - .16, y - h / 2 + .04, y - h / 2 + .3, -d / 2 - .065, awning, col);
    frontQuad(k, w - .16, y - h / 2 + .04, y - h / 2 + .3, d / 2 + .065, awning, col);
    sideQuad(k, d - .18, y - h / 2 + .04, y - h / 2 + .3, -w / 2 - .065, awning, col);
    sideQuad(k, d - .18, y - h / 2 + .04, y - h / 2 + .3, w / 2 + .065, awning, col);
    // A large striped canopy on each face makes the market stack readable at
    // a distance and projects no more than 0.25 m beyond its collision box.
    k.box(0, y - h / 2 + .2, -d / 2, w + .5, .7, .5, tile(15), col);
    k.box(0, y - h / 2 + .2, d / 2, w + .5, .7, .5, tile(15), col);
    k.box(-w / 2, y - h / 2 + .2, 0, .5, .7, w + .5, tile(15), col);
    k.box(w / 2, y - h / 2 + .2, 0, .5, .7, w + .5, tile(15), col);
    // Teal fascia bands separate the stacked businesses in silhouette.
    k.box(0, y + h / 2 - .35, 0, w + .16, .7, d - .18, tile(17), MINT);
  });
  if (detail > .55) {
    frontQuad(k, 1.55, DECK_Y + 1.28, DECK_Y + 2.38, -d / 2 - .08, 24, CREAM, -2.18);
    frontQuad(k, 1.55, DECK_Y + 1.28, DECK_Y + 2.38, d / 2 + .08, 24, CREAM, -2.18);
    frontQuad(k, 1.55, DECK_Y + 1.28, DECK_Y + 2.38, -d / 2 - .08, 24, CREAM, 2.18);
    frontQuad(k, 1.55, DECK_Y + 1.28, DECK_Y + 2.38, d / 2 + .08, 24, CREAM, 2.18);
    frontQuad(k, .74, top - 3.0, top - 1.65, -d / 2 - .075, 18, NIGHT, -1.5);
    frontQuad(k, .74, top - 3.0, top - 1.65, d / 2 + .075, 18, NIGHT, -1.5);
    frontQuad(k, .74, top - 3.0, top - 1.65, -d / 2 - .075, 18, NIGHT, 1.5);
    frontQuad(k, .74, top - 3.0, top - 1.65, d / 2 + .075, 18, NIGHT, 1.5);
  }
}

function kiosk(k, b, detail) {
  const d = b.depth, top = DECK_Y + b.height;
  // A solid flower kiosk with a recessed dressed core and a clearly pointed
  // copper crown.  The stepped roof remains inside the 5 x 6 m box.
  k.box(0, -.48, 0, b.width - .5, 7.05, d - .5, tile(11), CREAM);
  k.box(0, DECK_Y + 1.0, 0, b.width - .22, .28, d - .22, tile(17), TEAL);
  frontQuad(k, 3.7, DECK_Y + .55, DECK_Y + 3.05, d / 2 + .1, 4, WARM);
  frontQuad(k, 3.7, DECK_Y + .55, DECK_Y + 3.05, -d / 2 - .1, 4, WARM);
  sideQuad(k, 3.7, DECK_Y + .55, DECK_Y + 3.05, -b.width / 2 - .1, 5, SLATE);
  sideQuad(k, 3.7, DECK_Y + .55, DECK_Y + 3.05, b.width / 2 + .1, 5, SLATE);
  // Copper roof courses taper to a visible gold finial.
  k.box(0, 3.12, 0, 4.7, .34, 5.7, tile(17), TEAL);
  k.box(0, 3.52, 0, 4.0, .42, 5.0, tile(12), ROSE);
  k.box(0, 4.03, 0, 3.2, .46, 4.2, tile(12), ROSE);
  k.box(0, 4.58, 0, 2.35, .48, 3.3, tile(17), GOLD);
  k.box(0, 5.14, 0, 1.45, .5, 2.25, tile(17), GOLD);
  k.box(0, 5.78, 0, .55, .78, .75, tile(17), GOLD);
  if (detail > .5) {
    frontQuad(k, .82, DECK_Y + 3.3, DECK_Y + 4.65, d / 2 + .1, 25, GOLD);
    frontQuad(k, .75, DECK_Y + 1.3, DECK_Y + 2.65, d / 2 + .11, 18, NIGHT, -1.62);
    frontQuad(k, .75, DECK_Y + 1.3, DECK_Y + 2.65, d / 2 + .11, 18, NIGHT, 1.62);
    frontQuad(k, .75, DECK_Y + 1.3, DECK_Y + 2.65, -d / 2 - .11, 18, NIGHT, -1.62);
    frontQuad(k, .75, DECK_Y + 1.3, DECK_Y + 2.65, -d / 2 - .11, 18, NIGHT, 1.62);
    sideQuad(k, .75, DECK_Y + 1.3, DECK_Y + 2.65, -b.width / 2 - .11, 22, TEAL, -1.5);
    sideQuad(k, .75, DECK_Y + 1.3, DECK_Y + 2.65, b.width / 2 + .11, 22, TEAL, 1.5);
  }
}

function trambridge(k, b, detail) {
  const w = b.width, d = b.depth, h = b.height;
  k.box(0, 0, 0, w, h, d, tile(10), SLATE);
  k.box(0, -.96, 0, w, .34, d + .05, tile(17), TEAL);
  // Arched iron truss members are represented as slender, readable girders.
  for (const z of [-d / 2 - .05, d / 2 + .05]) for (const x of [-12.4, -8.3, -4.15, 0, 4.15, 8.3, 12.4]) {
    k.box(x, .02, z, .16, h + .2, .12, tile(29), DARK);
    if (Math.abs(x) < 12) k.box(x + 2.0, .02, z, .11, h + .2, .1, tile(29), DARK);
  }
  // Cross-braced ironwork breaks the long beam into a legible station span.
  const brace = (x, angle, z) => {
    const m = new THREE.Matrix4().makeRotationZ(angle);
    m.setPosition(x, 0, z);
    k.at(m, q => q.box(0, 0, 0, 3.8, .1, .1, tile(29), DARK));
  };
  for (const x of [-10.4, -6.25, -2.1, 2.1, 6.25, 10.4]) {
    brace(x, .48, -d / 2 - .08); brace(x, -.48, -d / 2 - .08);
    brace(x, .48, d / 2 + .08); brace(x, -.48, d / 2 + .08);
  }
  frontQuad(k, 8.2, -1.13, 1.08, -d / 2 - .08, 7, ROSE);
  if (detail > .56) {
    frontQuad(k, 10.5, -1.0, 1.0, d / 2 + .08, 7, ROSE);
    for (const x of [-11, -5.5, 0, 5.5, 11]) {
      k.box(x, -1.52, 0, .62, .36, d + .2, tile(10), WARM);
    }
  }
}

function lanternspan(k, b, detail) {
  const w = b.width, d = b.depth, h = b.height;
  k.box(0, 0, 0, w, h, d, tile(14), WOOD);
  k.box(0, .92, 0, w, .18, d + .05, tile(12), ROSE);
  k.box(0, -.88, 0, w, .13, d + .06, tile(17), TEAL);
  // Hang the warm pictograms below the beam.  They are soft decoration and
  // stay well clear of the collision box's hard volume.
  if (detail > .5) {
    for (const x of [-11, -7, -3, 1, 5, 9, 13]) {
      k.box(x, -1.42, 0, .055, .7, .055, tile(14), DARK);
      frontQuad(k, .76, -2.28, -1.34, -d / 2 - .07, 18, NIGHT, x);
      frontQuad(k, .76, -2.28, -1.34, d / 2 + .07, 18, NIGHT, x);
    }
  }
  // End posts live outside the flight corridor and visually explain the span.
  k.box(-14.25, -.8, 0, .4, 1.7, d + .25, tile(14), WOOD);
  k.box(14.25, -.8, 0, .4, 1.7, d + .25, tile(14), WOOD);
}

export function landmark(piece, material, detail = 1) {
  const k = new KitBuilder({ grid: 6, inset: .024 });
  const d = clampDetail(detail);
  switch (piece.type) {
    case 'clocktower': clocktower(k, piece, d); break;
    case 'teahouse': teahouse(k, piece, d); break;
    case 'marketstack': marketstack(k, piece, d); break;
    case 'trambridge': trambridge(k, piece, d); break;
    case 'lanternspan': lanternspan(k, piece, d); break;
    case 'kiosk': kiosk(k, piece, d); break;
    default: wall(k, piece, 11, WARM);
  }
  const group = new THREE.Group();
  const mesh = k.mesh(material, { shadow: true });
  mesh.name = `lantern-${piece.type}`;
  group.add(mesh);
  return group;
}

