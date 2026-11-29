import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../../progress/domain/levels.dart';

/// The top bar of a game menu: a level ring with an XP ring around it, an XP
/// bar, and chips for the streak and total XP.
class GameHud extends ConsumerWidget {
  const GameHud({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(playerProfileProvider).value;
    final p = levelProgressFor(profile?.totalXp ?? 0);

    return Row(
      children: [
        SizedBox(
          width: 62,
          height: 62,
          child: Stack(
            alignment: Alignment.center,
            children: [
              SizedBox(
                width: 62,
                height: 62,
                child: CircularProgressIndicator(
                  value: p.fraction,
                  strokeWidth: 6,
                  backgroundColor: Colors.white.withValues(alpha: 0.7),
                  valueColor: const AlwaysStoppedAnimation(GameColors.yellow),
                ),
              ),
              Container(
                width: 46,
                height: 46,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  color: GameTone.purple.face,
                  border: Border.all(color: Colors.white, width: 3),
                  boxShadow: [
                    BoxShadow(
                      color: GameTone.purple.edge,
                      offset: const Offset(0, 3),
                    ),
                  ],
                ),
                child: Text(
                  '${p.level}',
                  style: const TextStyle(
                    fontFamily: gameMono,
                    fontSize: 20,
                    fontWeight: FontWeight.w900,
                    color: Colors.white,
                  ),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Container(
            height: 20,
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.7),
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: Colors.white, width: 3),
            ),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(7),
              child: LinearProgressIndicator(
                value: p.fraction,
                backgroundColor: Colors.transparent,
                valueColor: const AlwaysStoppedAnimation(GameColors.yellow),
              ),
            ),
          ),
        ),
        const SizedBox(width: 10),
        _Chip(
          icon: Icons.local_fire_department_rounded,
          text: '${profile?.currentStreak ?? 0}',
          color: GameTone.orange.face,
        ),
        const SizedBox(width: 6),
        _Chip(
          icon: Icons.bolt_rounded,
          text: '${profile?.totalXp ?? 0}',
          color: GameColors.yellowEdge,
        ),
      ],
    );
  }
}

class _Chip extends StatelessWidget {
  const _Chip({required this.icon, required this.text, required this.color});

  final IconData icon;
  final String text;
  final Color color;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
    decoration: BoxDecoration(
      color: Colors.white.withValues(alpha: 0.92),
      borderRadius: BorderRadius.circular(999),
      boxShadow: const [
        BoxShadow(color: Color(0x22000000), offset: Offset(0, 2)),
      ],
    ),
    child: Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 16, color: color),
        const SizedBox(width: 2),
        Text(
          text,
          style: const TextStyle(
            fontFamily: gameMono,
            fontSize: 12,
            fontWeight: FontWeight.w900,
            color: GameColors.ink,
          ),
        ),
      ],
    ),
  );
}
