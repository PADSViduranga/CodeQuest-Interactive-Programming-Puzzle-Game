import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/game_scene.dart';
import '../../../../core/widgets/splash_overlay.dart';
import '../../../auth/presentation/widgets/guest_time_limit_guard.dart';
import '../../../profile/presentation/widgets/profile_sync.dart';

/// Frame around the five main tabs. The guest timer and profile sync
/// run here once, for every tab.
class MainShell extends StatelessWidget {
  const MainShell({super.key, required this.navigationShell});

  final StatefulNavigationShell navigationShell;

  @override
  Widget build(BuildContext context) {
    return ProfileSync(
      child: GuestTimeLimitGuard(
        child: Scaffold(
          body: navigationShell,
          bottomNavigationBar: NavigationBarTheme(
            data: NavigationBarThemeData(
              backgroundColor: GameColors.yellow,
              indicatorColor: Colors.white,
              surfaceTintColor: Colors.transparent,
              iconTheme: WidgetStateProperty.resolveWith(
                (states) => IconThemeData(
                  color: states.contains(WidgetState.selected)
                      ? GameColors.ink
                      : GameColors.ink.withValues(alpha: 0.65),
                ),
              ),
              labelTextStyle: WidgetStateProperty.resolveWith(
                (states) => TextStyle(
                  fontSize: 12,
                  fontWeight: FontWeight.w800,
                  color: states.contains(WidgetState.selected)
                      ? GameColors.ink
                      : GameColors.ink.withValues(alpha: 0.65),
                ),
              ),
            ),
            child: NavigationBar(
              selectedIndex: navigationShell.currentIndex,
              onDestinationSelected: (i) {
                void go() => navigationShell.goBranch(
                  i,
                  initialLocation: i == navigationShell.currentIndex,
                );
                if (i == navigationShell.currentIndex) {
                  go();
                  return;
                }
                const kinds = [
                  SplashKind.map,
                  SplashKind.daily,
                  SplashKind.ranks,
                  SplashKind.progress,
                  SplashKind.profile,
                ];
                runWithSplash(context, kinds[i], go);
              },
              destinations: const [
                NavigationDestination(
                  icon: Icon(Icons.map_outlined),
                  selectedIcon: Icon(Icons.map),
                  label: 'Map',
                ),
                NavigationDestination(
                  icon: Icon(Icons.calendar_today_outlined),
                  selectedIcon: Icon(Icons.calendar_today),
                  label: 'Daily',
                ),
                NavigationDestination(
                  icon: Icon(Icons.emoji_events_outlined),
                  selectedIcon: Icon(Icons.emoji_events),
                  label: 'Ranks',
                ),
                NavigationDestination(
                  icon: Icon(Icons.bar_chart_outlined),
                  selectedIcon: Icon(Icons.bar_chart),
                  label: 'Progress',
                ),
                NavigationDestination(
                  icon: Icon(Icons.person_outline),
                  selectedIcon: Icon(Icons.person),
                  label: 'Profile',
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
