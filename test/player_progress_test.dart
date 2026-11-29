import 'package:codequest/services/player_progress.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('level and bar follow the doubling levels', () {
    final p = PlayerProgress.instance;
    p.sync(3000, 1);
    expect(p.level, 2);
    expect(p.xp, 1000);
    expect(p.xpForNext, 2000);
    expect(p.levelProgress, 0.5);
  });

  test('a new player starts level 1 with an empty bar', () {
    final p = PlayerProgress.instance;
    p.sync(0, 1);
    expect(p.level, 1);
    expect(p.xp, 0);
    expect(p.xpForNext, 2000);
    expect(p.levelProgress, 0);
  });

  test('a win adds coins and leaves XP alone', () {
    final p = PlayerProgress.instance;
    p.sync(150, 1);
    final coins = p.coins;
    p.recordWin('predict_output', 50);
    expect(p.coins, coins + 5);
    expect(p.xp, 150);
    expect(p.completedGames, contains('predict_output'));
  });
}
