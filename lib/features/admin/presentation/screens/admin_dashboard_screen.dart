import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/app_colors.dart';
import '../../../progress/domain/type_accuracy.dart';
import '../../../progress/presentation/widgets/level_bar.dart'
    show groupThousands;
import '../../domain/admin_report.dart';
import '../providers/admin_provider.dart';

class AdminDashboardScreen extends ConsumerWidget {
  const AdminDashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final report = ref.watch(adminReportProvider);
    return Scaffold(
      appBar: AppBar(
        title: const Text('Admin dashboard'),
        actions: [
          IconButton(
            tooltip: 'Refresh',
            icon: const Icon(Icons.refresh),
            onPressed: () => ref.invalidate(adminReportProvider),
          ),
        ],
      ),
      body: report.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (e, _) => _Message(
          e.toString().contains('permission-denied')
              ? 'This area is for admins only.'
              : 'Could not load the report. Check your connection and try again.',
        ),
        data: (r) => _Report(report: r),
      ),
    );
  }
}

const _weekdayLetters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

String _letter(String day) {
  final d = DateTime.tryParse(day);
  return d == null ? '' : _weekdayLetters[d.weekday - 1];
}

class _Report extends StatelessWidget {
  const _Report({required this.report});

  final AdminReport report;

  @override
  Widget build(BuildContext context) {
    final maxXp = report.xpByDay.fold<int>(0, (m, d) => d.xp > m ? d.xp : m);
    final lastIndex = report.xpByDay.length - 1;
    final colors = [
      AppColors.green,
      AppColors.cyan,
      AppColors.yellow,
      AppColors.pink,
    ];

    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
      children: [
        Row(
          children: [
            Expanded(
              child: _Tile(
                '${report.total}',
                'Players',
                AppColors.primaryLight,
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: _Tile('${report.guests}', 'Guests', AppColors.pink),
            ),
          ],
        ),
        const SizedBox(height: 10),
        Row(
          children: [
            Expanded(
              child: _Tile(
                '${report.activeToday}',
                'Active today',
                AppColors.green,
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: _Tile(
                '${report.activeLast7Days}',
                'Active, 7 days',
                AppColors.cyan,
              ),
            ),
          ],
        ),
        const SizedBox(height: 10),
        Row(
          children: [
            Expanded(
              child: _Tile(
                groupThousands(report.totalXp),
                'Total XP',
                AppColors.yellow,
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: _Tile(
                groupThousands(report.averageXp),
                'Average XP',
                AppColors.primaryLight,
              ),
            ),
          ],
        ),
        const SizedBox(height: 16),
        _Section(
          title: 'XP earned, last 7 days',
          child: SizedBox(
            height: 130,
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                for (final (i, d) in report.xpByDay.indexed)
                  Expanded(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.end,
                      children: [
                        if (d.xp > 0)
                          Text(
                            '${d.xp}',
                            style: TextStyle(
                              fontSize: 10,
                              color: AppColors.textSecondary,
                            ),
                          ),
                        const SizedBox(height: 4),
                        Container(
                          height: maxXp == 0 ? 4 : 4 + (d.xp / maxXp) * 80,
                          margin: const EdgeInsets.symmetric(horizontal: 6),
                          decoration: BoxDecoration(
                            color: i == lastIndex
                                ? AppColors.cyan
                                : AppColors.primary,
                            borderRadius: BorderRadius.circular(5),
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text(
                          _letter(d.day),
                          style: TextStyle(
                            fontSize: 11,
                            color: AppColors.textMuted,
                          ),
                        ),
                      ],
                    ),
                  ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        _Section(
          title: 'Accuracy by puzzle type',
          child: report.accuracy.isEmpty
              ? _Empty('No puzzle answers yet.')
              : Column(
                  children: [
                    for (final (i, a) in report.accuracy.indexed) ...[
                      const SizedBox(height: 14),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text(
                            puzzleTypeLabel(a.type),
                            style: const TextStyle(fontSize: 13),
                          ),
                          Text(
                            '${a.percent}% · ${a.attempts} tries',
                            style: TextStyle(
                              fontSize: 12,
                              color: AppColors.textSecondary,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 6),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(99),
                        child: LinearProgressIndicator(
                          value: a.percent / 100,
                          minHeight: 7,
                          color: colors[i % colors.length],
                          backgroundColor: AppColors.border,
                        ),
                      ),
                    ],
                  ],
                ),
        ),
        const SizedBox(height: 16),
        _Section(
          title: 'Badges earned',
          child: _Counts(rows: report.badges, empty: 'No badges yet.'),
        ),
        const SizedBox(height: 16),
        _Section(
          title: 'Achievements unlocked',
          child: _Counts(rows: report.achievements, empty: 'None yet.'),
        ),
        const SizedBox(height: 12),
        Center(
          child: Text(
            report.truncated
                ? 'Showing the first 5,000 players only.'
                : 'Totals only. No personal data is shown here.',
            textAlign: TextAlign.center,
            style: TextStyle(color: AppColors.textMuted, fontSize: 12),
          ),
        ),
      ],
    );
  }
}

class _Counts extends StatelessWidget {
  const _Counts({required this.rows, required this.empty});

  final List<CountRow> rows;
  final String empty;

  @override
  Widget build(BuildContext context) {
    if (rows.isEmpty) return _Empty(empty);
    return Column(
      children: [
        for (final r in rows)
          Padding(
            padding: const EdgeInsets.only(top: 10),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text(prettyId(r.id), style: const TextStyle(fontSize: 13)),
                Text(
                  '${r.count}',
                  style: TextStyle(
                    fontWeight: FontWeight.w800,
                    color: AppColors.cyanInk,
                  ),
                ),
              ],
            ),
          ),
      ],
    );
  }
}

class _Section extends StatelessWidget {
  const _Section({required this.title, required this.child});

  final String title;
  final Widget child;

  @override
  Widget build(BuildContext context) => Card(
    child: Padding(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(fontWeight: FontWeight.w700)),
          const SizedBox(height: 4),
          child,
        ],
      ),
    ),
  );
}

class _Empty extends StatelessWidget {
  const _Empty(this.text);

  final String text;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(top: 10),
    child: Text(
      text,
      style: TextStyle(fontSize: 13, color: AppColors.textSecondary),
    ),
  );
}

class _Tile extends StatelessWidget {
  const _Tile(this.value, this.label, this.color);

  final String value;
  final String label;
  final Color color;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(vertical: 14),
    decoration: BoxDecoration(
      color: AppColors.surface,
      borderRadius: BorderRadius.circular(16),
      border: Border.all(color: AppColors.border),
    ),
    child: Column(
      children: [
        Text(
          value,
          style: TextStyle(
            fontSize: 24,
            fontWeight: FontWeight.w800,
            color: color,
          ),
        ),
        const SizedBox(height: 2),
        Text(
          label,
          style: TextStyle(fontSize: 11, color: AppColors.textSecondary),
        ),
      ],
    ),
  );
}

class _Message extends StatelessWidget {
  const _Message(this.text);

  final String text;

  @override
  Widget build(BuildContext context) => Center(
    child: Padding(
      padding: const EdgeInsets.all(32),
      child: Text(
        text,
        textAlign: TextAlign.center,
        style: TextStyle(color: AppColors.textSecondary),
      ),
    ),
  );
}
