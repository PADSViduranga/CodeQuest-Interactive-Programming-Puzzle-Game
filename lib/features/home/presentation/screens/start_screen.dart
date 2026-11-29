import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_panels.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../../profile/presentation/widgets/avatar_circle.dart';
import '../widgets/game_hud.dart';

/// The page after login: the game HUD, the title, a big Play button that leads
/// to language selection, and round buttons for profile, rankings, progress.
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
                padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
                children: [
                  const GameHud(),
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
                        size: 84,
                      ),
                    ),
                  ),
                  const SizedBox(height: 10),
                  Text(
                    'Hi, ${profile?.displayName ?? 'Player'}',
                    textAlign: TextAlign.center,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: const TextStyle(
                      fontSize: 22,
                      fontWeight: FontWeight.w900,
                      color: GameColors.ink,
                    ),
                  ),
                  Text(
                    'Level ${profile?.level ?? 1} · '
                    '${profile?.currentStreak ?? 0}-day streak',
                    textAlign: TextAlign.center,
                    style: const TextStyle(
                      fontFamily: gameMono,
                      fontSize: 12,
                      fontWeight: FontWeight.w700,
                      color: GameColors.ink,
                    ),
                  ),
                  const SizedBox(height: 16),
                  const _Title('CODEQUEST'),
                  const SizedBox(height: 14),
                  const CodeSnippetCard(
                    fileName: 'quest.py',
                    typing: true,
                    lines: [
                      [
                        CodeSpan('def ', CodeColors.keyword),
                        CodeSpan('play', CodeColors.func),
                        CodeSpan('():', CodeColors.plain),
                      ],
                      [
                        CodeSpan('    print', CodeColors.func),
                        CodeSpan('(', CodeColors.plain),
                        CodeSpan('"Level up!"', CodeColors.string),
                        CodeSpan(')', CodeColors.plain),
                      ],
                    ],
                  ),
                  const SizedBox(height: 22),
                  ChunkyButton(
                    label: 'PLAY',
                    large: true,
                    faceColor: GameColors.yellow,
                    edgeColor: GameColors.yellowEdge,
                    labelColor: GameColors.ink,
                    onPressed: () => context.go(AppRoutes.getReady),
                  ),
                  const SizedBox(height: 26),
                  Wrap(
                    alignment: WrapAlignment.spaceEvenly,
                    runSpacing: 18,
                    children: [
                      GameIconButton(
                        icon: Icons.person_rounded,
                        label: 'Profile',
                        tone: GameTone.purple,
                        onTap: () =>
                            context.go(AppRoutes.openingPath('profile')),
                      ),
                      GameIconButton(
                        icon: Icons.emoji_events_rounded,
                        label: 'Rankings',
                        tone: GameTone.orange,
                        onTap: () =>
                            context.go(AppRoutes.openingPath('rankings')),
                      ),
                      GameIconButton(
                        icon: Icons.bar_chart_rounded,
                        label: 'Progress',
                        tone: GameTone.blue,
                        onTap: () =>
                            context.go(AppRoutes.openingPath('progress')),
                      ),
                    ],
                  ),
                  const SizedBox(height: 140),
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
