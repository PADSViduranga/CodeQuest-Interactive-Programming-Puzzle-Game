import 'package:flutter/foundation.dart';

import '../features/progress/domain/levels.dart';

/// Mini-game header state. XP comes from the server-owned profile through
/// [sync]; the level and the bar are worked out from that XP, so they always
/// agree. Only coins and completed games are tracked locally.
class PlayerProgress extends ChangeNotifier {
  PlayerProgress._();

  static final PlayerProgress instance = PlayerProgress._();

  int level = 1;

  /// XP earned inside the current level.
  int xp = 0;

  /// XP the current level needs before the next one.
  int xpForNext = xpForLevel(2);

  int coins = 0;
  final Set<String> completedGames = {};

  double get levelProgress => xpForNext <= 0 ? 1 : xp / xpForNext;

  /// [serverLevel] is kept so existing callers still compile; the level is
  /// worked out from [totalXp] with the same rule the server uses.
  void sync(int totalXp, int serverLevel) {
    final p = levelProgressFor(totalXp);
    level = p.level;
    xp = p.xpIntoLevel;
    xpForNext = p.xpForNext;
    notifyListeners();
  }

  void recordWin(String gameId, int reward) {
    coins += reward ~/ 10;
    completedGames.add(gameId);
    notifyListeners();
  }
}
