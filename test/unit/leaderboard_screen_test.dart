import 'package:codequest/core/theme/app_theme.dart';
import 'package:codequest/features/leaderboard/domain/leaderboard_entry.dart';
import 'package:codequest/features/leaderboard/presentation/providers/leaderboard_provider.dart';
import 'package:codequest/features/leaderboard/presentation/screens/leaderboard_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

LeaderboardEntry p(String uid, String name, int xp) =>
    LeaderboardEntry(uid: uid, name: name, xp: xp, level: 1);

Widget host(List<LeaderboardEntry> entries, {String? uid}) => ProviderScope(
  overrides: [
    leaderboardProvider.overrideWith((ref) => Stream.value(entries)),
    currentUidProvider.overrideWithValue(uid),
  ],
  child: MaterialApp(theme: AppTheme.dark, home: const LeaderboardScreen()),
);

void main() {
  testWidgets('shows the podium and rows, and marks you', (tester) async {
    await tester.pumpWidget(
      host([
        p('a', 'Alice', 500),
        p('b', 'Bob', 400),
        p('c', 'Cara', 300),
        p('d', 'Dana', 200),
      ], uid: 'b'),
    );
    await tester.pumpAndSettle();

    expect(find.text('Alice'), findsOneWidget);
    expect(find.text('Bob (you)'), findsOneWidget);
    expect(find.text('Cara'), findsOneWidget);
    expect(find.text('Dana'), findsOneWidget);
    expect(find.text('500 XP'), findsOneWidget);
    expect(find.textContaining('not on the board'), findsNothing);
  });

  testWidgets('fewer than three players are plain rows', (tester) async {
    await tester.pumpWidget(
      host([p('a', 'Alice', 500), p('b', 'Bob', 400)], uid: 'a'),
    );
    await tester.pumpAndSettle();

    expect(find.text('Alice (you)'), findsOneWidget);
    expect(find.text('Bob'), findsOneWidget);
    expect(find.text('500'), findsOneWidget);
  });

  testWidgets('says so when you are not on the board', (tester) async {
    await tester.pumpWidget(host([p('a', 'Alice', 500)], uid: 'zzz'));
    await tester.pumpAndSettle();

    expect(find.textContaining('not on the board'), findsOneWidget);
  });

  testWidgets('an empty board shows a friendly message', (tester) async {
    await tester.pumpWidget(host(const [], uid: 'a'));
    await tester.pumpAndSettle();

    expect(find.textContaining('No players yet'), findsOneWidget);
  });
}
