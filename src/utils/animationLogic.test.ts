import test from 'node:test';
import assert from 'node:assert/strict';
import {
  easeOutCubic,
  formatAnimatedStat,
  parseAnimatedStat,
} from './animationLogic';

test('easeOutCubic clamps bounds and accelerates early then settles', () => {
  assert.equal(easeOutCubic(-0.5), 0);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.8);
});

test('parseAnimatedStat and formatAnimatedStat handle clinic hero stats accurately', () => {
  const protocols = parseAnimatedStat('1,500+');
  assert.equal(formatAnimatedStat(protocols, 0), '0+');
  assert.equal(formatAnimatedStat(protocols, 1), '1,500+');

  const rate = parseAnimatedStat('95%+');
  assert.equal(formatAnimatedStat(rate, 0), '0%+');
  assert.equal(formatAnimatedStat(rate, 1), '95%+');

  const access = parseAnimatedStat('24 × 7');
  assert.equal(formatAnimatedStat(access, 0), '0 × 0');
  assert.equal(formatAnimatedStat(access, 1), '24 × 7');

  const rating = parseAnimatedStat('4.8 / 5');
  assert.equal(formatAnimatedStat(rating, 0), '0.0 / 5');
  assert.equal(formatAnimatedStat(rating, 1), '4.8 / 5');

  const singleRating = parseAnimatedStat('4.8');
  assert.equal(formatAnimatedStat(singleRating, 0), '0.0');
  assert.equal(formatAnimatedStat(singleRating, 1), '4.8');
});

test('parseAnimatedStat handles non-numeric strings gracefully', () => {
  const fallback = parseAnimatedStat('Open Daily');
  assert.equal(fallback.kind, 'static');
  assert.equal(formatAnimatedStat(fallback, 0.5), 'Open Daily');
});
