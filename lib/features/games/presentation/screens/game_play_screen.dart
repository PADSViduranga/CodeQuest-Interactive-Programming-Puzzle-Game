import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_motion.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../core/game_module.dart';
import '../../../rewards/domain/earned_achievement.dart';
import '../../../rewards/domain/earned_badge.dart';
import '../../../rewards/domain/reward_chain.dart';
import '../../domain/answer_result.dart';
import '../../domain/puzzle.dart';
import '../providers/game_session_provider.dart';
import '../providers/games_providers.dart';

const _grey = Color(0xFF5B6B7B);
const _green = Color(0xFF5DB84A);
const _greenEdge = Color(0xFF3F8A2F);
const _red = Color(0xFFE5484D);
const _redEdge = Color(0xFFA82A30);
const _blue = Color(0xFF2F9BD6);
const _blueEdge = Color(0xFF1E6FA0);
const _orange = Color(0xFFFF9F43);

/// The frame around every game: close button, lives, progress, timer,
/// combo, hints and the feedback sheet. A game only draws its puzzle.
class GamePlayScreen extends ConsumerStatefulWidget {
  const GamePlayScreen({super.key, required this.stageId});

  final String stageId;

  @override
  ConsumerState<GamePlayScreen> createState() => _GamePlayScreenState();
}

class _GamePlayScreenState extends ConsumerState<GamePlayScreen> {
  int _index = 0;
  Timer? _timer;
  bool _locked = false; // true while an answer is being checked or shown

  // Rewards earned during this stage, shown after the stage-complete screen.
  final List<EarnedBadge> _badges = [];
  final List<EarnedAchievement> _achievements = [];
  int? _leveledUpTo;

  @override
  void initState() {
    super.initState();
    Future.microtask(() => ref.read(gameSessionProvider.notifier).start());
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (mounted && !_locked) ref.read(gameSessionProvider.notifier).tick();
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  Future<AnswerResult> _submit(
    Puzzle puzzle,
    int total,
    Map<String, dynamic> answer,
  ) async {
    _locked = true;
    final session = ref.read(gameSessionProvider);
    final AnswerResult result;
    try {
      result = await ref
          .read(answerServiceProvider)
          .submitAnswer(
            puzzleId: puzzle.id,
            sessionId: session.sessionId,
            submissionId:
                '${session.sessionId}_${puzzle.id}_${session.answered}',
            answer: answer,
            timeTakenMs: session.elapsed.inMilliseconds,
            hintsUsed: session.hintsUsed,
          );
    } catch (_) {
      _locked = false;
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(
            content: Text('Could not check your answer. Try again.'),
          ),
        );
      }
      rethrow;
    }
    ref.read(gameSessionProvider.notifier).recordResult(result);
    if (result.leveledUp) _leveledUpTo = result.newLevel;
    for (final b in result.newBadges) {
      if (!_badges.any((e) => e.id == b.id)) _badges.add(b);
    }
    for (final a in result.newAchievements) {
      if (!_achievements.any((e) => e.id == a.id)) _achievements.add(a);
    }
    // Return first so the game can colour the answer, then show feedback.
    Future.microtask(() => _afterResult(result, total));
    return result;
  }

  Future<void> _afterResult(AnswerResult result, int total) async {
    if (!mounted) return;
    await _showFeedback(result);
    if (!mounted) return;

    final notifier = ref.read(gameSessionProvider.notifier);
    final s = ref.read(gameSessionProvider);

    if (s.finished) {
      await showDialog<void>(
        context: context,
        barrierDismissible: false,
        builder: (_) => AlertDialog(
          backgroundColor: Colors.white,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(24),
          ),
          title: const Text(
            'Out of lives',
            style: TextStyle(
              color: GameColors.ink,
              fontWeight: FontWeight.w900,
            ),
          ),
          content: const Text(
            'Take a breather and try the stage again.',
            style: TextStyle(color: _grey, fontWeight: FontWeight.w700),
          ),
          actions: [
            FilledButton(
              style: FilledButton.styleFrom(
                backgroundColor: GameColors.yellow,
                foregroundColor: GameColors.ink,
              ),
              onPressed: () => Navigator.of(context).pop(),
              child: const Text('Back to map'),
            ),
          ],
        ),
      );
      if (mounted) context.go('/home');
      return;
    }

    if (_index + 1 >= total) {
      final correct = s.correctCount;
      final stars = correct == total ? 3 : (correct >= total * 0.6 ? 2 : 1);
      final next = buildRewardChain(
        achievements: _achievements,
        badges: _badges,
        leveledUpTo: _leveledUpTo,
      );
      final url = Uri(
        path: '/stage-complete',
        queryParameters: {
          'stars': '$stars',
          'xp': '${s.xpEarned}',
          'accuracy': '${(100 * correct / total).round()}',
          'combo': '${s.comboCount < 1 ? 1 : s.comboCount}',
          if (next != null) 'next': next,
        },
      ).toString();
      context.pushReplacement(url);
      return;
    }

    notifier.nextPuzzle();
    setState(() {
      _index++;
      _locked = false;
    });
  }

  Future<void> _showFeedback(AnswerResult r) {
    final face = r.correct ? _green : _red;
    final edge = r.correct ? _greenEdge : _redEdge;
    return showModalBottomSheet<void>(
      context: context,
      isDismissible: false,
      enableDrag: false,
      backgroundColor: Colors.white,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(28)),
      ),
      builder: (sheetContext) => Padding(
        padding: const EdgeInsets.fromLTRB(24, 20, 24, 28),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Row(
              children: [
                Icon(
                  r.correct ? Icons.check_circle : Icons.cancel,
                  color: face,
                  size: 32,
                ),
                const SizedBox(width: 10),
                Text(
                  r.correct ? 'Correct!' : 'Not quite',
                  style: TextStyle(
                    fontSize: 24,
                    fontWeight: FontWeight.w900,
                    color: edge,
                  ),
                ),
                const Spacer(),
                if (r.correct)
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 10,
                      vertical: 4,
                    ),
                    decoration: BoxDecoration(
                      color: GameColors.yellow,
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: Text(
                      '+${r.xpAwarded} XP',
                      style: const TextStyle(
                        fontWeight: FontWeight.w900,
                        color: GameColors.ink,
                      ),
                    ),
                  ),
              ],
            ),
            if (r.explanation != null) ...[
              const SizedBox(height: 10),
              Text(
                r.explanation!,
                style: const TextStyle(
                  color: _grey,
                  fontWeight: FontWeight.w700,
                  height: 1.4,
                ),
              ),
            ],
            const SizedBox(height: 18),
            ChunkyButton(
              label: 'Continue',
              faceColor: face,
              edgeColor: edge,
              labelColor: Colors.white,
              onPressed: () => Navigator.of(sheetContext).pop(),
            ),
          ],
        ),
      ),
    );
  }

  Future<void> _hint(Puzzle puzzle) async {
    final notifier = ref.read(gameSessionProvider.notifier);
    final messenger = ScaffoldMessenger.of(context);
    if (!notifier.useHint(puzzle.maxHints)) {
      messenger.showSnackBar(const SnackBar(content: Text('No hints left')));
      return;
    }
    final number = ref.read(gameSessionProvider).hintsUsed;
    final text = await ref
        .read(answerServiceProvider)
        .getHint(puzzle.id, number);
    messenger.showSnackBar(
      SnackBar(content: Text('Hint: ${text ?? 'No more hints'}')),
    );
  }

  Future<void> _confirmQuit() async {
    final quit = await showDialog<bool>(
      context: context,
      builder: (_) => AlertDialog(
        backgroundColor: Colors.white,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        title: const Text(
          'Quit this stage?',
          style: TextStyle(color: GameColors.ink, fontWeight: FontWeight.w900),
        ),
        content: const Text(
          'Your progress in this stage will be lost.',
          style: TextStyle(color: _grey, fontWeight: FontWeight.w700),
        ),
        actions: [
          FilledButton(
            style: FilledButton.styleFrom(
              backgroundColor: GameColors.yellow,
              foregroundColor: GameColors.ink,
            ),
            onPressed: () => Navigator.of(context).pop(false),
            child: const Text('Keep playing'),
          ),
          TextButton(
            style: TextButton.styleFrom(foregroundColor: _redEdge),
            onPressed: () => Navigator.of(context).pop(true),
            child: const Text('Quit'),
          ),
        ],
      ),
    );
    if (quit == true && mounted) context.go('/home');
  }

  String _mmss(Duration d) =>
      '${d.inMinutes.toString().padLeft(2, '0')}:${(d.inSeconds % 60).toString().padLeft(2, '0')}';

  Widget _message(String text) => Container(
    margin: const EdgeInsets.all(24),
    padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 12),
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(20),
    ),
    child: Text(
      text,
      textAlign: TextAlign.center,
      style: const TextStyle(
        color: GameColors.ink,
        fontWeight: FontWeight.w800,
      ),
    ),
  );

  @override
  Widget build(BuildContext context) {
    final puzzlesAsync = ref.watch(stagePuzzlesProvider(widget.stageId));
    final session = ref.watch(gameSessionProvider);

    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: puzzlesAsync.when(
            loading: () => Center(child: GameLoader()),
            error: (e, _) =>
                Center(child: _message('Could not load puzzles: $e')),
            data: (puzzles) {
              if (puzzles.isEmpty) {
                return Center(child: _message('No puzzles in this stage yet.'));
              }
              final puzzle = puzzles[_index];
              final module = ref
                  .read(gameFactoryProvider)
                  .moduleFor(puzzle.type);
              final args = GameModuleArgs(
                puzzle: puzzle,
                session: session,
                submit: (answer) => _submit(puzzle, puzzles.length, answer),
                requestHint: () => _hint(puzzle),
              );

              return Padding(
                padding: const EdgeInsets.fromLTRB(20, 10, 20, 14),
                child: Column(
                  children: [
                    Row(
                      children: [
                        GestureDetector(
                          onTap: _confirmQuit,
                          child: Container(
                            width: 40,
                            height: 40,
                            decoration: BoxDecoration(
                              color: Colors.white,
                              shape: BoxShape.circle,
                              boxShadow: const [
                                BoxShadow(
                                  color: Color(0x33000000),
                                  offset: Offset(0, 3),
                                ),
                              ],
                            ),
                            child: const Icon(
                              Icons.close,
                              color: GameColors.ink,
                            ),
                          ),
                        ),
                        const SizedBox(width: 10),
                        for (var i = 0; i < 3; i++)
                          Icon(
                            i < session.livesLeft
                                ? Icons.favorite
                                : Icons.favorite_border,
                            size: 24,
                            color: i < session.livesLeft
                                ? const Color(0xFFFF4D6D)
                                : Colors.white,
                          ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: ClipRRect(
                            borderRadius: BorderRadius.circular(99),
                            child: LinearProgressIndicator(
                              value: _index / puzzles.length,
                              minHeight: 12,
                              color: const Color(0xFFFFB400),
                              backgroundColor: Colors.white,
                            ),
                          ),
                        ),
                        const SizedBox(width: 12),
                        _Pill(
                          icon: Icons.timer_outlined,
                          text: _mmss(session.elapsed),
                          color: _blue,
                        ),
                        if (session.comboCount > 1) ...[
                          const SizedBox(width: 6),
                          _Pill(
                            icon: Icons.bolt,
                            text: 'x${session.comboCount}',
                            color: _orange,
                          ),
                        ],
                      ],
                    ),
                    const SizedBox(height: 14),
                    Expanded(
                      child: SingleChildScrollView(
                        child: Container(
                          width: double.infinity,
                          padding: const EdgeInsets.all(16),
                          decoration: BoxDecoration(
                            color: const Color(0xFF1B2735),
                            borderRadius: BorderRadius.circular(24),
                            border: Border.all(color: Colors.white, width: 3),
                            boxShadow: const [
                              BoxShadow(
                                color: Color(0x33000000),
                                blurRadius: 12,
                                offset: Offset(0, 5),
                              ),
                            ],
                          ),
                          child: DefaultTextStyle.merge(
                            style: const TextStyle(color: Colors.white),
                            child: IgnorePointer(
                              ignoring: false,
                              child: module.build(context, args),
                            ),
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(height: 10),
                    SizedBox(
                      width: double.infinity,
                      child: ChunkyButton(
                        label:
                            'Hint (${puzzle.maxHints - session.hintsUsed} left)',
                        faceColor: _blue,
                        edgeColor: _blueEdge,
                        labelColor: Colors.white,
                        onPressed: () {
                          if (!_locked) args.requestHint();
                        },
                      ),
                    ),
                  ],
                ),
              );
            },
          ),
        ),
      ),
    );
  }
}

class _Pill extends StatelessWidget {
  const _Pill({required this.icon, required this.text, required this.color});

  final IconData icon;
  final String text;
  final Color color;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
    decoration: BoxDecoration(
      color: color,
      borderRadius: BorderRadius.circular(999),
      border: Border.all(color: Colors.white, width: 2),
    ),
    child: Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Icon(icon, size: 14, color: Colors.white),
        const SizedBox(width: 3),
        Text(
          text,
          style: const TextStyle(
            fontSize: 12,
            fontWeight: FontWeight.w900,
            color: Colors.white,
          ),
        ),
      ],
    ),
  );
}
