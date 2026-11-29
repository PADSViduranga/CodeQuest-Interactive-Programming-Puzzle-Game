import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_panels.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../home/presentation/widgets/game_hud.dart';
import '../../../profile/presentation/providers/profile_provider.dart';
import '../../../rewards/domain/reward_chain.dart';
import '../../data/daily_bonus_service.dart';
import '../../domain/daily_bonus.dart';

class DailyChallengeScreen extends ConsumerStatefulWidget {
  const DailyChallengeScreen({super.key});

  @override
  ConsumerState<DailyChallengeScreen> createState() =>
      _DailyChallengeScreenState();
}

class _DailyChallengeScreenState extends ConsumerState<DailyChallengeScreen> {
  Timer? _timer;
  Duration _left = untilNextUtcDay(DateTime.now());
  bool _claiming = false;

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (mounted) setState(() => _left = untilNextUtcDay(DateTime.now()));
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  String _two(int n) => n.toString().padLeft(2, '0');

  Future<void> _claim() async {
    if (_claiming) return;
    final oldLevel = ref.read(playerProfileProvider).value?.level ?? 1;
    setState(() => _claiming = true);
    try {
      final r = await claimDailyBonus();
      if (!mounted) return;
      final chain = buildRewardChain(
        badges: r.newBadges,
        achievements: r.newAchievements,
        leveledUpTo: r.level > oldLevel ? r.level : null,
      );
      if (chain != null) {
        context.push(chain);
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(
              r.xpAwarded > 0
                  ? '+${r.xpAwarded} XP added to your profile'
                  : 'Nothing to claim right now',
            ),
          ),
        );
      }
    } catch (e) {
      if (!mounted) return;
      final text = e.toString();
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          content: Text(
            'Could not claim the bonus: '
            '${text.length > 100 ? text.substring(0, 100) : text}',
          ),
        ),
      );
    } finally {
      if (mounted) setState(() => _claiming = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final profile = ref.watch(playerProfileProvider).value;
    final now = DateTime.now();
    final today = dayKeyUtc(now);
    final streak = profile?.currentStreak ?? 0;
    final status = computeDailyBonusStatus(
      lastStreakDay: profile?.lastStreakDay,
      lastDailyBonusDay: profile?.lastDailyBonusDay,
      today: today,
    );
    final week = weekDayKeys(now);
    final recent = profile?.recentDays ?? const <String>[];
    final todayIndex = week.indexOf(today);
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    final subtitle = switch (status) {
      DailyBonusStatus.locked => 'Win any puzzle or mini-game today',
      DailyBonusStatus.ready => 'You earned it. Claim your bonus!',
      DailyBonusStatus.claimed => 'Completed today. See you tomorrow!',
    };
    final caption = switch (status) {
      DailyBonusStatus.locked => 'unlocks after your first win today',
      DailyBonusStatus.ready => 'ready to claim',
      DailyBonusStatus.claimed => 'bonus collected',
    };

    final Widget action = switch (status) {
      DailyBonusStatus.locked => ChunkyButton(
        label: 'Go win something',
        faceColor: GameColors.yellow,
        edgeColor: GameColors.yellowEdge,
        labelColor: GameColors.ink,
        onPressed: () => context.go('/home'),
      ),
      DailyBonusStatus.ready => ChunkyButton(
        label: _claiming ? 'Claiming...' : 'Claim +$dailyBonusXp XP',
        faceColor: GameColors.yellow,
        edgeColor: GameColors.yellowEdge,
        labelColor: GameColors.ink,
        onPressed: () {
          if (!_claiming) _claim();
        },
      ),
      DailyBonusStatus.claimed => const ChunkyButton(
        label: 'Completed today',
        faceColor: Color(0xFFE9DFA8),
        edgeColor: Color(0xFFCFC48A),
        labelColor: GameColors.ink,
        onPressed: _noop,
      ),
    };

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          bottom: false,
          child: ListView(
            padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
            children: [
              const GameHud(),
              const SizedBox(height: 18),
              const GameRibbon('Daily challenge', tone: GameTone.orange),
              const SizedBox(height: 18),
              Container(
                padding: const EdgeInsets.all(22),
                decoration: BoxDecoration(
                  color: GameColors.yellow,
                  borderRadius: BorderRadius.circular(22),
                  border: Border.all(color: Colors.white, width: 4),
                  boxShadow: const [
                    BoxShadow(
                      color: GameColors.yellowEdge,
                      offset: Offset(0, 6),
                    ),
                  ],
                ),
                child: Column(
                  children: [
                    const Text(
                      "TODAY'S BONUS",
                      style: TextStyle(
                        fontFamily: gameMono,
                        fontSize: 11,
                        fontWeight: FontWeight.w900,
                        letterSpacing: 1.4,
                        color: GameColors.ink,
                      ),
                    ),
                    const SizedBox(height: 8),
                    const Text(
                      'Daily bonus',
                      style: TextStyle(
                        fontSize: 26,
                        fontWeight: FontWeight.w900,
                        color: GameColors.ink,
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      subtitle,
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                        fontWeight: FontWeight.w700,
                        color: GameColors.ink,
                      ),
                    ),
                    const SizedBox(height: 14),
                    Text(
                      '+$dailyBonusXp XP',
                      style: const TextStyle(
                        fontFamily: gameMono,
                        fontSize: 40,
                        fontWeight: FontWeight.w900,
                        color: GameColors.ink,
                      ),
                    ),
                    Text(
                      caption,
                      style: const TextStyle(
                        fontFamily: gameMono,
                        fontSize: 12,
                        fontWeight: FontWeight.w700,
                        color: GameColors.ink,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              const GameRibbon('RESETS IN', tone: GameTone.blue),
              const SizedBox(height: 18),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                children: [
                  GameBadge(
                    value: _two(_left.inHours),
                    label: 'hours',
                    tone: GameTone.blue,
                  ),
                  GameBadge(
                    value: _two(_left.inMinutes % 60),
                    label: 'mins',
                    tone: GameTone.purple,
                  ),
                  GameBadge(
                    value: _two(_left.inSeconds % 60),
                    label: 'secs',
                    tone: GameTone.orange,
                  ),
                ],
              ),
              const SizedBox(height: 24),
              GameCard(
                child: Column(
                  children: [
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        const Text(
                          'This week',
                          style: TextStyle(
                            fontWeight: FontWeight.w900,
                            color: GameColors.ink,
                          ),
                        ),
                        Text(
                          '$streak day streak',
                          style: const TextStyle(
                            fontFamily: gameMono,
                            color: Color(0xFFE8590C),
                            fontWeight: FontWeight.w900,
                          ),
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        for (var i = 0; i < 7; i++)
                          _DayDot(
                            label: days[i],
                            done: recent.contains(week[i]),
                            today: i == todayIndex,
                          ),
                      ],
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              action,
              const SizedBox(height: 130),
            ],
          ),
        ),
      ),
    );
  }
}

void _noop() {}

class _DayDot extends StatelessWidget {
  const _DayDot({required this.label, required this.done, required this.today});

  final String label;
  final bool done;
  final bool today;

  @override
  Widget build(BuildContext context) => Column(
    children: [
      Container(
        width: 34,
        height: 34,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          color: done ? const Color(0xFF5DB84A) : Colors.white,
          border: Border.all(
            color: done
                ? const Color(0xFF3F8A2F)
                : (today ? GameColors.yellowEdge : const Color(0xFFB7C7D6)),
            width: today ? 3 : 2,
          ),
        ),
        child: done
            ? const Icon(Icons.check, size: 18, color: Colors.white)
            : null,
      ),
      const SizedBox(height: 4),
      Text(
        label,
        style: TextStyle(
          fontFamily: gameMono,
          fontSize: 10,
          fontWeight: today ? FontWeight.w900 : FontWeight.w600,
          color: GameColors.ink,
        ),
      ),
    ],
  );
}
