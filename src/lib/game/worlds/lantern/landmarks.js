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
  // A single guild hall with a broad trading base, timber middle and glazed
  // lantern crown. Every solid section fills the collision volume while the
  // dressed faces stay within the permitted quarter-metre reveal.
  const d = b.depth, front = -d / 2 - .045, rear = d / 2 + .045;
  k.box(0, -2.28, 0, 6.62, 3.44, 7.62, tile(3), WARM);
  k.box(0, 2.72, 0, 6.38, 6.56, 7.38, tile(14), WOOD);
  k.box(0, 8.48, 0, 5.86, 4.96, 6.86, tile(11), CREAM);
  k.box(0, 12.1, 0, 5.36, 2.4, 6.36, tile(2), ROSE);

  // One generous striped market canopy anchors the base and leaves the upper
  // facade visually quiet. The painted counter sits below it.
  k.box(0, -.32, front + .10, 6.74, .48, .48, tile(15), ROSE);
  k.box(0, -.32, rear - .10, 6.74, .48, .48, tile(16), CREAM);
  frontQuad(k, 5.45, -3.6, -.84, front - .045, 24, CREAM);
  frontQuad(k, 5.45, -3.6, -.84, rear + .045, 24, CREAM);
  if (detail > .52) {
    frontQuad(k, 1.15, -3.26, -1.2, front - .06, 25, GOLD, -2.2);
    frontQuad(k, 1.15, -3.26, -1.2, front - .06, 26, ROSE, 2.2);
  }

  // A single projecting balcony and carved timber braces distinguish the
  // middle storey from the shop base.
  k.box(0, 6.02, front + .05, 5.98, .28, .58, tile(14), WOOD);
  frontQuad(k, 5.34, 6.16, 7.02, front - .07, 6, WOOD);
  for (const x of [-2.45, 0, 2.45]) {
    k.box(x, 5.72, front + .12, .17, 1.05, .18, tile(14), DARK);
    const dir = x < 0 ? 1 : -1;
    k.quad([x, 4.35, front - .08], [x + dir * 1.7, 5.35, front - .08],
      [x + dir * 1.7, 5.47, front - .08], [x, 4.47, front - .08], tile(14), GOLD);
  }
  // Pale plaster infill sits in front of the dark timber core. The posts and
  // lintels remain readable at distance, with small painted wares below.
  frontQuad(k, 4.92, .78, 5.34, front - .14, 11, [1, .9, .75]);
  frontQuad(k, 4.92, .78, 5.34, rear + .14, 11, [1, .9, .75]);
  for (const x of [-2.45, 2.45]) {
    k.box(x, 3.08, front - .14, .2, 4.7, .14, tile(14), WOOD);
    k.box(x, 3.08, rear + .14, .2, 4.7, .14, tile(14), WOOD);
  }
  k.box(0, 5.44, front - .14, 5.35, .18, .14, tile(14), GOLD);
  k.box(0, 5.44, rear + .14, 5.35, .18, .14, tile(14), GOLD);
  frontQuad(k, 1.12, 1.2, 3.82, front - .14, 0, SLATE, -1.42);
  frontQuad(k, 1.12, 1.2, 3.82, front - .14, 0, SLATE, 1.42);
  frontQuad(k, .98, 1.18, 2.8, front - .14, 25, GOLD, -1.65);
  frontQuad(k, .98, 1.18, 2.8, front - .14, 22, CREAM, 1.65);
  frontQuad(k, 1.12, 1.2, 3.82, rear + .14, 0, SLATE, -1.42);
  frontQuad(k, 1.12, 1.2, 3.82, rear + .14, 0, SLATE, 1.42);
  // Centered guild medallion on a clean +Z plaster panel, clear of the
  // flanking windows.
  k.quad([-2, 1.0, 4.22], [2, 1.0, 4.22], [2, 4.7, 4.22], [-2, 4.7, 4.22], tile(11), [1, .91, .78]);
  k.quad([-2, 1.0, 4.265], [2, 1.0, 4.265], [2, 4.7, 4.265], [-2, 4.7, 4.265], tile(25), GOLD);
  frontQuad(k, .78, 5.82, 7.08, front - .14, 18, NIGHT, -2.55);
  frontQuad(k, .78, 5.82, 7.08, front - .14, 18, NIGHT, 2.55);
  frontQuad(k, .78, 5.82, 7.08, rear + .14, 18, NIGHT, -2.55);
  frontQuad(k, .78, 5.82, 7.08, rear + .14, 18, NIGHT, 2.55);
  frontQuad(k, 1.14, 1.14, 4.18, front - .06, 1, SLATE, -2.15);
  frontQuad(k, 1.14, 1.14, 4.18, front - .06, 1, SLATE, 2.15);
  frontQuad(k, 1.14, 1.14, 4.18, rear + .06, 1, SLATE, -2.15);
  frontQuad(k, 1.14, 1.14, 4.18, rear + .06, 1, SLATE, 2.15);
  sideQuad(k, 5.24, 1.14, 4.18, -3.22, 1, SLATE, 0);
  sideQuad(k, 5.24, 1.14, 4.18, 3.22, 1, SLATE, 0);

  // Glazed crown, warm pictogram lanterns and a clean copper roof belong to
  // one silhouette instead of four repeated dollhouse floors.
  frontQuad(k, 4.8, 7.12, 10.45, front - .07, 0, CREAM);
  frontQuad(k, 4.8, 7.12, 10.45, rear + .07, 0, CREAM);
  for (const x of [-1.78, 0, 1.78]) {
    frontQuad(k, 1.2, 7.55, 10.12, front - .095, 5, NIGHT, x);
    frontQuad(k, 1.2, 7.55, 10.12, rear + .095, 5, NIGHT, x);
  }
  for (const x of [-2.46, 2.46]) {
    frontQuad(k, .72, 6.98, 8.42, front - .11, 18, NIGHT, x);
    frontQuad(k, .72, 6.98, 8.42, rear + .11, 18, NIGHT, x);
  }
  k.box(0, 10.62, 0, 6.0, .32, 7.0, tile(17), TEAL);
  k.box(0, 11.02, 0, 5.72, .3, 6.72, tile(12), ROSE);
  k.box(0, 11.42, 0, 5.42, .3, 6.42, tile(12), ROSE);
  k.box(0, 11.82, 0, 5.02, .3, 6.02, tile(17), GOLD);
  k.box(0, 12.20, 0, 4.52, .28, 5.52, tile(12), ROSE);
  // Four sloped copper faces form a real hipped crown. There is no rectangular
  // roof volume between y=13 and the exact collision ceiling y=15.
  const ey = 13.3, ex = 2.62, ez = 3.12, ridge = .26;
  k.quad([-ex, ey, -ez], [ex, ey, -ez], [ridge, 15, 0], [-ridge, 15, 0], tile(12), ROSE);
  k.quad([ex, ey, ez], [-ex, ey, ez], [-ridge, 15, 0], [ridge, 15, 0], tile(12), ROSE);
  k.quad([-ex, ey, ez], [-ex, ey, -ez], [-ridge, 15, -.72], [-ridge, 15, .72], tile(12), ROSE);
  k.quad([ex, ey, -ez], [ex, ey, ez], [ridge, 15, .72], [ridge, 15, -.72], tile(12), ROSE);
  k.quad([-ridge, 14.97, -.72], [ridge, 14.97, -.72], [ridge, 15, .72], [-ridge, 15, .72], tile(17), GOLD);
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
  for (const x of [-14.6, 14.6]) k.box(x, -1.25, 0, 1.36, 5.5, d, tile(10), WARM);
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

// A covered market gallery over the street: lit paper screens between posts,
// a tiled eave, a scalloped valance and a row of lanterns. The solid mass is
// exactly the collision box; everything below it is cloth and paper.
function lanternspan(k, b, detail) {
  const w = b.width, d = b.depth, h = b.height, bays = 10, bay = w / bays, faces = detail > .5 ? [1, -1] : [1];
  k.box(0, 0, 0, w, h, d, tile(14), WARM);
  k.box(0, h / 2 + .1, 0, w + .3, .2, d + .5, tile(12), CREAM);
  k.box(0, h / 2 - .13, 0, w, .12, d + .16, tile(17), GOLD);
  k.box(0, -h / 2 + .1, 0, w, .2, d + .16, tile(17), TEAL);
  for (const s of faces) {
    const z = s * (d / 2 + .01);
    for (let i = 0; i < bays; i++) {
      const x = -w / 2 + bay * (i + .5);
      frontQuad(k, bay - .3, -h / 2 + .2, h / 2 - .2, z, i % 3 === 1 ? 3 : 1, [1, 1, 1], x);
      k.box(x - bay / 2, 0, s * (d / 2 + .05), .26, h - .3, .12, tile(14), ROSE);
      frontQuad(k, bay, -h / 2 - .62, -h / 2 + .06, z, 30, i % 2 ? CREAM : [1, 1, 1], x);
    }
    for (const x of [-10.5, -4.5, 1.5, 7.5, 13]) frontQuad(k, 1.15, -2.95, -1.7, z * .6, 18, NIGHT, x);
  }
  // Posts stand outside the flight lane and carry the span to the street.
  for (const x of [-14.35, 14.35]) {
    k.box(x, -3.4, 0, .9, 5.2, d - .1, tile(11), WARM);
    k.box(x, -1.35, 0, 1.25, .3, d + .3, tile(17), GOLD);
    k.box(x, -5.9, 0, 1.3, .5, d + .4, tile(10), WARM);
  }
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
  // A stone plinth sunk into the cobbles, so no corner floats on a crest.
  if (piece.kind === 'tower') k.box(0, DECK_Y - .5, 0, piece.width + .24, 1.3, piece.depth + .24, tile(10), WARM);
  const group = new THREE.Group();
  const mesh = k.mesh(material, { shadow: true });
  mesh.name = `lantern-${piece.type}`;
  group.add(mesh);
  return group;
}

