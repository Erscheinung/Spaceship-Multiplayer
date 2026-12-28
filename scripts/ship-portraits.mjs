// Renders the picker portraits in static/ships from the real models.
//   node scripts/ship-portraits.mjs --url http://127.0.0.1:5173 --out static/ships
// Writes PNG; convert to WebP with any tool (the shipped files are quality 82).
import { chromium } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i < 0 ? d : process.argv[i + 1]; };
const url = arg('url', 'http://127.0.0.1:5173'), out = arg('out', 'static/ships'); mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.LAB_CHROMIUM || undefined, args: ['--enable-webgl', '--ignore-gpu-blocklist', ...(process.platform === 'darwin' ? ['--use-angle=metal'] : [])] });
const page = await browser.newPage(); page.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
await page.route('**/__portrait', r => r.fulfill({ contentType: 'text/html', body: '<!doctype html>' }));
await page.goto(url + '/__portrait');
for (const [id, color] of [['swallowtail', '#19cddd'], ['kestrel', '#ef657b'], ['manta', '#9d83e5']]) {
  const png = await page.evaluate(async ([id, color]) => {
    // Vite resolves the same Three.js instance the ship modules use.
    const source = await (await fetch('/src/lib/game/ships/shared.js')).text();
    const THREE = await import(source.match(/from "([^"]*three[^"]*)"/)[1]);
    const { createShip } = await import('/src/lib/game/ships/index.js');
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); renderer.setPixelRatio(2); renderer.setSize(520, 300); renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 520 / 300, .1, 60);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xc7b8e6, 2.2)); const sun = new THREE.DirectionalLight(0xfff0d8, 3); sun.position.set(4, 8, 5); scene.add(sun);
    const ship = createShip(id, { color, owner: 0, quality: { detail: 1 } }); scene.add(ship.group);
    for (let i = 0; i < 30; i++) ship.update({ time: i / 60, dt: 1 / 60, vx: 0, vy: 0, boost: 20, surge: .1, ability: 0, abilityTime: 0, duration: 1, abilityDir: 0, charge: 1, invulnerable: 0, night: 0 });
    ship.group.rotation.set(0, 0, .16); camera.position.set(5.6, 6.2, 9.4); camera.lookAt(0, -.1, .3);
    renderer.render(scene, camera); const data = renderer.domElement.toDataURL('image/png'); ship.dispose(); renderer.dispose(); return data;
  }, [id, color]);
  writeFileSync(`${out}/${id}.png`, Buffer.from(png.split(',')[1], 'base64'));
}
await browser.close();
