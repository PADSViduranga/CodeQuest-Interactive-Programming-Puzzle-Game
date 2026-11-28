'use strict';

/** How many player profiles one report reads. */
const REPORT_USER_LIMIT = 5000;

/** The last [count] UTC days ending on [today] (YYYY-MM-DD), oldest first. */
function recentDays(today, count) {
  const [y, m, d] = today.split('-').map(Number);
  const base = Date.UTC(y, m - 1, d);
  const days = [];
  for (let i = count - 1; i >= 0; i--) {
    days.push(new Date(base - i * 86400000).toISOString().slice(0, 10));
  }
  return days;
}

const positive = (v) => (Number.isFinite(v) && v > 0 ? v : 0);

function countList(map) {
  return [...map.entries()]
    .map(([id, count]) => ({ id, count }))
    .sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));
}

function bump(map, key, by = 1) {
  map.set(key, (map.get(key) || 0) + by);
}

/**
 * Totals across all players. Only counts and sums: nothing about any one
 * player is returned.
 */
function buildReport(users, today, options = {}) {
  const days = recentDays(today, 7);
  const xpByDay = new Map(days.map((d) => [d, 0]));
  const attempts = new Map();
  const correct = new Map();
  const badges = new Map();
  const achievements = new Map();
  let guests = 0;
  let totalXp = 0;
  let highestLevel = 0;
  let activeToday = 0;
  let activeWeek = 0;

  for (const u of users) {
    if (u.isGuest === true) guests++;
    totalXp += positive(u.totalXp);
    highestLevel = Math.max(highestLevel, positive(u.level) || 1);

    const daily = u.dailyXp && typeof u.dailyXp === 'object' ? u.dailyXp : {};
    let activeThisWeek = false;
    for (const day of days) {
      const xp = positive(daily[day]);
      if (xp > 0) {
        activeThisWeek = true;
        bump(xpByDay, day, xp);
      }
    }
    if (activeThisWeek) activeWeek++;
    if (positive(daily[today]) > 0) activeToday++;

    const stats = u.stats && typeof u.stats === 'object' ? u.stats : {};
    for (const [key, value] of Object.entries(stats)) {
      if (!key.startsWith('attempts_') || positive(value) === 0) continue;
      const type = key.slice('attempts_'.length);
      if (!type) continue;
      const tried = positive(value);
      bump(attempts, type, tried);
      bump(correct, type, Math.min(positive(stats[`correct_${type}`]), tried));
    }

    for (const id of Array.isArray(u.badges) ? u.badges : []) {
      if (typeof id === 'string') bump(badges, id);
    }
    for (const id of Array.isArray(u.achievements) ? u.achievements : []) {
      if (typeof id === 'string') bump(achievements, id);
    }
  }

  const accuracy = [...attempts.entries()]
    .map(([type, tried]) => {
      const right = correct.get(type) || 0;
      return { type, attempts: tried, correct: right, percent: Math.round((right * 100) / tried) };
    })
    .sort((a, b) => b.attempts - a.attempts || a.type.localeCompare(b.type));

  return {
    generatedDay: today,
    truncated: Boolean(options.truncated),
    players: {
      total: users.length,
      guests,
      registered: users.length - guests,
      activeToday,
      activeLast7Days: activeWeek,
    },
    xp: {
      total: totalXp,
      average: users.length ? Math.round(totalXp / users.length) : 0,
      highestLevel,
      byDay: days.map((day) => ({ day, xp: xpByDay.get(day) })),
    },
    accuracy,
    badges: countList(badges),
    achievements: countList(achievements),
  };
}

module.exports = { buildReport, recentDays, REPORT_USER_LIMIT };
