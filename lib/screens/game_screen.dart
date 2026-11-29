import 'dart:async';

import 'package:flutter/material.dart';

import '../core/widgets/chunky_button.dart';
import '../core/widgets/game_scene.dart';
import '../data/game_catalog.dart';
import '../engines/drag_buckets_engine.dart';
import '../engines/multiple_choice_engine.dart';
import '../engines/special_game_engines.dart';
import '../engines/typing_engine.dart';
import '../models/game_definition.dart';
import '../powerups/power_up_controller.dart';
import '../services/mini_game_rewards.dart';
import '../services/player_progress.dart';

const _outline = [
  Shadow(offset: Offset(-2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(-2, 2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, 3), color: GameColors.titleOutline),
];

const _board = Color(0xFF1B2735);
const _grey = Color(0xFF5B6B7B);
const _green = Color(0xFF50FA7B);
const _red = Color(0xFFE5484D);
const _orange = Color(0xFFFF9F43);
const _orangeEdge = Color(0xFFD9761A);
const _blue = Color(0xFF2F9BD6);
const _blueEdge = Color(0xFF1E6FA0);
const _purple = Color(0xFF8E6BD9);
const _purpleEdge = Color(0xFF5E3FB0);
const _pink = Color(0xFFFF79C6);
const _pinkEdge = Color(0xFFC24A94);

class GameScreen extends StatefulWidget {
  final GameDefinition game;

  const GameScreen({super.key, required this.game});

  @override
  State<GameScreen> createState() => _GameScreenState();
}

class _GameScreenState extends State<GameScreen> {
  PowerUpController powerUps = PowerUpController();
  Timer? timer;
  int secondsLeft = 60;
  int combo = 0;
  int engineKey = 0;
  bool? result;
  bool finished = false;
  bool skipped = false;
  bool freezeMessage = false;
  Set<String> hiddenOptions = {};

  @override
  void initState() {
    super.initState();
    _startTimer();
  }

  @override
  void dispose() {
    timer?.cancel();
    super.dispose();
  }

  void _startTimer() {
    timer?.cancel();
    timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (!mounted || finished || powerUps.timerFrozen) return;
      setState(() => secondsLeft--);
      if (secondsLeft <= 0) finish(false);
    });
  }

  void finish(bool correct) {
    if (finished) return;
    setState(() {
      result = correct;
      finished = true;
      if (correct) {
        combo++;
        PlayerProgress.instance.recordWin(
          widget.game.id,
          _xpReward(widget.game),
        );
      }
    });
    if (correct) _awardOnServer();
  }

  Future<void> _awardOnServer() async {
    final message = await MiniGameRewards.award(widget.game.id);
    if (!mounted) return;
    ScaffoldMessenger.of(context)
        .showSnackBar(SnackBar(content: Text(message)));
  }

  int _xpReward(GameDefinition game) {
    if (game.id == 'big_o_sprint') return 80;
    return game.difficulty == 'Hard' ? 100 : 50;
  }

  void answer(bool correct) {
    if (correct) {
      finish(true);
      return;
    }
    setState(() {
      combo = 0;
      if (powerUps.loseLife()) {
        result = false;
        finished = true;
      }
    });
    if (!finished && mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text('Not quite — one heart used. Try again!'),
          duration: Duration(milliseconds: 1100),
        ),
      );
    }
  }

  void useSkip() {
    if (powerUps.skipUsed || finished) return;
    setState(() {
      powerUps.useSkip();
      skipped = true;
      finished = true;
      result = false;
    });
  }

  void useFiftyFifty() {
    if (widget.game.mode != GameMode.multipleChoice ||
        powerUps.fiftyFiftyUsed ||
        finished) {
      return;
    }
    setState(() {
      powerUps.useFiftyFifty();
      final wrong =
          widget.game.options
              .where((option) => option != widget.game.answer)
              .toList()
            ..shuffle();
      hiddenOptions = wrong.take(wrong.length > 2 ? 2 : wrong.length).toSet();
    });
  }

  void useFreeze() {
    if (powerUps.freezeUsed || finished) return;
    setState(() {
      powerUps.useFreeze();
      freezeMessage = true;
    });
  }

  void useExtraLife() {
    if (powerUps.extraLifeUsed || finished) return;
    setState(() => powerUps.useExtraLife());
  }

  void replay() {
    setState(() {
      powerUps = PowerUpController();
      secondsLeft = 60;
      combo = 0;
      result = null;
      finished = false;
      skipped = false;
      freezeMessage = false;
      hiddenOptions = {};
      engineKey++;
    });
    _startTimer();
  }

  @override
  Widget build(BuildContext context) {
    final game = widget.game;
    final progress = secondsLeft / 60;
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Column(
            children: [
              _topBar(game),
              Expanded(
                child: Center(
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(maxWidth: 820),
                    child: ListView(
                      padding: const EdgeInsets.fromLTRB(18, 12, 18, 32),
                      children: [
                        _sessionStatus(progress),
                        const SizedBox(height: 16),
                        Container(
                          padding: const EdgeInsets.all(20),
                          decoration: BoxDecoration(
                            color: _board,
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
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.stretch,
                            children: [
                              Row(
                                children: [
                                  const Icon(
                                    Icons.terminal,
                                    color: _green,
                                    size: 18,
                                  ),
                                  const SizedBox(width: 8),
                                  Expanded(
                                    child: Text(
                                      game.category.toUpperCase(),
                                      style: const TextStyle(
                                        color: _green,
                                        fontFamily: 'monospace',
                                        fontSize: 12,
                                        fontWeight: FontWeight.w900,
                                        letterSpacing: 1.3,
                                      ),
                                    ),
                                  ),
                                  _difficultyBadge(game.difficulty),
                                ],
                              ),
                              const SizedBox(height: 17),
                              _prompt(game),
                              const SizedBox(height: 20),
                              if (!finished)
                                KeyedSubtree(
                                  key: ValueKey(engineKey),
                                  child: _gameplay(game),
                                )
                              else
                                _completion(game),
                            ],
                          ),
                        ),
                        if (!finished) ...[
                          const SizedBox(height: 16),
                          _powerUps(game),
                        ],
                      ],
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _topBar(GameDefinition game) => Padding(
    padding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
    child: Row(
      children: [
        GestureDetector(
          onTap: () => Navigator.of(context).maybePop(),
          child: Container(
            width: 46,
            height: 46,
            decoration: BoxDecoration(
              color: GameColors.yellow,
              shape: BoxShape.circle,
              border: Border.all(color: Colors.white, width: 3),
              boxShadow: const [
                BoxShadow(color: GameColors.yellowEdge, offset: Offset(0, 3)),
              ],
            ),
            child: const Icon(Icons.arrow_back_rounded, color: GameColors.ink),
          ),
        ),
        const SizedBox(width: 12),
        Expanded(
          child: Text(
            game.title,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: const TextStyle(
              fontSize: 24,
              fontWeight: FontWeight.w900,
              color: GameColors.title,
              shadows: _outline,
            ),
          ),
        ),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
          decoration: BoxDecoration(
            color: GameColors.yellow,
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: Colors.white, width: 2),
          ),
          child: Text(
            '+${game.difficulty == 'Hard' ? 100 : 50} XP',
            style: const TextStyle(
              color: GameColors.ink,
              fontWeight: FontWeight.w900,
            ),
          ),
        ),
      ],
    ),
  );

  Widget _sessionStatus(double progress) {
    final low = secondsLeft <= 10;
    return Container(
      padding: const EdgeInsets.all(15),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(22),
        boxShadow: const [
          BoxShadow(
            color: Color(0x33000000),
            blurRadius: 10,
            offset: Offset(0, 4),
          ),
        ],
      ),
      child: Column(
        children: [
          Row(
            children: [
              Row(
                children: List.generate(
                  powerUps.lives,
                  (_) => const Padding(
                    padding: EdgeInsets.only(right: 3),
                    child: Icon(
                      Icons.favorite,
                      size: 22,
                      color: Color(0xFFFF4D6D),
                    ),
                  ),
                ),
              ),
              const SizedBox(width: 6),
              Text(
                '${powerUps.lives}',
                style: const TextStyle(
                  fontWeight: FontWeight.w900,
                  color: GameColors.ink,
                ),
              ),
              const Spacer(),
              _chip(Icons.local_fire_department, '${combo}x COMBO', _orange),
              const SizedBox(width: 8),
              _chip(
                Icons.timer_outlined,
                '${secondsLeft}s',
                low ? _red : _blue,
              ),
              if (freezeMessage && !finished)
                IconButton(
                  tooltip: 'Resume timer',
                  onPressed: () => setState(() {
                    powerUps.unfreeze();
                    freezeMessage = false;
                  }),
                  icon: const Icon(Icons.play_arrow, color: _blue),
                ),
            ],
          ),
          const SizedBox(height: 12),
          ClipRRect(
            borderRadius: BorderRadius.circular(99),
            child: LinearProgressIndicator(
              value: progress.clamp(0, 1),
              minHeight: 12,
              backgroundColor: const Color(0xFFE6ECF3),
              valueColor: AlwaysStoppedAnimation(
                low ? _red : const Color(0xFFFFB400),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _chip(IconData icon, String text, Color color) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
    decoration: BoxDecoration(
      color: color,
      borderRadius: BorderRadius.circular(999),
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

  Widget _prompt(GameDefinition game) {
    final isOutputChallenge = game.id == 'predict_output';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          game.question,
          style: const TextStyle(
            fontSize: 20,
            height: 1.4,
            fontWeight: FontWeight.w900,
            color: Colors.white,
          ),
        ),
        if (isOutputChallenge) ...[
          const SizedBox(height: 13),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.all(15),
            decoration: BoxDecoration(
              color: const Color(0xFF111B27),
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: const Color(0xFF3A4D63), width: 2),
            ),
            child: const Text(
              'print(2 + 3 * 2)',
              style: TextStyle(
                color: Color(0xFFF1FA8C),
                fontSize: 15,
                fontFamily: 'monospace',
                height: 1.5,
              ),
            ),
          ),
        ],
      ],
    );
  }

  Widget _gameplay(GameDefinition game) {
    switch (game.mode) {
      case GameMode.multipleChoice:
        return MultipleChoiceEngine(
          question: '',
          options: game.options,
          correctAnswer: game.answer,
          hiddenOptions: hiddenOptions,
          onAnswered: answer,
        );
      case GameMode.typing:
        return TypingEngine(
          question: '',
          correctAnswer: game.answer,
          hint: game.hint,
          multiline: game.id == 'write_the_code',
          onAnswered: answer,
        );
      case GameMode.dragBuckets:
        return DragBucketsEngine(pairs: game.pairs, onCompleted: answer);
      case GameMode.hangman:
        return HangmanEngine(
          word: game.answer,
          question: '',
          onCompleted: answer,
        );
      case GameMode.codeLine:
        return CodeLineEngine(
          lines: game.codeLines,
          answer: game.answer,
          onAnswered: answer,
        );
      case GameMode.ordering:
        return OrderingEngine(correctOrder: game.sequence, onCompleted: answer);
      case GameMode.logicGate:
        return LogicGateEngine(
          gates: game.options,
          answer: game.answer,
          onAnswered: answer,
        );
      case GameMode.sorting:
        return SortingEngine(values: game.sortValues, onCompleted: answer);
      case GameMode.stack:
        final pushValues = game.sequence
            .where((operation) => operation.startsWith('PUSH '))
            .map((operation) => int.parse(operation.substring(5)))
            .toList();
        return StackEngine(
          pushValues: pushValues,
          expectedTop: int.parse(game.answer),
          onCompleted: answer,
        );
    }
  }

  Widget _completion(GameDefinition game) {
    final won = result == true;
    final nextIndex =
        (GameCatalog.games.indexOf(game) + 1) % GameCatalog.games.length;
    final nextGame = GameCatalog.games[nextIndex];
    return Column(
      children: [
        Icon(
          won
              ? Icons.emoji_events_rounded
              : skipped
              ? Icons.skip_next_rounded
              : Icons.sentiment_dissatisfied_rounded,
          size: 76,
          color: won ? const Color(0xFFFFC928) : const Color(0xFFFF6B6B),
        ),
        const SizedBox(height: 10),
        Text(
          won
              ? 'CHALLENGE CLEARED!'
              : skipped
              ? 'RUN SKIPPED'
              : 'RUN OVER',
          textAlign: TextAlign.center,
          style: const TextStyle(
            fontSize: 24,
            fontWeight: FontWeight.w900,
            letterSpacing: 1,
            color: Colors.white,
          ),
        ),
        const SizedBox(height: 7),
        Text(
          won
              ? 'You earned ${_xpReward(game)} XP'
              : 'Correct answer: ${game.answer.isEmpty ? 'review the explanation' : game.answer}',
          textAlign: TextAlign.center,
          style: const TextStyle(
            color: Color(0xFFFFC928),
            fontWeight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 8),
        Text(
          game.explanation,
          textAlign: TextAlign.center,
          style: const TextStyle(color: Color(0xFFB9C7D6), height: 1.4),
        ),
        const SizedBox(height: 20),
        ChunkyButton(
          label: 'Next challenge',
          faceColor: GameColors.yellow,
          edgeColor: GameColors.yellowEdge,
          labelColor: GameColors.ink,
          onPressed: () => Navigator.of(context).pushReplacement(
            MaterialPageRoute<void>(builder: (_) => GameScreen(game: nextGame)),
          ),
        ),
        const SizedBox(height: 12),
        ChunkyButton(
          label: 'Replay',
          faceColor: _blue,
          edgeColor: _blueEdge,
          labelColor: Colors.white,
          onPressed: replay,
        ),
        const SizedBox(height: 4),
        TextButton(
          style: TextButton.styleFrom(foregroundColor: Colors.white),
          onPressed: () => Navigator.of(context).pop(),
          child: const Text(
            'Game hub',
            style: TextStyle(fontWeight: FontWeight.w900),
          ),
        ),
      ],
    );
  }

  Widget _powerUps(GameDefinition game) => Container(
    padding: const EdgeInsets.all(16),
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(22),
      boxShadow: const [
        BoxShadow(
          color: Color(0x33000000),
          blurRadius: 10,
          offset: Offset(0, 4),
        ),
      ],
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'POWER-UPS',
          style: TextStyle(
            fontWeight: FontWeight.w900,
            fontSize: 11,
            letterSpacing: 1.2,
            color: _purpleEdge,
          ),
        ),
        const SizedBox(height: 11),
        Wrap(
          spacing: 10,
          runSpacing: 10,
          children: [
            _powerButton(
              'Skip',
              Icons.skip_next,
              powerUps.skipUsed,
              useSkip,
              _orange,
              _orangeEdge,
            ),
            _powerButton(
              '50/50',
              Icons.filter_2,
              powerUps.fiftyFiftyUsed || game.mode != GameMode.multipleChoice,
              useFiftyFifty,
              _purple,
              _purpleEdge,
            ),
            _powerButton(
              'Freeze',
              Icons.ac_unit,
              powerUps.freezeUsed,
              useFreeze,
              _blue,
              _blueEdge,
            ),
            _powerButton(
              'Extra life',
              Icons.favorite,
              powerUps.extraLifeUsed,
              useExtraLife,
              _pink,
              _pinkEdge,
            ),
          ],
        ),
        const SizedBox(height: 10),
        const Text(
          'Each boost can be used once per run.',
          style: TextStyle(
            color: _grey,
            fontSize: 11,
            fontWeight: FontWeight.w700,
          ),
        ),
      ],
    ),
  );

  Widget _powerButton(
    String label,
    IconData icon,
    bool disabled,
    VoidCallback action,
    Color face,
    Color edge,
  ) => GestureDetector(
    onTap: disabled ? null : action,
    child: Container(
      padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
      decoration: BoxDecoration(
        color: disabled ? const Color(0xFFD5DEE8) : face,
        borderRadius: BorderRadius.circular(16),
        boxShadow: [
          BoxShadow(
            color: disabled ? const Color(0xFFB7C4D2) : edge,
            offset: const Offset(0, 3),
          ),
        ],
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(
            icon,
            size: 17,
            color: disabled ? const Color(0xFF8FA3B8) : Colors.white,
          ),
          const SizedBox(width: 6),
          Text(
            label,
            style: TextStyle(
              fontWeight: FontWeight.w900,
              color: disabled ? const Color(0xFF8FA3B8) : Colors.white,
            ),
          ),
        ],
      ),
    ),
  );

  Widget _difficultyBadge(String difficulty) {
    final color = difficulty == 'Hard'
        ? _red
        : difficulty == 'Medium'
        ? _orange
        : const Color(0xFF5DB84A);
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
      decoration: BoxDecoration(
        color: color,
        borderRadius: BorderRadius.circular(30),
      ),
      child: Text(
        difficulty.toUpperCase(),
        style: const TextStyle(
          color: Colors.white,
          fontSize: 9,
          fontWeight: FontWeight.w900,
          letterSpacing: .5,
        ),
      ),
    );
  }
}

class HangmanEngine extends StatefulWidget {
  final String word;
  final String question;
  final ValueChanged<bool> onCompleted;

  const HangmanEngine({
    super.key,
    required this.word,
    required this.question,
    required this.onCompleted,
  });

  @override
  State<HangmanEngine> createState() => _HangmanEngineState();
}

class _HangmanEngineState extends State<HangmanEngine> {
  final Set<String> guessed = {};
  int mistakes = 0;
  static const maxMistakes = 6;
  bool ended = false;

  @override
  Widget build(BuildContext context) {
    final letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          widget.word
              .split('')
              .map((letter) => guessed.contains(letter) ? letter : '_')
              .join(' '),
          textAlign: TextAlign.center,
          style: const TextStyle(
            color: _green,
            fontSize: 28,
            letterSpacing: 3,
            fontWeight: FontWeight.w900,
            fontFamily: 'monospace',
          ),
        ),
        const SizedBox(height: 8),
        Text(
          'MISSES  $mistakes / $maxMistakes',
          textAlign: TextAlign.center,
          style: const TextStyle(
            color: Color(0xFFFF6B6B),
            fontWeight: FontWeight.w800,
          ),
        ),
        const SizedBox(height: 14),
        Wrap(
          alignment: WrapAlignment.center,
          spacing: 5,
          runSpacing: 5,
          children: letters
              .map(
                (letter) => SizedBox(
                  width: 39,
                  height: 42,
                  child: FilledButton(
                    style: FilledButton.styleFrom(
                      padding: EdgeInsets.zero,
                      backgroundColor: _purple,
                      foregroundColor: Colors.white,
                      disabledBackgroundColor: const Color(0xFF3A4D63),
                      disabledForegroundColor: const Color(0xFF7F93A8),
                    ),
                    onPressed: guessed.contains(letter) || ended
                        ? null
                        : () {
                            setState(() {
                              guessed.add(letter);
                              if (!widget.word.contains(letter)) mistakes++;
                              if (widget.word
                                  .split('')
                                  .every(guessed.contains)) {
                                ended = true;
                                widget.onCompleted(true);
                              } else if (mistakes >= maxMistakes) {
                                ended = true;
                                widget.onCompleted(false);
                              }
                            });
                          },
                    child: Text(letter),
                  ),
                ),
              )
              .toList(),
        ),
      ],
    );
  }
}
