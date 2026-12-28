import test from 'node:test';
import assert from 'node:assert/strict';
import { readThumb, STICK_REACH } from '../src/lib/game/touchSteer.js';

test('a resting thumb is still, small moves are gentle and the ring is full lock', () => {
  assert.equal(Math.abs(readThumb(3, -2).x), 0);
  const nudge = readThumb(STICK_REACH * .3, 0).x;
  assert.ok(nudge > .05 && nudge < .25, String(nudge));
  assert.equal(readThumb(STICK_REACH, 0).x, 1); assert.equal(readThumb(-STICK_REACH, 0).x, -1);
});
test('steering keeps its full strength while the thumb is pushed up to boost', () => {
  const thumb = readThumb(STICK_REACH, -STICK_REACH * 1.2);
  assert.equal(thumb.boost, true); assert.equal(thumb.x, 1); assert.ok(Math.abs(thumb.z) <= .3);
  assert.equal(readThumb(0, -STICK_REACH * 1.2).boost, false);
  assert.equal(readThumb(0, -STICK_REACH * 1.2, { boosting: true }).boost, true);
});
test('a thumb that lands beside the screen edge still reaches full left', () => {
  assert.equal(readThumb(-30, 0, { room: { left: 30, down: STICK_REACH } }).x, -1);
});
