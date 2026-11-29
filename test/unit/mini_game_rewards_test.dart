import 'package:codequest/services/mini_game_rewards.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('a plain win shows the XP', () {
    expect(
      MiniGameRewards.describe({'xpAwarded': 50, 'totalXp': 50, 'level': 1}),
      '+50 XP saved to your profile',
    );
  });

  test('an already-earned win says so', () {
    expect(
      MiniGameRewards.describe({'xpAwarded': 0, 'totalXp': 50, 'level': 1}),
      'Already earned today, no extra XP',
    );
  });

  test('crossing a level adds a level-up note', () {
    final msg = MiniGameRewards.describe({
      'xpAwarded': 50,
      'totalXp': 2000,
      'level': 2,
    });
    expect(msg, contains('Level up! You are now level 2'));
  });

  test('staying in the same level adds no level-up note', () {
    final msg = MiniGameRewards.describe({
      'xpAwarded': 50,
      'totalXp': 2050,
      'level': 2,
    });
    expect(msg, isNot(contains('Level up')));
  });

  test('badges and achievements are listed', () {
    final msg = MiniGameRewards.describe({
      'xpAwarded': 50,
      'totalXp': 600,
      'level': 1,
      'achievementXp': 100,
      'newBadges': [
        <Object?, Object?>{
          'id': 'first_win',
          'name': 'First Win',
          'description': 'd',
        },
      ],
      'newAchievements': [
        <Object?, Object?>{
          'id': 'minigames_10',
          'name': 'Arcade Fan',
          'description': 'd',
          'rewardXp': 100,
        },
      ],
    });
    expect(msg, contains('Badge unlocked: First Win'));
    expect(msg, contains('Achievement unlocked: Arcade Fan (+100 XP)'));
  });

  test('the achievement bonus does not count as a level-up by itself', () {
    // 1,900 XP before, +50 win +100 bonus = 2,050: level 1 -> 2 is a level-up.
    final up = MiniGameRewards.describe({
      'xpAwarded': 50,
      'totalXp': 2050,
      'level': 2,
      'achievementXp': 100,
    });
    expect(up, contains('Level up'));
    // 2,100 XP before, +50 +100 = 2,250: still level 2, no level-up.
    final same = MiniGameRewards.describe({
      'xpAwarded': 50,
      'totalXp': 2250,
      'level': 2,
      'achievementXp': 100,
    });
    expect(same, isNot(contains('Level up')));
  });
}
