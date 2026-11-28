const maxLevel = 30;

/// XP needed to reach [level]. Level 1 starts at 0 XP, level 2 needs 2,000,
/// and every level after that needs double the one before (4,000, 8,000, ...).
/// Keep in step with functions/levels.js.
int xpForLevel(int level) => level <= 1 ? 0 : 1000 * (1 << (level - 1));

/// The level a player with [totalXp] has reached.
int levelForXp(int totalXp) {
  var level = 1;
  while (level < maxLevel && totalXp >= xpForLevel(level + 1)) {
    level++;
  }
  return level;
}

/// Where a player stands inside their current level.
class LevelProgress {
  const LevelProgress({
    required this.level,
    required this.xpIntoLevel,
    required this.xpForNext,
  });

  final int level;

  /// XP earned since this level started.
  final int xpIntoLevel;

  /// XP this level needs before the next one (0 at the top level).
  final int xpForNext;

  /// 0.0 to 1.0, for a progress bar.
  double get fraction =>
      xpForNext <= 0 ? 1 : (xpIntoLevel / xpForNext).clamp(0.0, 1.0);
}

LevelProgress levelProgressFor(int totalXp) {
  final xp = totalXp < 0 ? 0 : totalXp;
  final level = levelForXp(xp);
  final start = xpForLevel(level);
  final needed = level >= maxLevel ? 0 : xpForLevel(level + 1) - start;
  return LevelProgress(
    level: level,
    xpIntoLevel: xp - start,
    xpForNext: needed,
  );
}
