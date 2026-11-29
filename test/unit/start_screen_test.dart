import 'package:codequest/core/router/app_routes.dart';
import 'package:codequest/core/theme/app_theme.dart';
import 'package:codequest/features/home/presentation/screens/start_screen.dart';
import 'package:codequest/features/profile/domain/player_profile.dart';
import 'package:codequest/features/profile/presentation/providers/profile_provider.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:go_router/go_router.dart';

const _profile = PlayerProfile(
  uid: 'u1',
  displayName: 'Sachi',
  isGuest: false,
  avatarId: 'mito_1',
  totalXp: 2500,
  level: 2,
  currentStreak: 3,
);

Future<void> show(WidgetTester tester) async {
  await tester.binding.setSurfaceSize(const Size(800, 1400));
  addTearDown(() => tester.binding.setSurfaceSize(null));
  final router = GoRouter(
    initialLocation: AppRoutes.start,
    routes: [
      GoRoute(
        path: AppRoutes.start,
        builder: (_, _) => const StartScreen(),
      ),
      GoRoute(
        path: AppRoutes.getReady,
        builder: (_, _) => const Text('GET READY PAGE'),
      ),
      GoRoute(
        path: AppRoutes.opening,
        builder: (_, state) => Text(
          '${state.pathParameters['kind']!.toUpperCase()} OPENING PAGE',
        ),
      ),
    ],
  );
  await tester.pumpWidget(
    ProviderScope(
      overrides: [
        playerProfileProvider.overrideWith((ref) => Stream.value(_profile)),
      ],
      child: MaterialApp.router(theme: AppTheme.dark, routerConfig: router),
    ),
  );
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('shows who you are, Play and the three shortcuts', (
    tester,
  ) async {
    await show(tester);

    expect(find.text('Hi, Sachi'), findsOneWidget);
    expect(find.text('Level 2 · 3-day streak'), findsOneWidget);
    expect(find.text('PLAY'), findsOneWidget);
    expect(find.text('Profile'), findsOneWidget);
    expect(find.text('Rankings'), findsOneWidget);
    expect(find.text('Progress'), findsOneWidget);
  });

  testWidgets('Play opens the get-ready transition', (tester) async {
    await show(tester);

    await tester.tap(find.text('PLAY'));
    await tester.pumpAndSettle();

    expect(find.text('GET READY PAGE'), findsOneWidget);
  });

  for (final c in const [
    ('Profile', 'PROFILE OPENING PAGE'),
    ('Rankings', 'RANKINGS OPENING PAGE'),
    ('Progress', 'PROGRESS OPENING PAGE'),
  ]) {
    testWidgets('${c.$1} opens its transition', (tester) async {
      await show(tester);

      await tester.tap(find.text(c.$1));
      await tester.pumpAndSettle();

      expect(find.text(c.$2), findsOneWidget);
    });
  }
}
