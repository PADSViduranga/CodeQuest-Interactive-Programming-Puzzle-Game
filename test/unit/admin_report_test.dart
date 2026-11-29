import 'package:codequest/features/admin/domain/admin_report.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('parses the server report', () {
    final r = AdminReport.fromMap(<Object?, Object?>{
      'generatedDay': '2026-11-28',
      'truncated': false,
      'players': <Object?, Object?>{
        'total': 12,
        'guests': 3,
        'registered': 9,
        'activeToday': 5,
        'activeLast7Days': 9,
      },
      'xp': <Object?, Object?>{
        'total': 4200,
        'average': 350,
        'highestLevel': 3,
        'byDay': [
          <Object?, Object?>{'day': '2026-11-27', 'xp': 40},
          <Object?, Object?>{'day': '2026-11-28', 'xp': 120},
        ],
      },
      'accuracy': [
        <Object?, Object?>{
          'type': 'typing',
          'attempts': 10,
          'correct': 9,
          'percent': 90,
        },
      ],
      'badges': [
        <Object?, Object?>{'id': 'first_win', 'count': 7},
      ],
      'achievements': [
        <Object?, Object?>{'id': 'puzzle_10', 'count': 4},
      ],
    });
    expect(r.total, 12);
    expect(r.guests, 3);
    expect(r.activeLast7Days, 9);
    expect(r.totalXp, 4200);
    expect(r.xpByDay.map((d) => d.xp), [40, 120]);
    expect(r.accuracy.single.percent, 90);
    expect(r.badges.single.id, 'first_win');
    expect(r.achievements.single.count, 4);
  });

  test('a missing or odd report becomes zeros', () {
    final r = AdminReport.fromMap(const {'players': 'bad', 'badges': 7});
    expect(r.total, 0);
    expect(r.totalXp, 0);
    expect(r.xpByDay, isEmpty);
    expect(r.accuracy, isEmpty);
    expect(r.badges, isEmpty);
    expect(r.truncated, isFalse);
  });

  test('ids get a readable name', () {
    expect(prettyId('first_win'), 'First win');
    expect(prettyId('puzzle_10'), 'Puzzle 10');
  });
}
