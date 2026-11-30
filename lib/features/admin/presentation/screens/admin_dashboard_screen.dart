import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../progress/domain/type_accuracy.dart';
import '../../../progress/presentation/widgets/level_bar.dart'
    show groupThousands;
import '../../domain/admin_report.dart';
import '../providers/admin_provider.dart';

const _outline = [
  Shadow(offset: Offset(-2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(-2, 2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, 3), color: GameColors.titleOutline),
];

const _grey = Color(0xFF5B6B7B);
const _purple = Color(0xFF8E6BD9);
const _purpleEdge = Color(0xFF5E3FB0);
const _orange = Color(0xFFFF9F43);
const _orangeEdge = Color(0xFFD9761A);
const _blue = Color(0xFF2F9BD6);
const _blueEdge = Color(0xFF1E6FA0);
const _green = Color(0xFF5DB84A);
const _greenEdge = Color(0xFF3F8A2F);
const _pink = Color(0xFFFF79C6);
const _pinkEdge = Color(0xFFC24A94);
const _yellow = Color(0xFFFFD23F);
const _yellowEdge = Color(0xFFE0A100);

const _tiny = TextStyle(
  color: _grey,
  fontWeight: FontWeight.w900,
  fontSize: 10,
  letterSpacing: 1,
);

Widget _round(Widget child, Color face, Color edge, double size) => Container(
  width: size,
  height: size,
  alignment: Alignment.center,
  decoration: BoxDecoration(
    color: face,
    shape: BoxShape.circle,
    border: Border.all(color: Colors.white, width: 3),
    boxShadow: [BoxShadow(color: edge, offset: const Offset(0, 3))],
  ),
  child: child,
);

Widget _card({required Widget child, EdgeInsets? padding}) => Container(
  padding: padding ?? const EdgeInsets.all(20),
  decoration: BoxDecoration(
    color: Colors.white,
    borderRadius: BorderRadius.circular(24),
    boxShadow: const [
      BoxShadow(color: Color(0x33000000), blurRadius: 12, offset: Offset(0, 5)),
    ],
  ),
  child: child,
);

Widget _pill(IconData icon, String text, Color color) => Container(
  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
  decoration: BoxDecoration(
    color: color,
    borderRadius: BorderRadius.circular(20),
  ),
  child: Row(
    mainAxisSize: MainAxisSize.min,
    children: [
      Icon(icon, size: 16, color: Colors.white),
      const SizedBox(width: 6),
      Text(
        text,
        style: const TextStyle(
          color: Colors.white,
          fontWeight: FontWeight.w900,
          fontSize: 13,
        ),
      ),
    ],
  ),
);

Widget _label(String text, {String? badge}) => Padding(
  padding: const EdgeInsets.only(top: 6, bottom: 10),
  child: Row(
    children: [
      Expanded(
        child: Text(
          text,
          style: const TextStyle(
            color: GameColors.ink,
            fontSize: 12,
            fontWeight: FontWeight.w900,
            letterSpacing: 1.4,
          ),
        ),
      ),
      if (badge != null)
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(20),
          ),
          child: Text(
            badge,
            style: const TextStyle(
              color: _blueEdge,
              fontSize: 12,
              fontWeight: FontWeight.w900,
            ),
          ),
        ),
    ],
  ),
);

class AdminDashboardScreen extends ConsumerWidget {
  const AdminDashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final report = ref.watch(adminReportProvider);
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 900),
              child: Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.fromLTRB(20, 18, 20, 12),
                    child: Row(
                      children: [
                        Tooltip(
                          message: 'Back',
                          child: GestureDetector(
                            onTap: () => context.canPop()
                                ? context.pop()
                                : context.go(AppRoutes.start),
                            child: _round(
                              const Icon(
                                Icons.arrow_back_rounded,
                                color: Colors.white,
                              ),
                              _purple,
                              _purpleEdge,
                              46,
                            ),
                          ),
                        ),
                        const SizedBox(width: 12),
                        const Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(
                                'CODE QUEST',
                                style: TextStyle(
                                  color: GameColors.title,
                                  fontSize: 22,
                                  fontWeight: FontWeight.w900,
                                  letterSpacing: 1.2,
                                  shadows: _outline,
                                ),
                              ),
                              Text(
                                'ARCADE  /  ADMIN HQ',
                                style: TextStyle(
                                  color: GameColors.ink,
                                  fontSize: 10,
                                  fontWeight: FontWeight.w800,
                                  letterSpacing: 1.3,
                                ),
                              ),
                            ],
                          ),
                        ),
                        Tooltip(
                          message: 'Refresh',
                          child: GestureDetector(
                            onTap: () => ref.invalidate(adminReportProvider),
                            child: _round(
                              const Icon(
                                Icons.refresh_rounded,
                                color: Colors.white,
                              ),
                              _blue,
                              _blueEdge,
                              46,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                  Expanded(
                    child: report.when(
                      loading: () => const Center(
                        child: CircularProgressIndicator(color: Colors.white),
                      ),
                      error: (e, _) => _Message(
                        e.toString().contains('permission-denied')
                            ? 'This area is for admins only.'
                            : 'Could not load the report. Check your connection and try again.',
                      ),
                      data: (r) => _Report(report: r),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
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
    final faces = [_green, _blue, _orange, _pink];
    final edges = [_greenEdge, _blueEdge, _orangeEdge, _pinkEdge];
    final share = report.total == 0
        ? 0.0
        : (report.activeLast7Days / report.total).clamp(0.0, 1.0);

    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 0, 20, 34),
      children: [
        _card(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  _round(
                    const Icon(
                      Icons.admin_panel_settings_rounded,
                      size: 29,
                      color: Colors.white,
                    ),
                    _purple,
                    _purpleEdge,
                    60,
                  ),
                  const SizedBox(width: 14),
                  const Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'ADMIN 01',
                          style: TextStyle(
                            color: _grey,
                            fontSize: 11,
                            fontWeight: FontWeight.w800,
                            letterSpacing: 1.2,
                          ),
                        ),
                        SizedBox(height: 3),
                        Text(
                          'Game Overview',
                          style: TextStyle(
                            fontSize: 19,
                            fontWeight: FontWeight.w900,
                            color: GameColors.ink,
                          ),
                        ),
                      ],
                    ),
                  ),
                  _pill(Icons.groups_rounded, '${report.total}', _purple),
                ],
              ),
              const SizedBox(height: 18),
              Row(
                children: [
                  const Expanded(child: Text('ACTIVE THIS WEEK', style: _tiny)),
                  Text(
                    '${report.activeLast7Days} / ${report.total}',
                    style: const TextStyle(
                      color: _purpleEdge,
                      fontWeight: FontWeight.w900,
                      fontSize: 11,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 9),
              ClipRRect(
                borderRadius: BorderRadius.circular(20),
                child: LinearProgressIndicator(
                  value: share,
                  minHeight: 12,
                  backgroundColor: const Color(0xFFE6ECF3),
                  valueColor: const AlwaysStoppedAnimation(Color(0xFFFFB400)),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 18),
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            color: _yellow,
            borderRadius: BorderRadius.circular(28),
            boxShadow: const [
              BoxShadow(color: _yellowEdge, offset: Offset(0, 6)),
            ],
          ),
          child: Row(
            children: [
              _round(
                const Icon(
                  Icons.local_fire_department_rounded,
                  color: Colors.white,
                  size: 30,
                ),
                _orange,
                _orangeEdge,
                62,
              ),
              const SizedBox(width: 16),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text(
                      'TOTAL XP EARNED',
                      style: TextStyle(
                        color: _orangeEdge,
                        fontSize: 12,
                        fontWeight: FontWeight.w900,
                        letterSpacing: 1.2,
                      ),
                    ),
                    FittedBox(
                      fit: BoxFit.scaleDown,
                      alignment: Alignment.centerLeft,
                      child: Text(
                        groupThousands(report.totalXp),
                        style: const TextStyle(
                          color: GameColors.ink,
                          fontSize: 28,
                          fontWeight: FontWeight.w900,
                        ),
                      ),
                    ),
                    const Text(
                      'Across every player',
                      style: TextStyle(
                        color: GameColors.ink,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 22),
        _label('PLAYER STATS'),
        Row(
          children: [
            Expanded(
              child: _Tile(
                icon: Icons.person_rounded,
                value: '${report.guests}',
                label: 'GUESTS',
                face: _pink,
                edge: _pinkEdge,
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: _Tile(
                icon: Icons.bolt_rounded,
                value: '${report.activeToday}',
                label: 'ACTIVE TODAY',
                face: _green,
                edge: _greenEdge,
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(
              child: _Tile(
                icon: Icons.calendar_month_rounded,
                value: '${report.activeLast7Days}',
                label: 'ACTIVE, 7 DAYS',
                face: _blue,
                edge: _blueEdge,
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: _Tile(
                icon: Icons.trending_up_rounded,
                value: groupThousands(report.averageXp),
                label: 'AVERAGE XP',
                face: _orange,
                edge: _orangeEdge,
              ),
            ),
          ],
        ),
        const SizedBox(height: 22),
        _label('XP EARNED', badge: 'LAST 7 DAYS'),
        _card(
          child: SizedBox(
            height: 150,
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
                            style: const TextStyle(
                              fontSize: 10,
                              fontWeight: FontWeight.w900,
                              color: _grey,
                            ),
                          ),
                        const SizedBox(height: 4),
                        Container(
                          height: maxXp == 0 ? 8 : 8 + (d.xp / maxXp) * 86,
                          margin: const EdgeInsets.symmetric(horizontal: 7),
                          decoration: BoxDecoration(
                            color: i == lastIndex ? _orange : _purple,
                            borderRadius: BorderRadius.circular(8),
                            boxShadow: [
                              BoxShadow(
                                color: i == lastIndex
                                    ? _orangeEdge
                                    : _purpleEdge,
                                offset: const Offset(0, 3),
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(height: 10),
                        Text(
                          _letter(d.day),
                          style: TextStyle(
                            fontSize: 11,
                            fontWeight: FontWeight.w900,
                            color: i == lastIndex ? _orangeEdge : _grey,
                          ),
                        ),
                      ],
                    ),
                  ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 22),
        _label('PUZZLE ACCURACY'),
        _card(
          child: report.accuracy.isEmpty
              ? const _Empty('No puzzle answers yet.')
              : Column(
                  children: [
                    for (final (i, a) in report.accuracy.indexed) ...[
                      if (i > 0) const SizedBox(height: 16),
                      Row(
                        children: [
                          Expanded(
                            child: Text(
                              puzzleTypeLabel(a.type),
                              style: const TextStyle(
                                fontSize: 14,
                                fontWeight: FontWeight.w900,
                                color: GameColors.ink,
                              ),
                            ),
                          ),
                          Text(
                            '${a.percent}% · ${a.attempts} TRIES',
                            style: _tiny,
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(20),
                        child: LinearProgressIndicator(
                          value: a.percent / 100,
                          minHeight: 12,
                          backgroundColor: const Color(0xFFE6ECF3),
                          valueColor: AlwaysStoppedAnimation(
                            faces[i % faces.length],
                          ),
                        ),
                      ),
                    ],
                  ],
                ),
        ),
        const SizedBox(height: 22),
        _label('BADGES EARNED', badge: '${report.badges.length}'),
        _card(
          child: _Counts(
            rows: report.badges,
            empty: 'No badges yet.',
            face: _orange,
          ),
        ),
        const SizedBox(height: 22),
        _label('ACHIEVEMENTS', badge: '${report.achievements.length}'),
        _card(
          child: _Counts(
            rows: report.achievements,
            empty: 'None yet.',
            face: _purple,
          ),
        ),
        const SizedBox(height: 18),
        Center(
          child: Text(
            report.truncated
                ? 'Showing the first 5,000 players only.'
                : 'Totals only. No personal data is shown here.',
            textAlign: TextAlign.center,
            style: const TextStyle(
              color: GameColors.ink,
              fontSize: 12,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
        // Colour edges kept for future use.
        SizedBox(height: edges.isEmpty ? 0 : 0),
      ],
    );
  }
}

class _Counts extends StatelessWidget {
  const _Counts({required this.rows, required this.empty, required this.face});

  final List<CountRow> rows;
  final String empty;
  final Color face;

  @override
  Widget build(BuildContext context) {
    if (rows.isEmpty) return _Empty(empty);
    return Column(
      children: [
        for (final (i, r) in rows.indexed)
          Padding(
            padding: EdgeInsets.only(top: i == 0 ? 0 : 12),
            child: Row(
              children: [
                Expanded(
                  child: Text(
                    prettyId(r.id),
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w800,
                      color: GameColors.ink,
                    ),
                  ),
                ),
                Container(
                  padding: const EdgeInsets.symmetric(
                    horizontal: 12,
                    vertical: 4,
                  ),
                  decoration: BoxDecoration(
                    color: face,
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Text(
                    '${r.count}',
                    style: const TextStyle(
                      color: Colors.white,
                      fontWeight: FontWeight.w900,
                    ),
                  ),
                ),
              ],
            ),
          ),
      ],
    );
  }
}

class _Empty extends StatelessWidget {
  const _Empty(this.text);

  final String text;

  @override
  Widget build(BuildContext context) => Text(
    text,
    style: const TextStyle(
      fontSize: 13,
      color: _grey,
      fontWeight: FontWeight.w700,
    ),
  );
}

class _Tile extends StatelessWidget {
  const _Tile({
    required this.icon,
    required this.value,
    required this.label,
    required this.face,
    required this.edge,
  });

  final IconData icon;
  final String value;
  final String label;
  final Color face;
  final Color edge;

  @override
  Widget build(BuildContext context) => _card(
    padding: const EdgeInsets.all(14),
    child: Row(
      children: [
        _round(Icon(icon, size: 22, color: Colors.white), face, edge, 46),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              FittedBox(
                fit: BoxFit.scaleDown,
                alignment: Alignment.centerLeft,
                child: Text(
                  value,
                  style: const TextStyle(
                    fontSize: 22,
                    fontWeight: FontWeight.w900,
                    color: GameColors.ink,
                  ),
                ),
              ),
              Text(label, style: _tiny),
            ],
          ),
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
      padding: const EdgeInsets.all(24),
      child: _card(
        child: Text(
          text,
          textAlign: TextAlign.center,
          style: const TextStyle(
            color: GameColors.ink,
            fontWeight: FontWeight.w800,
          ),
        ),
      ),
    ),
  );
}
