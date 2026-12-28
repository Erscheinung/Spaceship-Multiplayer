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
