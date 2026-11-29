import 'package:codequest/core/theme/app_colors.dart';
import 'package:codequest/core/widgets/chunky_button.dart';
import 'package:codequest/core/widgets/code_snippet_card.dart';
import 'package:codequest/core/widgets/game_scene.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  tearDown(() => AppColors.isDark = true);
  codeCardTest();

  testWidgets('GameScene shows its child in dark and light mode', (
    tester,
  ) async {
    for (final dark in [true, false]) {
      AppColors.isDark = dark;
      await tester.pumpWidget(
        const MaterialApp(
          home: Scaffold(body: GameScene(child: Text('inside'))),
        ),
      );
      expect(find.text('inside'), findsOneWidget);
      expect(tester.takeException(), isNull);
    }
  });

  testWidgets('large ChunkyButton can be tapped', (tester) async {
    var taps = 0;
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: ChunkyButton(
            label: 'PLAY',
            large: true,
            onPressed: () => taps++,
          ),
        ),
      ),
    );
    await tester.tap(find.text('PLAY'));
    expect(taps, 1);
  });
}

void codeCardTest() {
  testWidgets('CodeSnippetCard shows its file name', (tester) async {
    await tester.pumpWidget(
      const MaterialApp(
        home: Scaffold(
          body: CodeSnippetCard(
            fileName: 'quest.py',
            lines: [
              [CodeSpan('x = 1', CodeColors.plain)],
            ],
          ),
        ),
      ),
    );
    expect(find.text('quest.py'), findsOneWidget);
  });
}
