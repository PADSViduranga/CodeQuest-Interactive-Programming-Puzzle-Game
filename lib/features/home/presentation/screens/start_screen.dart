import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../../profile/presentation/widgets/avatar_circle.dart';

/// The page after login, styled like Farm Flip: sky and hills, a big title, a
/// chunky yellow Play button and yellow tiles for profile, rankings, progress.
class StartScreen extends ConsumerWidget {
  const StartScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(playerProfileProvider).value;

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 520),
              child: ListView(
                padding: const EdgeInsets.fromLTRB(20, 16, 20, 24),
                children: [
                  Container(
                    padding: const EdgeInsets.all(10),
                    decoration: BoxDecoration(
                      color: Colors.white.withValues(alpha: 0.85),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Row(
                      children: [
                        AvatarCircle(
                          avatarId: profile?.avatarId ?? 'mito_1',
                          size: 46,
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'Hi, ${profile?.displayName ?? 'Player'}',
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: const TextStyle(
                                  color: GameColors.ink,
                                  fontSize: 18,
                                  fontWeight: FontWeight.w900,
                                ),
                              ),
                              Text(
                                'Level ${profile?.level ?? 1} · '
                                '${profile?.currentStreak ?? 0}-day streak',
                                style: const TextStyle(
                                  color: GameColors.ink,
                                  fontSize: 12,
                                  fontWeight: FontWeight.w600,
                                ),
                              ),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 36),
                  const _Title('CODEQUEST'),
                  const SizedBox(height: 10),
                  const Text(
                    'Solve puzzles.\nLearn to code!',
                    textAlign: TextAlign.center,
                    style: TextStyle(
                      color: GameColors.ink,
                      fontSize: 15,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 32),
                  ChunkyButton(
                    label: 'PLAY',
                    large: true,
                    faceColor: GameColors.yellow,
                    edgeColor: GameColors.yellowEdge,
                    labelColor: GameColors.ink,
                    onPressed: () => context.go(AppRoutes.chooseLanguage),
                  ),
                  const SizedBox(height: 28),
                  Row(
                    children: [
                      Expanded(
                        child: _Tile(
                          icon: Icons.person_rounded,
                          label: 'Profile',
                          onTap: () => context.go(AppRoutes.profile),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: _Tile(
                          icon: Icons.emoji_events_rounded,
                          label: 'Rankings',
                          onTap: () => context.go(AppRoutes.leaderboard),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: _Tile(
                          icon: Icons.bar_chart_rounded,
                          label: 'Progress',
                          onTap: () => context.go(AppRoutes.progress),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 150),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// Big yellow title with a dark outline, like the Farm Flip logo.
class _Title extends StatelessWidget {
  const _Title(this.text);

  final String text;

  @override
  Widget build(BuildContext context) {
    TextStyle style({Paint? stroke, Color? color}) => TextStyle(
      fontSize: 46,
      fontWeight: FontWeight.w900,
      letterSpacing: 2,
      color: stroke == null ? color : null,
      foreground: stroke,
    );

    return FittedBox(
      fit: BoxFit.scaleDown,
      child: Stack(
        children: [
          Text(
            text,
            style: style(
              stroke: Paint()
                ..style = PaintingStyle.stroke
                ..strokeWidth = 9
                ..strokeJoin = StrokeJoin.round
                ..color = GameColors.titleOutline,
            ),
          ),
          Text(text, style: style(color: GameColors.title)),
        ],
      ),
    );
  }
}

class _Tile extends StatelessWidget {
  const _Tile({required this.icon, required this.label, required this.onTap});

  final IconData icon;
  final String label;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Material(
      type: MaterialType.transparency,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(16),
        child: Ink(
          decoration: BoxDecoration(
            color: GameColors.yellow,
            borderRadius: BorderRadius.circular(16),
            boxShadow: const [
              BoxShadow(color: GameColors.yellowEdge, offset: Offset(0, 5)),
            ],
          ),
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 16),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(icon, color: GameColors.cream, size: 38),
                const SizedBox(height: 8),
                Text(
                  label,
                  style: const TextStyle(
                    color: GameColors.ink,
                    fontSize: 13,
                    fontWeight: FontWeight.w900,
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
