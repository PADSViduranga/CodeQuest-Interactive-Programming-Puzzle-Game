import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_panels.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../domain/achievement_catalog.dart';

/// Every achievement with the player's progress toward it.
class AchievementsScreen extends ConsumerWidget {
  const AchievementsScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(playerProfileProvider).value;
    final stats = profile?.stats ?? const <String, int>{};
    final owned = profile?.achievements ?? const <String>[];
    final done = achievementCatalog.where((a) => owned.contains(a.id)).length;

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
            children: [
              Row(
                children: [
                  Material(
                    color: GameColors.yellow,
                    shape: const CircleBorder(),
                    child: InkWell(
                      customBorder: const CircleBorder(),
                      onTap: () => context.pop(),
                      child: const SizedBox(
                        width: 44,
                        height: 44,
                        child: Icon(
                          Icons.arrow_back_rounded,
                          color: GameColors.ink,
                        ),
                      ),
                    ),
                  ),
                  const Expanded(
                    child: GameRibbon('Achievements', tone: GameTone.orange),
                  ),
                  const SizedBox(width: 44),
                ],
              ),
              const SizedBox(height: 20),
              Center(
                child: GamePill(
                  'ACHIEVEMENTS  $done / ${achievementCatalog.length}',
                ),
              ),
              const SizedBox(height: 16),
              for (final a in achievementCatalog)
                _AchievementTile(
                  info: a,
                  value: stats[a.stat] ?? 0,
                  unlocked: owned.contains(a.id),
                ),
              const SizedBox(height: 120),
            ],
          ),
        ),
      ),
    );
  }
}

class _AchievementTile extends StatelessWidget {
  const _AchievementTile({
    required this.info,
    required this.value,
    required this.unlocked,
  });

  final AchievementInfo info;
  final int value;
  final bool unlocked;

  @override
  Widget build(BuildContext context) {
    final shown = value > info.target ? info.target : value;
    final tone = unlocked ? GameTone.yellow : GameTone.grey;
    return Container(
      margin: const EdgeInsets.only(bottom: 14),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Colors.white.withValues(alpha: 0.92),
        borderRadius: BorderRadius.circular(18),
        boxShadow: const [
          BoxShadow(color: Color(0x22000000), offset: Offset(0, 4)),
        ],
      ),
      child: Row(
        children: [
          Container(
            width: 54,
            height: 54,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: tone.face,
              border: Border.all(color: Colors.white, width: 3),
              boxShadow: [
                BoxShadow(color: tone.edge, offset: const Offset(0, 4)),
              ],
            ),
            child: Icon(
              info.icon,
              size: 28,
              color: unlocked ? GameColors.ink : Colors.white,
            ),
          ),
          const SizedBox(width: 14),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text(
                        info.name,
                        style: const TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.w900,
                          color: GameColors.ink,
                        ),
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 8,
                        vertical: 2,
                      ),
                      decoration: BoxDecoration(
                        color: unlocked
                            ? GameTone.green.face
                            : GameColors.yellow,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Text(
                        unlocked ? 'Unlocked' : '+${info.rewardXp} XP',
                        style: TextStyle(
                          fontFamily: gameMono,
                          fontSize: 12,
                          fontWeight: FontWeight.w900,
                          color: unlocked ? Colors.white : GameColors.ink,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 2),
                Text(
                  info.description,
                  style: const TextStyle(
                    fontSize: 12,
                    fontWeight: FontWeight.w600,
                    color: GameColors.ink,
                  ),
                ),
                const SizedBox(height: 10),
                ClipRRect(
                  borderRadius: BorderRadius.circular(8),
                  child: LinearProgressIndicator(
                    value: shown / info.target,
                    minHeight: 10,
                    backgroundColor: const Color(0xFFD8E4F0),
                    color: unlocked ? GameTone.green.face : GameTone.blue.face,
                  ),
                ),
                const SizedBox(height: 4),
                Text(
                  '$shown / ${info.target}',
                  style: const TextStyle(
                    fontFamily: gameMono,
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                    color: GameColors.ink,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
