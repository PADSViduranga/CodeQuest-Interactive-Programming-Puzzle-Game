import '../../../../core/widgets/splash_overlay.dart';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_panels.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../admin/presentation/providers/admin_provider.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../home/presentation/widgets/game_hud.dart';
import '../../../progress/presentation/widgets/level_bar.dart';
import '../../../rewards/domain/achievement_catalog.dart';
import '../../../rewards/presentation/widgets/badges_section.dart';
import '../providers/profile_provider.dart';
import '../widgets/avatar_circle.dart';

class ProfileScreen extends ConsumerWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authStateProvider).value;
    final profile = ref.watch(playerProfileProvider).value;
    final name = profile?.displayName ?? user?.displayName ?? 'Player';
    final isGuest = user?.isGuest ?? false;

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          bottom: false,
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
            children: [
              const GameHud(),
              const SizedBox(height: 18),
              const GameRibbon('Profile'),
              const SizedBox(height: 18),
              Center(
                child: Container(
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    border: Border.all(color: Colors.white, width: 4),
                    boxShadow: [
                      BoxShadow(
                        color: GameColors.yellow.withValues(alpha: 0.8),
                        blurRadius: 22,
                      ),
                    ],
                  ),
                  child: AvatarCircle(
                    avatarId: profile?.avatarId ?? 'mito_1',
                    size: 92,
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Text(
                name,
                textAlign: TextAlign.center,
                style: const TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.w900,
                  color: GameColors.ink,
                ),
              ),
              const SizedBox(height: 4),
              Text(
                isGuest ? 'Guest player' : '// ${user?.email ?? ''}',
                textAlign: TextAlign.center,
                style: const TextStyle(
                  fontFamily: gameMono,
                  fontSize: 13,
                  fontWeight: FontWeight.w700,
                  color: GameColors.ink,
                ),
              ),
              const SizedBox(height: 20),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                children: [
                  GameStatTile(label: 'Level', value: '${profile?.level ?? 1}'),
                  GameStatTile(
                    label: 'Total XP',
                    value: '${profile?.totalXp ?? 0}',
                  ),
                  GameStatTile(
                    label: 'Day streak',
                    value: '${profile?.currentStreak ?? 0}',
                  ),
                ],
              ),
              const SizedBox(height: 24),
              const GameRibbon('Next level', tone: GameTone.blue),
              const SizedBox(height: 14),
              GameCard(child: LevelBar(totalXp: profile?.totalXp ?? 0)),
              const SizedBox(height: 24),
              const GameRibbon('Badges', tone: GameTone.orange),
              const SizedBox(height: 14),
              GameCard(
                child: BadgesSection(earned: profile?.badges ?? const []),
              ),
              const SizedBox(height: 24),
              const GameRibbon('Menu', tone: GameTone.green),
              const SizedBox(height: 18),
              Wrap(
                alignment: WrapAlignment.center,
                spacing: 8,
                runSpacing: 20,
                children: [
                  GameIconButton(
                    icon: Icons.emoji_events_rounded,
                    label: 'Achievements',
                    caption:
                        '${profile?.achievements.length ?? 0} / ${achievementCatalog.length} unlocked',
                    tone: GameTone.orange,
                    onTap: () => runWithSplash(
                      context,
                      SplashKind.achievements,
                      () => context.push('/achievements'),
                    ),
                  ),
                  GameIconButton(
                    icon: Icons.edit_rounded,
                    label: 'Edit profile',
                    tone: GameTone.blue,
                    onTap: () => runWithSplash(
                      context,
                      SplashKind.editProfile,
                      () => context.push('/edit-profile'),
                    ),
                  ),
                  GameIconButton(
                    icon: Icons.settings_rounded,
                    label: 'Settings',
                    tone: GameTone.purple,
                    onTap: () => runWithSplash(
                      context,
                      SplashKind.settings,
                      () => context.push('/settings'),
                    ),
                  ),
                  Consumer(
                    builder: (context, ref, _) {
                      final isAdmin = ref
                          .watch(isAdminProvider)
                          .maybeWhen(data: (v) => v, orElse: () => false);
                      if (!isAdmin) return const SizedBox.shrink();
                      return GameIconButton(
                        icon: Icons.admin_panel_settings_rounded,
                        label: 'Admin dashboard',
                        caption: 'Totals across all players',
                        tone: GameTone.green,
                        onTap: () => context.push('/admin'),
                      );
                    },
                  ),
                  GameIconButton(
                    icon: Icons.logout_rounded,
                    label: 'Log out',
                    tone: GameTone.red,
                    onTap: () => runWithSplash(
                      context,
                      SplashKind.logout,
                      () => ref.read(authRepositoryProvider).signOut(),
                    ),
                  ),
                ],
              ),
              if (isGuest) ...[
                const SizedBox(height: 24),
                ChunkyButton(
                  label: 'Create an account to keep your progress',
                  faceColor: GameColors.yellow,
                  edgeColor: GameColors.yellowEdge,
                  labelColor: GameColors.ink,
                  onPressed: () => context.push('/register'),
                ),
              ],
              const SizedBox(height: 130),
            ],
          ),
        ),
      ),
    );
  }
}
