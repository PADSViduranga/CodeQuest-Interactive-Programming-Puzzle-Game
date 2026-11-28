import 'package:cloud_functions/cloud_functions.dart';
import 'package:flutter/foundation.dart';

import '../features/progress/domain/levels.dart';
import '../features/rewards/domain/earned_achievement.dart';
import '../features/rewards/domain/earned_badge.dart';

/// Asks the server to award XP for a won mini-game and returns a short
/// message describing what happened. Never throws.
class MiniGameRewards {
  const MiniGameRewards._();

  static Future<String> award(String gameId) async {
    try {
      final result = await FirebaseFunctions.instance
          .httpsCallable('awardMiniGameXp')
          .call({'gameId': gameId});
      return describe(Map<String, dynamic>.from(result.data as Map));
    } catch (e) {
      debugPrint('mini-game reward skipped: $e');
      final text = e.toString();
      return 'XP not saved: ${text.length > 120 ? text.substring(0, 120) : text}';
    }
  }

  /// Turns the server's answer into the message shown after a win.
  static String describe(Map<String, dynamic> data) {
    final xp = (data['xpAwarded'] as num?)?.toInt() ?? 0;
    var message = xp > 0
        ? '+$xp XP saved to your profile'
        : 'Already earned today, no extra XP';

    final badges = parseEarnedBadges(data['newBadges']);
    if (badges.isNotEmpty) {
      message += ' · Badge unlocked: ${badges.map((b) => b.name).join(', ')}';
    }
    final achievements = parseEarnedAchievements(data['newAchievements']);
    if (achievements.isNotEmpty) {
      final names = achievements
          .map((a) => '${a.name} (+${a.rewardXp} XP)')
          .join(', ');
      message += ' · Achievement unlocked: $names';
    }

    // Did this win cross into a new level?
    final bonus = (data['achievementXp'] as num?)?.toInt() ?? 0;
    final total = (data['totalXp'] as num?)?.toInt() ?? 0;
    final level = (data['level'] as num?)?.toInt() ?? 1;
    if (xp > 0 && levelForXp(total - xp - bonus) < level) {
      message += ' · Level up! You are now level $level';
    }
    return message;
  }
}
