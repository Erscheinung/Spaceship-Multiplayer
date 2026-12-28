import test from 'node:test';
import assert from 'node:assert/strict';
import { createFramePacer, createResolutionGovernor } from '../src/lib/game/quality.js';

// Feed refreshes of one screen, with timer jitter, and collect drawn intervals.
function drawn(hz, { seconds = 4, cost = 0 } = {}) {
  const pacer = createFramePacer(), step = 1000 / hz, times = []; let busyUntil = 0;
  for (let i = 1; i < hz * seconds; i++) {
    if (i * step < busyUntil) continue; // the browser drops refreshes while a frame is still being made
    const now = i * step + Math.sin(i * 12.9) * .25;
    if (pacer.due(now)) { times.push(now); busyUntil = i * step + cost; }
  }
  return times.slice(1).map((t, i) => t - times[i]).slice(30);
}
// A frame that always outlasts the refresh used to hide it.
for (const hz of [120, 144, 165, 240]) for (const cost of [7.5, 10, 11.5]) test(`a ${cost} ms frame does not disguise a ${hz} Hz screen`, () => {
  const target = Math.max(1, Math.floor(hz / 60 + .08)) * 1000 / hz; if (cost > target) return;
  const gaps = drawn(hz, { cost }); assert.ok(gaps.every(gap => Math.abs(gap - target) < 1), `${Math.min(...gaps)} to ${Math.max(...gaps)}, wanted ${target}`);
});
test('dragging the window to a faster or slower screen is noticed', () => {
  const pacer = createFramePacer(); let now = 0, busy = 0;
  const run = (hz, n) => { const gaps = []; let last = 0; for (let i = 0; i < n; i++) { now += 1000 / hz; if (now >= busy && pacer.due(now)) { busy = now + 10; if (last) gaps.push(now - last); last = now; } } return gaps.slice(-20); };
  for (const [hz, frame] of [[60, 1000 / 60], [240, 1000 / 60], [60, 1000 / 60], [144, 1000 / 72], [60, 1000 / 60]]) assert.ok(run(hz, hz * 3).every(gap => Math.abs(gap - frame) < .5), `${hz} Hz settled unevenly`);
});
test('a 30 Hz low-power screen keeps its sharpness, real load does not', () => {
  const run = target => { let ratio = 1.5; const g = createResolutionGovernor({ max: 1.5, min: .8 }, r => { ratio = r; }); for (let i = 0; i < 150; i++) g.sample(1000 / 30, target); return ratio; };
  assert.equal(run(1000 / 30), 1.5); assert.ok(run(1000 / 60) < 1);
});
for (const [hz, fps] of [[60, 60], [59.94, 60], [75, 75], [90, 90], [120, 60], [144, 72], [165, 82.5], [240, 60]]) {
  test(`a ${hz} Hz screen draws an even ${fps} fps`, () => {
    const gaps = drawn(hz, { cost: Math.min(11, 900 / hz) }), target = 1000 / fps;
    assert.ok(gaps.every(gap => Math.abs(gap - target) < 1), `uneven: ${Math.min(...gaps)} to ${Math.max(...gaps)}, wanted ${target}`);
  });
}
test('returning from a pause draws at once', () => {
  const pacer = createFramePacer(); for (let i = 1; i < 200; i++) pacer.due(i * 1000 / 240);
  assert.equal(pacer.due(9000), true);
});
