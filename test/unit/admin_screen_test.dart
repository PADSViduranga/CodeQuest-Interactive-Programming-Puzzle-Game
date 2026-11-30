import 'package:codequest/core/theme/app_theme.dart';
import 'package:codequest/features/admin/domain/admin_report.dart';
import 'package:codequest/features/admin/presentation/providers/admin_provider.dart';
import 'package:codequest/features/admin/presentation/screens/admin_dashboard_screen.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

const _report = AdminReport(
  generatedDay: '2026-11-28',
  truncated: false,
  total: 12,
  guests: 3,
  registered: 9,
  activeToday: 5,
  activeLast7Days: 9,
  totalXp: 4200,
  averageXp: 350,
  highestLevel: 3,
  xpByDay: [DayXp('2026-11-27', 40), DayXp('2026-11-28', 120)],
  accuracy: [
    AccuracyRow(type: 'typing', attempts: 10, correct: 9, percent: 90),
  ],
  badges: [CountRow('first_win', 7)],
  achievements: [CountRow('puzzle_10', 4)],
);

Future<void> show(
  WidgetTester tester,
  Future<AdminReport> Function() load,
) async {
  await tester.binding.setSurfaceSize(const Size(800, 2400));
  addTearDown(() => tester.binding.setSurfaceSize(null));
  await tester.pumpWidget(
    ProviderScope(
      overrides: [adminReportProvider.overrideWith((ref) => load())],
      child: MaterialApp(
        theme: AppTheme.dark,
        home: const AdminDashboardScreen(),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('shows the totals, accuracy and counts', (tester) async {
    await show(tester, () async => _report);

    expect(find.textContaining('ADMIN HQ'), findsOneWidget);
    expect(find.text('12'), findsOneWidget);
    expect(find.text('4,200'), findsOneWidget);
    expect(find.text('350'), findsOneWidget);
    expect(find.text('Typing'), findsOneWidget);
    expect(find.text('90% · 10 TRIES'), findsOneWidget);
    expect(find.text('First win'), findsOneWidget);
    expect(find.text('Puzzle 10'), findsOneWidget);
    expect(find.textContaining('No personal data'), findsOneWidget);
  });

  testWidgets('a refused request says admins only', (tester) async {
    await show(
      tester,
      () => Future<AdminReport>.error(
        Exception('[firebase_functions/permission-denied] Admins only.'),
      ),
    );

    expect(find.text('This area is for admins only.'), findsOneWidget);
  });

  testWidgets('another failure shows a friendly message', (tester) async {
    await show(tester, () => Future<AdminReport>.error(Exception('offline')));

    expect(find.textContaining('Could not load the report'), findsOneWidget);
  });
}
