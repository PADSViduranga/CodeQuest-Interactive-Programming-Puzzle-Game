import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../../../core/widgets/code_snippet_card.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../../core/widgets/game_motion.dart';
import '../../../../core/widgets/game_panels.dart';
import '../../../home/presentation/widgets/game_hud.dart';
import '../../domain/leaderboard_entry.dart';
import '../providers/leaderboard_provider.dart';

class LeaderboardScreen extends ConsumerWidget {
  const LeaderboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final board = ref.watch(leaderboardProvider);
    final myUid = ref.watch(currentUidProvider);

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          bottom: false,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Padding(
                padding: EdgeInsets.fromLTRB(16, 12, 16, 16),
                child: Column(
                  children: [
                    GameHud(),
                    SizedBox(height: 18),
                    GameRibbon('Leaderboard'),
                  ],
                ),
              ),
              Expanded(
                child: board.when(
                  loading: () => const GameLoader(),
                  error: (e, _) => const _Message(
                    'Could not load the leaderboard. Check your connection and try again.',
                  ),
                  data: (entries) => _Board(entries: entries, myUid: myUid),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

const _avatarColors = [
  Color(0xFF5DB84A),
  Color(0xFF2F9BD6),
  Color(0xFFE8590C),
  Color(0xFF8E6BD9),
  Color(0xFFD9412F),
];

Color _colorFor(int index) => _avatarColors[index % _avatarColors.length];

const _gold = GameColors.yellow;
const _silver = Color(0xFFB7C7D6);
const _bronze = Color(0xFFE0A06B);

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
        const Text(
          'ALL TIME',
          style: TextStyle(
            fontFamily: gameMono,
            fontSize: 12,
            fontWeight: FontWeight.w900,
            letterSpacing: 1.4,
            color: GameColors.ink,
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
                  color: _silver,
                  isYou: entries[1].uid == myUid,
                ),
              ),
              Expanded(
                child: _Podium(
                  entry: entries[0],
                  rank: 1,
                  height: 100,
                  color: _gold,
                  isYou: entries[0].uid == myUid,
                ),
              ),
              Expanded(
                child: _Podium(
                  entry: entries[2],
                  rank: 3,
                  height: 50,
                  color: _bronze,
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
          const Center(
            child: Text(
              'You are not on the board yet. Win a game to join it!',
              textAlign: TextAlign.center,
              style: TextStyle(
                color: GameColors.ink,
                fontSize: 12,
                fontWeight: FontWeight.w700,
              ),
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
      child: Container(
        padding: const EdgeInsets.all(18),
        decoration: BoxDecoration(
          color: Colors.white.withValues(alpha: 0.92),
          borderRadius: BorderRadius.circular(16),
        ),
        child: Text(
          text,
          textAlign: TextAlign.center,
          style: const TextStyle(
            color: GameColors.ink,
            fontWeight: FontWeight.w700,
          ),
        ),
      ),
    ),
  );
}

class _Podium extends StatelessWidget {
  const _Podium({
    required this.entry,
    required this.rank,
    required this.height,
    required this.color,
    required this.isYou,
  });

  final LeaderboardEntry entry;
  final int rank;
  final double height;
  final Color color;
  final bool isYou;

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Container(
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            border: Border.all(color: Colors.white, width: 3),
          ),
          child: CircleAvatar(
            radius: rank == 1 ? 28 : 22,
            backgroundColor: _colorFor(rank - 1),
            child: Text(
              entry.name.isEmpty ? '?' : entry.name[0].toUpperCase(),
              style: const TextStyle(
                fontWeight: FontWeight.w900,
                color: Colors.white,
              ),
            ),
          ),
        ),
        const SizedBox(height: 6),
        Text(
          isYou ? '${entry.name} (you)' : entry.name,
          maxLines: 1,
          overflow: TextOverflow.ellipsis,
          style: const TextStyle(
            fontSize: 12,
            fontWeight: FontWeight.w900,
            color: GameColors.ink,
          ),
        ),
        Text(
          '${entry.xp} XP',
          style: const TextStyle(
            fontFamily: gameMono,
            fontSize: 11,
            fontWeight: FontWeight.w700,
            color: GameColors.ink,
          ),
        ),
        const SizedBox(height: 6),
        Container(
          height: height,
          margin: const EdgeInsets.symmetric(horizontal: 4),
          decoration: BoxDecoration(
            color: color,
            borderRadius: const BorderRadius.vertical(top: Radius.circular(12)),
            border: isYou ? Border.all(color: Colors.white, width: 3) : null,
          ),
          alignment: Alignment.topCenter,
          padding: const EdgeInsets.only(top: 8),
          child: Text(
            '$rank',
            style: const TextStyle(
              fontFamily: gameMono,
              fontSize: 22,
              fontWeight: FontWeight.w900,
              color: GameColors.ink,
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
    margin: const EdgeInsets.only(bottom: 12),
    padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
    decoration: BoxDecoration(
      color: isYou ? GameColors.yellow : Colors.white.withValues(alpha: 0.92),
      borderRadius: BorderRadius.circular(16),
      border: isYou ? Border.all(color: Colors.white, width: 3) : null,
      boxShadow: [
        BoxShadow(
          color: isYou ? GameColors.yellowEdge : const Color(0x22000000),
          offset: const Offset(0, 4),
        ),
      ],
    ),
    child: Row(
      children: [
        SizedBox(
          width: 26,
          child: Text(
            '$rank',
            style: const TextStyle(
              fontFamily: gameMono,
              fontWeight: FontWeight.w900,
              color: GameColors.ink,
            ),
          ),
        ),
        CircleAvatar(
          radius: 16,
          backgroundColor: _colorFor(rank - 1),
          child: Text(
            entry.name.isEmpty ? '?' : entry.name[0].toUpperCase(),
            style: const TextStyle(
              fontSize: 13,
              fontWeight: FontWeight.w900,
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
                style: const TextStyle(
                  fontWeight: FontWeight.w800,
                  color: GameColors.ink,
                ),
              ),
              Text(
                'Level ${entry.level}',
                style: const TextStyle(
                  fontSize: 11,
                  fontWeight: FontWeight.w600,
                  color: GameColors.ink,
                ),
              ),
            ],
          ),
        ),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
          decoration: BoxDecoration(
            color: isYou ? Colors.white : GameColors.yellow,
            borderRadius: BorderRadius.circular(10),
          ),
          child: Text(
            '${entry.xp}',
            style: const TextStyle(
              fontFamily: gameMono,
              fontWeight: FontWeight.w900,
              color: GameColors.ink,
            ),
          ),
        ),
      ],
    ),
  );
}
