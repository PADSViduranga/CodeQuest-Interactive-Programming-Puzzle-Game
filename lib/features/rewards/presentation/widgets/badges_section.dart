import 'package:flutter/material.dart';

import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../domain/badge_catalog.dart';

/// All badges in a grid: earned ones as colored round badges, the rest locked.
/// Made for a white card.
class BadgesSection extends StatelessWidget {
  const BadgesSection({super.key, required this.earned});

  /// Ids of the badges the player has earned.
  final List<String> earned;

  @override
  Widget build(BuildContext context) {
    final count = badgeCatalog.where((b) => earned.contains(b.id)).length;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'BADGES  $count / ${badgeCatalog.length}',
          style: const TextStyle(
            fontFamily: gameMono,
            fontSize: 12,
            fontWeight: FontWeight.w900,
            letterSpacing: 1.4,
            color: GameColors.ink,
          ),
        ),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          runSpacing: 14,
          children: [
            for (final b in badgeCatalog)
              _BadgeTile(info: b, unlocked: earned.contains(b.id)),
          ],
        ),
      ],
    );
  }
}

class _BadgeTile extends StatelessWidget {
  const _BadgeTile({required this.info, required this.unlocked});

  final BadgeInfo info;
  final bool unlocked;

  @override
  Widget build(BuildContext context) {
    final tone = unlocked ? GameTone.yellow : GameTone.grey;
    return Tooltip(
      message: info.description,
      triggerMode: TooltipTriggerMode.tap,
      child: SizedBox(
        width: 92,
        child: Column(
          children: [
            Container(
              width: 56,
              height: 56,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: tone.face,
                border: Border.all(color: Colors.white, width: 3),
                boxShadow: [
                  BoxShadow(color: tone.edge, offset: const Offset(0, 4)),
                ],
              ),
              child: Icon(
                unlocked ? info.icon : Icons.lock_outline_rounded,
                size: 28,
                color: unlocked ? GameColors.ink : Colors.white,
              ),
            ),
            const SizedBox(height: 6),
            Text(
              info.name,
              textAlign: TextAlign.center,
              maxLines: 2,
              style: TextStyle(
                fontSize: 11,
                fontWeight: FontWeight.w800,
                color: unlocked
                    ? GameColors.ink
                    : GameColors.ink.withValues(alpha: 0.55),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
