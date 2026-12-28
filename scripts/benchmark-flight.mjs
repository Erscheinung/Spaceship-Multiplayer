// Frame-time soak over a full 1.8 km lap of the real game loop.
//   node scripts/benchmark-flight.mjs --url http://127.0.0.1:4173 --world lantern --profile phone
// Profiles: desktop (1440x900), retina (1728x1080 at 2x) and phone.
// `phone` uses a 402x874@3x touch viewport and a 4x slower CPU. It cannot
// emulate a phone GPU: confirm on a device before quoting phone frame rates.
import { chromium } from '@playwright/test';
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const url = arg('url', 'http://127.0.0.1:5173'), world = arg('world', 'postlands'), ship = arg('ship', 'swallowtail'), profile = arg('profile', 'desktop'), phone = profile === 'phone', retina = profile === 'retina', seconds = Number(arg('seconds', 32));
const browser = await chromium.launch({ executablePath: process.env.LAB_CHROMIUM || undefined, args: ['--enable-webgl', '--ignore-gpu-blocklist', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : [])] });
const context = await browser.newContext(phone ? { viewport: { width: 402, height: 874 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true } : retina ? { viewport: { width: 1728, height: 1080 }, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } });
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message)); page.on('console', m => m.type() === 'error' && errors.push(m.text().slice(0, 300)));
await page.addInitScript(([world, ship]) => localStorage.setItem('neon-wing.hangar', JSON.stringify({ world, ship, color: 'cyan' })), [world, ship]);
await page.goto(url); const loadStart = Date.now();
await page.waitForFunction(() => document.querySelector('.menu') && !document.querySelector('.menu.busy'), null, { timeout: 40000 }); const readyMs = Date.now() - loadStart;
const cdp = await context.newCDPSession(page); if (phone) await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await page.evaluate(() => { const f = window.__frames = []; let last = 0; const step = now => { if (last) f.push([now, now - last]); last = now; requestAnimationFrame(step); }; requestAnimationFrame(step);
  window.__long = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__long.push([e.startTime, e.duration]))).observe({ entryTypes: ['longtask'] }); });
await page.getByRole('button', { name: 'Fly solo' }).click(); await page.locator('.run-stats').waitFor(); const start = await page.evaluate(() => performance.now());
await page.keyboard.down('Shift');
const until = Date.now() + seconds * 1000; let i = 0;
while (Date.now() < until) { const k = ['KeyA', 'KeyD', 'Space'][i++ % 3]; await page.keyboard.down(k); await page.waitForTimeout(650); await page.keyboard.up(k); if (i % 4 === 0) await page.keyboard.press('KeyE'); }
const r = await page.evaluate(start => ({ f: window.__frames.filter(x => x[0] > start).map(x => x[1]), long: window.__long.filter(x => x[0] > start), at: window.__frames.filter(x => x[0] > start && x[1] > 34).map(x => [Math.round((x[0] - start) / 100) / 10, Math.round(x[1])]), fps: document.querySelector('.telemetry-strip b')?.textContent, canvas: [document.querySelector('canvas').width, document.querySelector('canvas').height] }), start);
const s = [...r.f].sort((a, b) => a - b), q = p => +s[Math.floor((s.length - 1) * p)].toFixed(1);
console.log(JSON.stringify({ world, ship, profile: phone ? 'phone 4x CPU' : profile, readyMs, frames: s.length, median: q(.5), p95: q(.95), p99: q(.99), worst: q(1), over20ms: s.filter(x => x > 20).length, over34ms: r.at.slice(0, 12), longTasks: r.long.length, canvas: r.canvas, errors }));
await browser.close(); process.exitCode = errors.length ? 1 : 0;
