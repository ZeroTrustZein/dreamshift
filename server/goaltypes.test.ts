import { test } from 'node:test';
import assert from 'node:assert/strict';
import { goalLatest, goalOnTarget, type Goal } from './goaltypes.ts';

const goal = (readings: Goal['readings'], direction: Goal['direction'] = 'down', target = 5): Goal => ({
  id: 'goal1',
  metric: 'Duration',
  source: 'CI',
  unit: 'min',
  direction,
  target,
  readings,
  tracking: true,
  remaining: 0,
  paused: false,
});

test('goalLatest and goalOnTarget use the last reading with a value', () => {
  const down = goal([{ at: 1, value: 8 }, { at: 2, value: 5 }, { at: 3, value: null }]);
  assert.equal(goalLatest(down), 5);
  assert.equal(goalOnTarget(down), true);
  assert.equal(goalOnTarget(goal([{ at: 1, value: 8 }, { at: 2, value: 6 }, { at: 3, value: null }])), false);
  assert.equal(goalOnTarget(goal([{ at: 1, value: 4 }, { at: 2, value: 5 }, { at: 3, value: null }], 'up')), true);
  assert.equal(goalOnTarget(goal([{ at: 1, value: 4 }, { at: 2, value: null }], 'up')), false);
  assert.equal(goalLatest(goal([{ at: 1, value: null }])), null);
  assert.equal(goalOnTarget(goal([{ at: 1, value: null }])), false);
});
