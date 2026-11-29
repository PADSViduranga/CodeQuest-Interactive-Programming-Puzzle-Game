import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_panels.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../home/presentation/widgets/game_hud.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../domain/type_accuracy.dart';
import '../../domain/weekly_xp.dart';

final _accuracyColors = [
  GameTone.green.face,
  GameTone.blue.face,
  GameTone.orange.face,
  GameTone.purple.face,
];

class ProgressScreen extends ConsumerWidget {
  const ProgressScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final profile = ref.watch(playerProfileProvider).value;
    final bars = weekBars(profile?.dailyXp ?? const {}, DateTime.now());
    final maxXp = bars.fold<int>(0, (m, b) => b.xp > m ? b.xp : m);
    final topics = typeAccuracy(profile?.stats ?? const {});

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          bottom: false,
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
            children: [
              const GameHud(),
              const SizedBox(height: 18),
              const GameRibbon('My progress'),
              const SizedBox(height: 18),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                children: [
                  GameStatTile(label: 'Level', value: '${profile?.level ?? 1}'),
                  GameStatTile(
                    label: 'Total XP',
                    value: '${profile?.totalXp ?? 0}',
                  ),
                  GameStatTile(
                    label: 'Day streak',
                    value: '${profile?.currentStreak ?? 0}',
                  ),
                ],
              ),
              const SizedBox(height: 24),
              const GameRibbon('XP, last 7 days', tone: GameTone.blue),
              const SizedBox(height: 14),
              GameCard(
                child: SizedBox(
                  height: 150,
                  child: BarChart(
                    BarChartData(
                      maxY: maxXp == 0 ? 100.0 : maxXp * 1.15,
                      gridData: const FlGridData(show: false),
                      borderData: FlBorderData(show: false),
                      barTouchData: BarTouchData(enabled: false),
                      titlesData: FlTitlesData(
                        leftTitles: const AxisTitles(
                          sideTitles: SideTitles(showTitles: false),
                        ),
                        topTitles: const AxisTitles(
                          sideTitles: SideTitles(showTitles: false),
                        ),
                        rightTitles: const AxisTitles(
                          sideTitles: SideTitles(showTitles: false),
                        ),
                        bottomTitles: AxisTitles(
                          sideTitles: SideTitles(
                            showTitles: true,
                            getTitlesWidget: (value, meta) => Padding(
                              padding: const EdgeInsets.only(top: 6),
                              child: Text(
                                bars[value.toInt()].label,
                                style: const TextStyle(
                                  fontFamily: gameMono,
                                  fontSize: 11,
                                  fontWeight: FontWeight.w800,
                                  color: GameColors.ink,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                      barGroups: [
                        for (var i = 0; i < bars.length; i++)
                          BarChartGroupData(
                            x: i,
                            barRods: [
                              BarChartRodData(
                                toY: bars[i].xp.toDouble(),
                                width: 16,
                                color: bars[i].isToday
                                    ? GameTone.purple.face
                                    : GameColors.yellow,
                                borderRadius: BorderRadius.circular(5),
                              ),
                            ],
                          ),
                      ],
                    ),
                  ),
                ),
              ),
              const SizedBox(height: 24),
              const GameRibbon('Accuracy by puzzle type', tone: GameTone.green),
              const SizedBox(height: 14),
              GameCard(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    if (topics.isEmpty)
                      const Text(
                        'Solve a few puzzles to see your accuracy here.',
                        style: TextStyle(
                          fontSize: 13,
                          fontWeight: FontWeight.w700,
                          color: GameColors.ink,
                        ),
                      ),
                    for (final (i, t) in topics.indexed) ...[
                      if (i > 0) const SizedBox(height: 14),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Text(
                            t.label,
                            style: const TextStyle(
                              fontSize: 13,
                              fontWeight: FontWeight.w800,
                              color: GameColors.ink,
                            ),
                          ),
                          Text(
                            '${t.percent}%',
                            style: const TextStyle(
                              fontFamily: gameMono,
                              fontSize: 12,
                              fontWeight: FontWeight.w900,
                              color: GameColors.ink,
                            ),
                          ),
                        ],
                      ),
                      const SizedBox(height: 6),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(99),
                        child: LinearProgressIndicator(
                          value: t.percent / 100,
                          minHeight: 10,
                          color: _accuracyColors[i % _accuracyColors.length],
                          backgroundColor: const Color(0xFFD8E4F0),
                        ),
                      ),
                    ],
                  ],
                ),
              ),
              const SizedBox(height: 12),
              const Center(
                child: Text(
                  'Accuracy counts puzzles only, not mini-games',
                  style: TextStyle(
                    color: GameColors.ink,
                    fontSize: 12,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
              const SizedBox(height: 130),
            ],
          ),
        ),
      ),
    );
  }
}
