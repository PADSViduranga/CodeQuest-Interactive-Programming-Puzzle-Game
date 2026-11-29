import 'package:codequest/features/progress/domain/levels.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('XP needed for each level doubles', () {
    expect(xpForLevel(1), 0);
    expect(xpForLevel(2), 2000);
    expect(xpForLevel(3), 4000);
    expect(xpForLevel(4), 8000);
    expect(xpForLevel(5), 16000);
  });

  test('levels start exactly at their threshold', () {
    expect(levelForXp(0), 1);
    expect(levelForXp(1999), 1);
    expect(levelForXp(2000), 2);
    expect(levelForXp(3999), 2);
    expect(levelForXp(4000), 3);
    expect(levelForXp(7999), 3);
    expect(levelForXp(8000), 4);
  });

  test('progress inside a level', () {
    final p = levelProgressFor(3000);
    expect(p.level, 2);
    expect(p.xpIntoLevel, 1000);
    expect(p.xpForNext, 2000);
    expect(p.fraction, 0.5);
  });

  test('a new player is at the start of level 1', () {
    final p = levelProgressFor(0);
    expect(p.level, 1);
    expect(p.xpIntoLevel, 0);
    expect(p.xpForNext, 2000);
    expect(p.fraction, 0);
  });

  test('negative XP is treated as zero', () {
    expect(levelProgressFor(-10).level, 1);
    expect(levelProgressFor(-10).xpIntoLevel, 0);
  });

  test('the top level has a full bar and no next level', () {
    final p = levelProgressFor(xpForLevel(maxLevel) + 5);
    expect(p.level, maxLevel);
    expect(p.xpForNext, 0);
    expect(p.fraction, 1);
  });
}
