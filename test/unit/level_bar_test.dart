import 'package:codequest/core/theme/app_theme.dart';
import 'package:codequest/features/progress/presentation/widgets/level_bar.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

Widget host(int xp) => MaterialApp(
  theme: AppTheme.dark,
  home: Scaffold(body: LevelBar(totalXp: xp)),
);

void main() {
  testWidgets('a new player is at the start of level 1', (tester) async {
    await tester.pumpWidget(host(0));
    expect(find.text('LEVEL 1'), findsOneWidget);
    expect(find.text('0 / 2,000 XP'), findsOneWidget);
  });

  testWidgets('XP is shown inside the current level', (tester) async {
    await tester.pumpWidget(host(3000));
    expect(find.text('LEVEL 2'), findsOneWidget);
    expect(find.text('1,000 / 2,000 XP'), findsOneWidget);
  });
}
