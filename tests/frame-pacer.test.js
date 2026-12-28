import test from 'node:test';
import assert from 'node:assert/strict';
import { createFramePacer } from '../src/lib/game/quality.js';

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
