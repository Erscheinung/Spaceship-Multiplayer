// Deterministic pictures and frame statistics from the real engine.
//   npm run dev -- --port 5199   then
//   node scripts/visual-lab.mjs --world postlands --out /tmp/shots [--shots hero,night] [--ship manta]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';
const arg = (name, fallback) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? fallback : process.argv[i + 1]; };
const base = arg('url', 'http://127.0.0.1:5199'), world = arg('world', 'postlands'), out = arg('out', 'test-results/lab'), ship = arg('ship', 'swallowtail');
export const SHOTS = {
  hero: { d: 118, hour: 11 }, turn: { d: 455, hour: 11, x: -4, vx: -10, boost: 56 }, gold: { d: 700, hour: 17.4, y: 5 }, night: { d: 118, hour: 23 }, nightturn: { d: 1010, hour: 23, x: 4, vx: 9, boost: 56 },
  portrait: { d: 118, hour: 11, w: 402, h: 874 }, portraitnight: { d: 700, hour: 23, w: 402, h: 874 }, high: { d: 1290, hour: 12, y: 18 }, landscape: { d: 910, hour: 9, w: 844, h: 390 },
  close: { d: 118, hour: 11, zoom: true }, closenight: { d: 118, hour: 23, zoom: true }, ability: { d: 118, hour: 11, ability: .5 },
  stop: { d: 60, hour: 11, stop: 0 }, stoplit: { d: 60, hour: 11, stop: 1, district: 1 }, stopnight: { d: 60, hour: 23, stop: 1, district: 2 }, stopportrait: { d: 60, hour: 17.4, stop: 0, w: 402, h: 874 },
  cast: { d: 60, hour: 11, cast: 0, y: 6 }, castnight: { d: 60, hour: 23, cast: 0, y: 6 }, castportrait: { d: 60, hour: 17.4, cast: 0, y: 6, w: 402, h: 874 }, gems: { d: 60, hour: 11, gems: true }, gemsnight: { d: 60, hour: 23, gems: true }, castdone: { d: 60, hour: 11, cast: 1, y: 6 }
};
const names = arg('shots', Object.keys(SHOTS).join(',')).split(',');
mkdirSync(out, { recursive: true });
const executablePath = process.env.LAB_CHROMIUM || undefined;
const browser = await chromium.launch({ executablePath, args: ['--enable-webgl', '--ignore-gpu-blocklist', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : [])] });
let failed = false;
const shoot = async name => {
  const s = SHOTS[name], page = await browser.newPage({ viewport: { width: s.w ?? 1280, height: s.h ?? 800 } });
  page.on('pageerror', e => { failed = true; console.log(name, 'PAGEERROR', e.message); });
  page.on('console', m => { if (m.type() === 'error' || /THREE|shader/i.test(m.text())) { if (m.type() === 'error') failed = true; console.log(name, m.type(), m.text().slice(0, 400)); } });
  await page.route('**/__lab', r => r.fulfill({ contentType: 'text/html', body: '<!doctype html><body style="margin:0;background:#000"><div id="view" style="position:fixed;inset:0"></div>' }));
  await page.goto(`${base}/__lab`);
  const stats = await page.evaluate(async ({ s, world, ship }) => {
    const { Engine } = await import('/src/lib/game/Engine.js'); const { FLIGHT_SPEED, cityObstacles } = await import('/src/lib/game/course.js');
    const RealDate = Date; const fixed = new RealDate(2026, 6, 10, Math.floor(s.hour), (s.hour % 1) * 60).getTime();
    globalThis.Date = class extends RealDate { constructor(...a) { super(...(a.length ? a : [fixed])); } static now() { return fixed; } };
    const e = new Engine(document.querySelector('#view'), { onHud() {}, onPause() {}, onError(m) { throw new Error(m); }, settings: { world, ships: [ship, 'kestrel'] } });
    await e.ready; cancelAnimationFrame(e.raf); e.destroyed = true;
    e.world.renderer.info.autoReset = false; let t = 20;
    if (!s.zoom) {
      e.mode = 'host'; const z = t * FLIGHT_SPEED - s.d; const p = { id: 0, active: true, ship, x: s.x ?? 0, y: s.y ?? 1.5, z, vx: s.vx ?? 0, vy: 0, boost: s.boost ?? 25, travel: 0, hp: 5, rate: 0, spread: 0, invulnerable: 0, charge: 1, ability: s.ability ?? 0, abilityDir: 1 };
      e.settings = { world, ships: [ship, 'kestrel'] };
      e.state = { time: t, settings: e.settings, players: [p, { ...p, id: 1, active: false }], rocks: [], pickups: [], effects: [], bullets: [], delivery: null, obstacles: cityObstacles(t, [p], world) }; if (s.stop !== undefined) e.state.delivery = { endless: true, district: s.district ?? 0, restored: s.stop > 0, targets: [], releases: [], destination: { id: 'd', z: z - 48, routeDistance: s.d + 48, deliveredAt: s.stop ? t - 3 : null } };
      if (s.gems) { e.state.obstacles = []; e.state.pickups = [['rate', -3.5, 14], ['spread', 3.5, 14], ['rate', 2, 40], ['spread', -2, 40]].map(([type, x, ahead], i) => ({ id: 'g' + i, type, x, y: 3, z: z - ahead })); }
      if (s.cast !== undefined) { e.state.obstacles = []; e.state.delivery = { endless: true, district: 0, restored: false, destination: null,
        targets: [['moth', 'folded', -9, 9], ['moth', 'open', -3, 9], ['parcel', 'sealed', 3.5, 9], ['parcel', 'opening', 9, 9], ['crab', 'guarded', -9, 3], ['crab', 'open', -2, 3], ['sorter', 'sorting', 6.5, 3]].map(([kind, stage, x, y], i) => ({ id: 't' + i, kind, stage, x, y: y + 2, z: z - 16, routeDistance: s.d + 16, tell: .6, vulnerable: i % 2 === 1 || kind === 'sorter', drawers: 1, chainIndex: i, completedAt: s.cast ? t - (kind === 'sorter' || kind === 'crab' ? 1 : .3) : null })),
        releases: [['letter', -5], ['letter', 0], ['bulb', 5]].map(([kind, x], i) => ({ id: 'r' + i, kind, x, y: 15, z: z - 14, routeDistance: s.d + 14, collectedAt: null })) }; }
      e.previousPlayers = null; e.accumulator = 1 / 60;
    }
    let calls = 0, triangles = 0;
    for (let i = 0; i < 40; i++) { e.world.renderer.info.reset(); if (s.zoom) { e.hangar.time = 1.2; e.hangar.stage = { x: .5, y: .5, w: 1, h: 1 }; } e.draw(1 / 60); e.world.render(e.renderTime(), e.renderPlayer(), 1 / 60, false, s.zoom ? e.hangar : null); calls = Math.max(calls, e.world.renderer.info.render.calls); triangles = Math.max(triangles, e.world.renderer.info.render.triangles); }
    const m = e.world.renderer.info.memory; e.world.renderer.domElement.dataset.done = '1';
    window.__hold = setInterval(() => {}, 1e6);
    e.world.render(e.renderTime(), e.renderPlayer(), 1 / 60, false, s.zoom ? e.hangar : null);
    window.__png = e.world.renderer.domElement.toDataURL('image/png');
    return { calls, triangles, geometries: m.geometries, textures: m.textures };
  }, { s, world, ship });
  const png = await page.evaluate(() => window.__png); const { writeFileSync } = await import('node:fs');
  writeFileSync(`${out}/${name}.png`, Buffer.from(png.split(',')[1], 'base64')); console.log(name, JSON.stringify(stats)); await page.close();
};
const queue = [...names]; await Promise.all([0, 1, 2].map(async () => { while (queue.length) { const n = queue.shift(); await shoot(n).catch(e => { failed = true; console.log(n, 'FAILED', e.message.slice(0, 500)); }); } }));
await browser.close(); process.exitCode = failed ? 1 : 0;
