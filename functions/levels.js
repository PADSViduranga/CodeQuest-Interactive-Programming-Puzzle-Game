const MAX_LEVEL = 30;

/**
 * XP needed to reach [level]. Level 1 starts at 0 XP, level 2 needs 2,000,
 * and every level after that needs double the one before (4,000, 8,000, ...).
 */
function xpForLevel(level) {
  if (level <= 1) return 0;
  return 1000 * 2 ** (level - 1);
}

/** The level a player with [totalXp] has reached. */
function levelForXp(totalXp) {
  const xp = typeof totalXp === 'number' && totalXp > 0 ? totalXp : 0;
  let level = 1;
  while (level < MAX_LEVEL && xp >= xpForLevel(level + 1)) level += 1;
  return level;
}

module.exports = { MAX_LEVEL, xpForLevel, levelForXp };
