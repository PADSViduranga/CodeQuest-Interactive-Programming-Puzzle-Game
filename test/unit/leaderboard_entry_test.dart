import 'package:codequest/features/leaderboard/domain/leaderboard_entry.dart';
import 'package:flutter_test/flutter_test.dart';

LeaderboardEntry e(String uid, String name, int xp) =>
    LeaderboardEntry(uid: uid, name: name, xp: xp, level: 1);

void main() {
  test('fromMap reads the public fields', () {
    final x = LeaderboardEntry.fromMap('u1', {
      'displayName': '  Mia ',
      'totalXp': 2100,
      'level': 2,
    });
    expect(x.uid, 'u1');
    expect(x.name, 'Mia');
    expect(x.xp, 2100);
    expect(x.level, 2);
  });

  test('fromMap falls back for missing or odd values', () {
    final x = LeaderboardEntry.fromMap('u2', {'displayName': 7});
    expect(x.name, 'Player');
    expect(x.xp, 0);
    expect(x.level, 1);
  });

  test('rankEntries puts the highest XP first', () {
    final r = rankEntries([e('a', 'A', 10), e('b', 'B', 30), e('c', 'C', 20)]);
    expect(r.map((x) => x.uid), ['b', 'c', 'a']);
  });

  test('equal XP is ordered by name', () {
    final r = rankEntries([e('1', 'zed', 50), e('2', 'Amy', 50)]);
    expect(r.map((x) => x.name), ['Amy', 'zed']);
  });
}
