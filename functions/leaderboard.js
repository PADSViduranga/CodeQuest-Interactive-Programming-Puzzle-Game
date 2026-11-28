'use strict';

const NAME_MAX = 30;

function cleanName(value) {
  const s = typeof value === 'string' ? value.trim() : '';
  return s ? s.slice(0, NAME_MAX) : 'Player';
}

/**
 * The public copy of a player shown on the leaderboard: only name, avatar,
 * XP and level. Guests are left out. Returns null when there is no entry.
 */
function leaderboardEntry(user, totalXp, level) {
  if (!user || user.isGuest === true) return null;
  const avatar = user.avatarId;
  return {
    displayName: cleanName(user.displayName),
    avatarId: typeof avatar === 'string' || typeof avatar === 'number' ? avatar : null,
    totalXp,
    level,
  };
}

module.exports = { leaderboardEntry, NAME_MAX };
