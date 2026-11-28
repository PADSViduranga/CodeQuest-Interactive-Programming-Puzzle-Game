import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/theme/app_colors.dart';
import '../../domain/leaderboard_entry.dart';
import '../providers/leaderboard_provider.dart';

class LeaderboardScreen extends ConsumerWidget {
  const LeaderboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final board = ref.watch(leaderboardProvider);
    final myUid = ref.watch(currentUidProvider);

    return Scaffold(
      appBar: AppBar(title: const Text('Leaderboard')),
      body: board.when(
        loading: () => const Center(child: CircularProgressIndicator()),
        error: (e, _) => const _Message(
          'Could not load the leaderboard. Check your connection and try again.',
        ),
        data: (entries) => _Board(entries: entries, myUid: myUid),
      ),
    );
  }
}

Color _colorFor(int index) => [
  AppColors.yellow,
  AppColors.cyan,
  AppColors.pink,
  AppColors.green,
  AppColors.primaryLight,
][index % 5];

class _Board extends StatelessWidget {
  const _Board({required this.entries, required this.myUid});

  final List<LeaderboardEntry> entries;
  final String? myUid;

  @override
  Widget build(BuildContext context) {
    if (entries.isEmpty) {
      return const _Message(
        'No players yet. Win a game to be the first on the board!',
      );
    }
    final youAreIn = entries.any((e) => e.uid == myUid);
    final showPodium = entries.length >= 3;

    return ListView(
      padding: const EdgeInsets.fromLTRB(20, 0, 20, 20),
      children: [
        Text(
          'ALL TIME',
          style: TextStyle(
            fontSize: 12,
            fontWeight: FontWeight.w800,
            letterSpacing: 1.4,
            color: AppColors.textSecondary,
          ),
        ),
        const SizedBox(height: 16),
        if (showPodium) ...[
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Expanded(
                child: _Podium(
                  entry: entries[1],
                  rank: 2,
                  height: 70,
                  isYou: entries[1].uid == myUid,
                ),
              ),
              Expanded(
                child: _Podium(
                  entry: entries[0],
                  rank: 1,
                  height: 100,
                  isYou: entries[0].uid == myUid,
                ),
              ),
              Expanded(
                child: _Podium(
                  entry: entries[2],
                  rank: 3,
                  height: 50,
                  isYou: entries[2].uid == myUid,
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
        ],
        for (var i = showPodium ? 3 : 0; i < entries.length; i++)
          _Row(rank: i + 1, entry: entries[i], isYou: entries[i].uid == myUid),
        if (!youAreIn) ...[
          const SizedBox(height: 8),
          Center(
            child: Text(
              'You are not on the board yet. Win a game to join it!',
              textAlign: TextAlign.center,
              style: TextStyle(color: AppColors.textMuted, fontSize: 12),
            ),
          ),
        ],
      ],
    );
  }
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

class _Podium extends StatelessWidget {
  const _Podium({
    required this.entry,
    required this.rank,
    required this.height,
    required this.isYou,
  });

  final LeaderboardEntry entry;
  final int rank;
  final double height;
  final bool isYou;

  @override
  Widget build(BuildContext context) {
    final c = isYou ? AppColors.primary : _colorFor(rank - 1);
    return Column(
      children: [
        CircleAvatar(
          radius: rank == 1 ? 28 : 22,
          backgroundColor: c,
          child: Text(
            entry.name.isEmpty ? '?' : entry.name[0].toUpperCase(),
            style: const TextStyle(
              fontWeight: FontWeight.w800,
              color: Colors.white,
            ),
          ),
        ),
        const SizedBox(height: 6),
        Text(
          isYou ? '${entry.name} (you)' : entry.name,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700),
        ),
        Text(
          '${entry.xp} XP',
          style: TextStyle(fontSize: 11, color: AppColors.textSecondary),
        ),
        const SizedBox(height: 6),
        Container(
          height: height,
          margin: const EdgeInsets.symmetric(horizontal: 4),
          decoration: BoxDecoration(
            borderRadius: const BorderRadius.vertical(top: Radius.circular(12)),
            gradient: LinearGradient(
              colors: [c.withValues(alpha: 0.6), c.withValues(alpha: 0.1)],
              begin: Alignment.topCenter,
              end: Alignment.bottomCenter,
            ),
          ),
          alignment: Alignment.topCenter,
          padding: const EdgeInsets.only(top: 8),
          child: Text(
            '$rank',
            style: TextStyle(
              fontSize: 20,
              fontWeight: FontWeight.w900,
              color: c,
            ),
          ),
        ),
      ],
    );
  }
}

class _Row extends StatelessWidget {
  const _Row({required this.rank, required this.entry, required this.isYou});

  final int rank;
  final LeaderboardEntry entry;
  final bool isYou;

  @override
  Widget build(BuildContext context) => Container(
    margin: const EdgeInsets.only(bottom: 10),
    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
    decoration: BoxDecoration(
      color: isYou ? AppColors.primaryTint : AppColors.surface,
      borderRadius: BorderRadius.circular(14),
      border: Border.all(color: isYou ? AppColors.primary : AppColors.border),
    ),
    child: Row(
      children: [
        SizedBox(
          width: 24,
          child: Text(
            '$rank',
            style: TextStyle(
              fontWeight: FontWeight.w700,
              color: AppColors.textSecondary,
            ),
          ),
        ),
        CircleAvatar(
          radius: 16,
          backgroundColor: isYou ? AppColors.primary : _colorFor(rank - 1),
          child: Text(
            entry.name.isEmpty ? '?' : entry.name[0].toUpperCase(),
            style: const TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w800,
              color: Colors.white,
            ),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                isYou ? '${entry.name} (you)' : entry.name,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontWeight: FontWeight.w600),
              ),
              Text(
                'Level ${entry.level}',
                style: TextStyle(fontSize: 11, color: AppColors.textMuted),
              ),
            ],
          ),
        ),
        Text(
          '${entry.xp}',
          style: TextStyle(
            fontWeight: FontWeight.w800,
            color: AppColors.cyanInk,
          ),
        ),
      ],
    ),
  );
}
