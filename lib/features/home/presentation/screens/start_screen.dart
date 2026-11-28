import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../../profile/presentation/widgets/avatar_circle.dart';
import '../../../progress/presentation/widgets/level_bar.dart';

/// The page after login: a Play button that leads to language selection, and
/// shortcuts to the player's profile, the rankings and their progress.
class StartScreen extends ConsumerWidget {
  const StartScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(playerProfileProvider).value;

    return Scaffold(
      body: SafeArea(
        child: Center(
          child: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 520),
            child: ListView(
              padding: const EdgeInsets.fromLTRB(20, 24, 20, 24),
              children: [
                Row(
                  children: [
                    AvatarCircle(
                      avatarId: profile?.avatarId ?? 'mito_1',
                      size: 56,
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Hi, ${profile?.displayName ?? 'Player'}',
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: const TextStyle(
                              fontSize: 22,
                              fontWeight: FontWeight.w800,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            'Level ${profile?.level ?? 1} · '
                            '${profile?.currentStreak ?? 0}-day streak',
                            style: TextStyle(
                              fontSize: 13,
                              color: AppColors.textSecondary,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                LevelBar(totalXp: profile?.totalXp ?? 0),
                const SizedBox(height: 28),
                SizedBox(
                  height: 68,
                  child: FilledButton.icon(
                    onPressed: () => context.go(AppRoutes.chooseLanguage),
                    icon: const Icon(Icons.play_arrow_rounded, size: 34),
                    label: const Text(
                      'PLAY',
                      style: TextStyle(
                        fontSize: 22,
                        fontWeight: FontWeight.w900,
                        letterSpacing: 2,
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 8),
                Center(
                  child: Text(
                    'Pick a language and start your next run',
                    style: TextStyle(color: AppColors.textMuted, fontSize: 12),
                  ),
                ),
                const SizedBox(height: 28),
                Card(
                  child: ListTile(
                    leading: Icon(
                      Icons.person_outline,
                      color: AppColors.primaryLight,
                    ),
                    title: const Text('Profile'),
                    subtitle: const Text('See your profile and badges'),
                    trailing: const Icon(Icons.chevron_right),
                    onTap: () => context.go(AppRoutes.profile),
                  ),
                ),
                Card(
                  child: ListTile(
                    leading: Icon(
                      Icons.emoji_events_outlined,
                      color: AppColors.pink,
                    ),
                    title: const Text('Rankings'),
                    subtitle: const Text('See the top players'),
                    trailing: const Icon(Icons.chevron_right),
                    onTap: () => context.go(AppRoutes.leaderboard),
                  ),
                ),
                Card(
                  child: ListTile(
                    leading: Icon(Icons.bar_chart, color: AppColors.cyan),
                    title: const Text('Progress'),
                    subtitle: const Text('Your analytics and accuracy'),
                    trailing: const Icon(Icons.chevron_right),
                    onTap: () => context.go(AppRoutes.progress),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
