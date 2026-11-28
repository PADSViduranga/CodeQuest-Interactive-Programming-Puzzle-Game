'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { dailyXpUpdate } = require('./daily_xp');

test('the first XP of a day starts that day', () => {
  assert.deepEqual(dailyXpUpdate({}, '2026-11-28', 50), { '2026-11-28': 50 });
});

test('XP in the same day adds up', () => {
  const user = { dailyXp: { '2026-11-28': 100 } };
  assert.deepEqual(dailyXpUpdate(user, '2026-11-28', 50), { '2026-11-28': 150 });
});

test('only today is returned, other days are left alone', () => {
  const user = { dailyXp: { '2026-11-27': 90, '2026-11-28': 10 } };
  assert.deepEqual(dailyXpUpdate(user, '2026-11-28', 5), { '2026-11-28': 15 });
});

test('a missing profile or a junk value counts as zero', () => {
  assert.deepEqual(dailyXpUpdate(null, '2026-11-28', 20), { '2026-11-28': 20 });
  assert.deepEqual(
    dailyXpUpdate({ dailyXp: { '2026-11-28': 'lots' } }, '2026-11-28', 20),
    { '2026-11-28': 20 },
  );
});

test('a negative or odd amount never lowers the total', () => {
  const user = { dailyXp: { '2026-11-28': 40 } };
  assert.deepEqual(dailyXpUpdate(user, '2026-11-28', -30), { '2026-11-28': 40 });
  assert.deepEqual(dailyXpUpdate(user, '2026-11-28', NaN), { '2026-11-28': 40 });
});
