// One decision, made once per session. Both tiers share geometry, palette and
// game rules; the phone tier removes full-screen passes and fill cost.
export const QUALITY = Object.freeze({
  high: Object.freeze({ tier: 'high', dpr: 1.5, minDpr: 1, shadow: 1536, shadowEvery: 1, bloom: true, detail: 1, far: 420 }),
  phone: Object.freeze({ tier: 'phone', dpr: 1.5, minDpr: .8, shadow: 1024, shadowEvery: 2, bloom: false, detail: .6, far: 360 })
});
export function detectQuality(env = globalThis) {
  const forced = env.location && new URLSearchParams(env.location.search).get('quality');
  if (Object.hasOwn(QUALITY, forced ?? '')) return QUALITY[forced];
  const coarse = env.matchMedia?.('(pointer: coarse)').matches ?? false;
  const small = Math.min(env.innerWidth ?? 1280, env.innerHeight ?? 800) < 620;
  const weak = (env.navigator?.hardwareConcurrency ?? 8) <= 4 || (env.navigator?.deviceMemory ?? 8) <= 4;
  return QUALITY[(coarse && small) || weak ? 'phone' : 'high'];
}

// Resolution follows sustained load, never a single slow frame. It steps down
// after about a second of misses and climbs back only after a long calm spell.
export function createResolutionGovernor({ max, min }, apply) {
  let ratio = max, slow = 0, calm = 0;
  return {
    get ratio() { return ratio; },
    // `target` is what a frame should take: a 30 Hz low-power screen is not load.
    sample(ms, target = 1000 / 60) {
      target = Math.max(1000 / 60, target);
      if (ms > 80) return; // tab switches and system pauses are not GPU load
      slow = ms > target + 3.8 ? slow + ms : Math.max(0, slow - ms * .6);
      calm = ms < target + 1 ? calm + ms : 0;
      let next = ratio;
      if (slow > 700) next = Math.max(min, ratio - .2);
      else if (calm > 14000) next = Math.min(max, ratio + .1);
      if (slow > 700 || calm > 14000) { slow = 0; calm = 0; }
      if (Math.abs(next - ratio) > .001) { ratio = next; apply(ratio); }
    }
  };
}

// A frame here costs more than a 120 or 240 Hz screen allows, and drawing "as
// fast as possible" on one lands frames after 2, 3 or 5 refreshes at random,
// which reads as stutter. The pacer learns the refresh interval and draws on an
// exact fraction of it: 60 fps at 60, 120 and 240 Hz, 72 at 144 Hz.
export function createFramePacer() {
  const recent = new Float64Array(24), sorted = new Float64Array(24);
  let count = 0, seen = 0, refresh = 1000 / 60, every = 1, waited = 0, probe = 12, drew = false, shorter = 0;
  function learn() {
    const size = Math.min(count, 24); if (size < 4) return;
    sorted.fill(Infinity); for (let i = 0; i < size; i++) sorted[i] = recent[i];
    refresh = sorted.sort()[Math.floor(size * .3)];
    every = Math.max(1, Math.floor(1000 / refresh / 60 + .08));
  }
  return {
    get every() { return every; },
    get refresh() { return refresh; },
    // What one drawn frame should take on this screen.
    get target() { return refresh * every; },
    // Call on every refresh; true when this one should be drawn.
    due(now) {
      const gap = now - seen, usable = gap > 2 && gap < 40; seen = now; waited += gap;
      // Only a gap with no drawing in it shows the real refresh interval: a
      // frame that takes 10 ms makes a 240 Hz screen look like an 80 Hz one.
      if (usable && !drew) { recent[count++ % 24] = gap; if (!probe && count % 12 === 0) learn(); }
      // Steadily faster than the screen we know: it is another screen now.
      if (usable && drew) shorter = gap < refresh * .82 ? shorter + 1 : Math.max(0, shorter - 1);
      if (shorter > 12) { shorter = 0; count = 0; probe = 6; }
      drew = false;
      if (probe) { if (!--probe) learn(); return false; }
      if (waited < (every - .5) * refresh) return false;
      waited = 0; drew = true; return true;
    }
  };
}
