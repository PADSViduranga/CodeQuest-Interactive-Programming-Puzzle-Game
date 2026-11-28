const test = require('node:test');
const assert = require('node:assert');
const { MAX_LEVEL, xpForLevel, levelForXp } = require('./levels');

test('XP needed for each level', () => {
  assert.strictEqual(xpForLevel(1), 0);
  assert.strictEqual(xpForLevel(2), 2000);
  assert.strictEqual(xpForLevel(3), 4000);
  assert.strictEqual(xpForLevel(4), 8000);
  assert.strictEqual(xpForLevel(5), 16000);
});

test('levels start exactly at their threshold', () => {
  assert.strictEqual(levelForXp(0), 1);
  assert.strictEqual(levelForXp(1999), 1);
  assert.strictEqual(levelForXp(2000), 2);
  assert.strictEqual(levelForXp(3999), 2);
  assert.strictEqual(levelForXp(4000), 3);
  assert.strictEqual(levelForXp(7999), 3);
  assert.strictEqual(levelForXp(8000), 4);
});

test('each level after the second needs double the XP of the one before', () => {
  for (let n = 2; n < 12; n++) {
    assert.strictEqual(xpForLevel(n + 1), 2 * xpForLevel(n));
  }
});

test('the level stops at the maximum', () => {
  assert.strictEqual(levelForXp(Number.MAX_SAFE_INTEGER), MAX_LEVEL);
  assert.strictEqual(levelForXp(xpForLevel(MAX_LEVEL)), MAX_LEVEL);
});

test('missing or bad XP means level 1', () => {
  assert.strictEqual(levelForXp(undefined), 1);
  assert.strictEqual(levelForXp(-50), 1);
  assert.strictEqual(levelForXp('lots'), 1);
  assert.strictEqual(levelForXp(NaN), 1);
});
