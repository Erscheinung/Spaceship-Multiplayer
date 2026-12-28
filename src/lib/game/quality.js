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
    sample(ms) {
      if (ms > 80) return; // tab switches and system pauses are not GPU load
      slow = ms > 20.5 ? slow + ms : Math.max(0, slow - ms * .6);
      calm = ms < 17.6 ? calm + ms : 0;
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
  const recent = new Float64Array(48), sorted = new Float64Array(48); let count = 0, seen = 0, refresh = 1000 / 60, every = 1, waited = 0;
  return {
    get every() { return every; },
    get refresh() { return refresh; },
    // Call on every refresh; true when this one should be drawn.
    due(now) {
      const gap = now - seen; seen = now;
      if (gap > 2 && gap < 40) {
        recent[count++ % 48] = gap;
        if (count >= 24 && count % 24 === 0) {
          sorted.fill(Infinity); for (let i = 0; i < Math.min(count, 48); i++) sorted[i] = recent[i];
          // Heavy frames only ever lengthen gaps, so a low quantile is the screen.
          refresh = sorted.sort()[Math.floor(Math.min(count, 48) * .2)];
          every = Math.max(1, Math.floor(1000 / refresh / 60 + .08));
        }
      }
      waited += gap;
      if (waited < (every - .5) * refresh) return false;
      waited = 0; return true;
    }
  };
}
