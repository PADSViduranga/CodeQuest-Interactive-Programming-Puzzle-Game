import 'package:flutter/material.dart';

import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../domain/levels.dart';

/// The player's level and how far they are toward the next one. Made for a
/// white card: a yellow bar with a white edge, mono labels.
class LevelBar extends StatelessWidget {
  const LevelBar({super.key, required this.totalXp});

  final int totalXp;

  @override
  Widget build(BuildContext context) {
    final p = levelProgressFor(totalXp);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'LEVEL ${p.level}',
              style: TextStyle(
                fontFamily: gameMono,
                fontSize: 13,
                fontWeight: FontWeight.w900,
                letterSpacing: 1.4,
                color: GameTone.purple.edge,
              ),
            ),
            Text(
              p.xpForNext == 0
                  ? 'Max level'
                  : '${groupThousands(p.xpIntoLevel)} / ${groupThousands(p.xpForNext)} XP',
              style: const TextStyle(
                fontFamily: gameMono,
                fontSize: 12,
                fontWeight: FontWeight.w800,
                color: GameColors.ink,
              ),
            ),
          ],
        ),
        const SizedBox(height: 8),
        ClipRRect(
          borderRadius: BorderRadius.circular(8),
          child: LinearProgressIndicator(
            value: p.fraction,
            minHeight: 14,
            backgroundColor: const Color(0xFFD8E4F0),
            color: GameColors.yellow,
          ),
        ),
      ],
    );
  }
}

/// 1000 -> "1,000".
String groupThousands(int n) =>
    n.toString().replaceAllMapped(RegExp(r'\B(?=(\d{3})+(?!\d))'), (_) => ',');
