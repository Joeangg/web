import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateEarnedXp, computeNextStreak } from '../src/services/gamification.js';

test('calculateEarnedXp adds accuracy bonus on 100% score', () => {
  assert.equal(calculateEarnedXp(15, 100, 5), 25);
  assert.equal(calculateEarnedXp(15, 80, 0), 15);
});

test('computeNextStreak increments consecutive day and resets after gap', () => {
  assert.deepEqual(computeNextStreak(0, 0, null, '2026-12-12'), {
    current_streak: 1,
    longest_streak: 1,
  });

  assert.deepEqual(computeNextStreak(3, 5, '2026-12-11', '2026-12-12'), {
    current_streak: 4,
    longest_streak: 5,
  });

  assert.deepEqual(computeNextStreak(3, 5, '2026-12-09', '2026-12-12'), {
    current_streak: 1,
    longest_streak: 5,
  });
});
