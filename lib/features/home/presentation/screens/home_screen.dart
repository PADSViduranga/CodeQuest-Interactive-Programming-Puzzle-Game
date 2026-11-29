import '../../../../core/widgets/splash_overlay.dart';

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../auth/presentation/providers/auth_provider.dart';
import '../../../auth/presentation/providers/guest_timer_provider.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../../world_map/domain/stage.dart';
import '../../../world_map/presentation/widgets/world_map_view.dart';

class HomeScreen extends ConsumerWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final user = ref.watch(authStateProvider).value;
    final profile = ref.watch(playerProfileProvider).value;
    final timer = ref.watch(guestTimerProvider);
    final xp = profile?.totalXp ?? 0;
    final name = profile?.displayName ?? user?.displayName ?? 'Player';
    final left = timer.remaining;
    final mm = left.inMinutes;
    final ss = (left.inSeconds % 60).toString().padLeft(2, '0');

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(20, 12, 20, 0),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Tooltip(
                      message: 'Home',
                      child: Material(
                        color: GameColors.yellow,
                        shape: const CircleBorder(
                          side: BorderSide(color: Colors.white, width: 3),
                        ),
                        child: InkWell(
                          customBorder: const CircleBorder(),
                          onTap: () => runWithSplash(
                            context,
                            SplashKind.home,
                            () => context.go(AppRoutes.start),
                          ),
                          child: const SizedBox(
                            width: 46,
                            height: 46,
                            child: Icon(
                              Icons.home_rounded,
                              color: GameColors.ink,
                            ),
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            'Hi $name',
                            style: const TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w700,
                              color: GameColors.ink,
                            ),
                          ),
                          Text(
                            '${_pretty(profile?.selectedLanguage)} · ${_pretty(profile?.selectedLevel)}',
                            style: const TextStyle(
                              fontSize: 19,
                              fontWeight: FontWeight.w900,
                              color: GameColors.ink,
                            ),
                          ),
                        ],
                      ),
                    ),
                    IconButton(
                      tooltip: 'Mini-games',
                      onPressed: () => runWithSplash(
                        context,
                        SplashKind.minigames,
                        () => context.push('/minigames'),
                      ),
                      icon: const Icon(Icons.sports_esports_rounded),
                      color: GameColors.ink,
                    ),
                    _Chip(
                      icon: Icons.local_fire_department_rounded,
                      text: '${profile?.currentStreak ?? 0}',
                      color: const Color(0xFFE8590C),
                    ),
                    const SizedBox(width: 8),
                    _Chip(
                      icon: Icons.bolt_rounded,
                      text: '$xp',
                      color: GameColors.yellowEdge,
                    ),
                  ],
                ),
                if (timer.isGuest)
                  Padding(
                    padding: const EdgeInsets.only(top: 8),
                    child: _Chip(
                      icon: Icons.timer_outlined,
                      text: 'Guest time left $mm:$ss',
                      color: const Color(0xFF0B76A8),
                    ),
                  ),
                const SizedBox(height: 16),
                Text(
                  sampleWorldTitle.toUpperCase(),
                  style: const TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.w800,
                    letterSpacing: 1.2,
                    color: GameColors.ink,
                  ),
                ),
                Expanded(child: WorldMapView(totalXp: xp)),
              ],
            ),
          ),
        ),
      ),
    );
  }

  String _pretty(String? id) {
    if (id == null || id.isEmpty) return '-';
    const special = {'html_css': 'HTML/CSS', 'cpp': 'C++', 'sql': 'SQL'};
    return special[id] ?? id[0].toUpperCase() + id.substring(1);
  }
}

class _Chip extends StatelessWidget {
  const _Chip({required this.icon, required this.text, required this.color});

  final IconData icon;
  final String text;
  final Color color;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
    decoration: BoxDecoration(
      color: Colors.white.withValues(alpha: 0.9),
      borderRadius: BorderRadius.circular(999),
      border: Border.all(color: color.withValues(alpha: 0.6), width: 2),
    ),
    child: Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 14, color: color),
        const SizedBox(width: 4),
        Text(
          text,
          style: const TextStyle(
            fontSize: 12,
            fontWeight: FontWeight.w800,
            color: GameColors.ink,
          ),
        ),
      ],
    ),
  );
}
