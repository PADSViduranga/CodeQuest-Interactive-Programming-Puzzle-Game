'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { buildReport, recentDays } = require('./admin_report');

const TODAY = '2026-11-28';

test('seven days end today, oldest first', () => {
  const days = recentDays(TODAY, 7);
  assert.equal(days.length, 7);
  assert.equal(days[0], '2026-11-22');
  assert.equal(days[6], TODAY);
});

test('no players gives zeros and an empty week', () => {
  const r = buildReport([], TODAY);
  assert.deepEqual(r.players, { total: 0, guests: 0, registered: 0, activeToday: 0, activeLast7Days: 0 });
  assert.equal(r.xp.total, 0);
  assert.equal(r.xp.average, 0);
  assert.equal(r.xp.byDay.length, 7);
  assert.ok(r.xp.byDay.every((d) => d.xp === 0));
  assert.deepEqual(r.accuracy, []);
  assert.deepEqual(r.badges, []);
});

test('guests and registered players are counted', () => {
  const r = buildReport([{ isGuest: true }, { isGuest: false }, {}], TODAY);
  assert.equal(r.players.total, 3);
  assert.equal(r.players.guests, 1);
  assert.equal(r.players.registered, 2);
});

test('XP total, average and highest level', () => {
  const r = buildReport([{ totalXp: 100, level: 1 }, { totalXp: 2100, level: 2 }], TODAY);
  assert.equal(r.xp.total, 2200);
  assert.equal(r.xp.average, 1100);
  assert.equal(r.xp.highestLevel, 2);
});

test('XP per day adds up and ignores days older than a week', () => {
  const r = buildReport(
    [
      { dailyXp: { '2026-11-28': 50, '2026-11-26': 30, '2026-11-20': 999 } },
      { dailyXp: { '2026-11-28': 10 } },
    ],
    TODAY,
  );
  const byDay = Object.fromEntries(r.xp.byDay.map((d) => [d.day, d.xp]));
  assert.equal(byDay['2026-11-28'], 60);
  assert.equal(byDay['2026-11-26'], 30);
  assert.equal(Object.values(byDay).reduce((a, b) => a + b, 0), 90);
  assert.equal(r.xp.byDay[0].day, '2026-11-22');
});

test('active today and active in the last 7 days', () => {
  const r = buildReport(
    [
      { dailyXp: { [TODAY]: 50 } },
      { dailyXp: { '2026-11-24': 5 } },
      { dailyXp: { '2026-11-10': 5 } },
      {},
    ],
    TODAY,
  );
  assert.equal(r.players.activeToday, 1);
  assert.equal(r.players.activeLast7Days, 2);
});

test('accuracy adds up across players and never exceeds 100 percent', () => {
  const r = buildReport(
    [
      { stats: { attempts_typing: 4, correct_typing: 3 } },
      { stats: { attempts_typing: 6, correct_typing: 9 } },
      { stats: { attempts_grid: 2 } },
    ],
    TODAY,
  );
  assert.deepEqual(r.accuracy, [
    { type: 'typing', attempts: 10, correct: 9, percent: 90 },
    { type: 'grid', attempts: 2, correct: 0, percent: 0 },
  ]);
});

test('badges and achievements are counted, most common first', () => {
  const r = buildReport(
    [
      { badges: ['first_win', 'streak_3'], achievements: ['puzzle_10'] },
      { badges: ['first_win'] },
    ],
    TODAY,
  );
  assert.deepEqual(r.badges, [
    { id: 'first_win', count: 2 },
    { id: 'streak_3', count: 1 },
  ]);
  assert.deepEqual(r.achievements, [{ id: 'puzzle_10', count: 1 }]);
});
