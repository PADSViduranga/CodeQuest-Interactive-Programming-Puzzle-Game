'use strict';

/**
 * The XP earned on [today], as a one-entry map to merge into the profile's
 * dailyXp map: { "2026-11-28": 150 }. Only today is written; Firestore's
 * merge keeps the other days.
 */
function dailyXpUpdate(user, today, amount) {
  const days = user && user.dailyXp && typeof user.dailyXp === 'object' ? user.dailyXp : {};
  const before = Number.isFinite(days[today]) ? days[today] : 0;
  const gained = Number.isFinite(amount) ? Math.max(0, Math.floor(amount)) : 0;
  return { [today]: before + gained };
}

module.exports = { dailyXpUpdate };
