'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { leaderboardEntry, NAME_MAX } = require('./leaderboard');

test('an entry holds only the public fields', () => {
  const e = leaderboardEntry(
    { displayName: 'Mia', avatarId: 'a3', email: 'x@y.z', totalXp: 1 },
    2100,
    2,
  );
  assert.deepEqual(e, { displayName: 'Mia', avatarId: 'a3', totalXp: 2100, level: 2 });
});

test('guests are left out', () => {
  assert.equal(leaderboardEntry({ displayName: 'G', isGuest: true }, 50, 1), null);
});

test('a missing or blank name becomes Player', () => {
  assert.equal(leaderboardEntry({}, 0, 1).displayName, 'Player');
  assert.equal(leaderboardEntry({ displayName: '   ' }, 0, 1).displayName, 'Player');
  assert.equal(leaderboardEntry({ displayName: 42 }, 0, 1).displayName, 'Player');
});

test('long names are trimmed to the limit', () => {
  const e = leaderboardEntry({ displayName: '  ' + 'x'.repeat(100) }, 0, 1);
  assert.equal(e.displayName.length, NAME_MAX);
});

test('a missing avatar is null', () => {
  assert.equal(leaderboardEntry({ displayName: 'A' }, 0, 1).avatarId, null);
});
