import 'package:codequest/features/profile/domain/player_profile.dart';
import 'package:codequest/features/progress/domain/weekly_xp.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  // Saturday 28 November 2026.
  final now = DateTime.utc(2026, 11, 28, 10);

  test('seven bars end today, oldest first', () {
    final bars = weekBars(const {}, now);
    expect(bars.length, 7);
    expect(bars.first.key, '2026-11-22');
    expect(bars.last.key, '2026-11-28');
    expect(bars.last.isToday, isTrue);
    expect(bars.where((b) => b.isToday).length, 1);
    expect(bars.map((b) => b.label).join(), 'SMTWTFS');
  });

  test('XP is read from the matching day', () {
    final bars = weekBars({'2026-11-28': 100, '2026-11-26': 40}, now);
    expect(bars[6].xp, 100);
    expect(bars[4].xp, 40);
    expect(bars.where((b) => b.xp == 0).length, 5);
  });

  test('days older than a week are ignored', () {
    final bars = weekBars({'2026-11-20': 999}, now);
    expect(bars.fold<int>(0, (s, b) => s + b.xp), 0);
  });

  test('the day is the UTC day, not the local one', () {
    // 23:30 on the 28th in UTC-5 is already the 29th in UTC.
    final late = DateTime.parse('2026-11-28T23:30:00-05:00');
    expect(weekBars(const {}, late).last.key, '2026-11-29');
  });

  test('the profile reads dailyXp and skips bad entries', () {
    final p = PlayerProfile.fromMap('u', {
      'dailyXp': {'2026-11-28': 100, '2026-11-27': 'bad'},
    });
    expect(p.dailyXp, {'2026-11-28': 100});
    expect(PlayerProfile.fromMap('u', {}).dailyXp, isEmpty);
  });
}
