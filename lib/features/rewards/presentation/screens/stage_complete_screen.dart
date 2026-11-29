import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/celebration_background.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';

const _outline = [
  Shadow(offset: Offset(-2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(-2, 2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, 3), color: GameColors.titleOutline),
];

class StageCompleteScreen extends StatelessWidget {
  const StageCompleteScreen({
    super.key,
    required this.stars,
    required this.xp,
    required this.accuracy,
    required this.combo,
    this.next,
  });

  final int stars;
  final int xp;
  final int accuracy;
  final int combo;
  final String? next;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24, 12, 24, 20),
            child: Column(
              children: [
                const Spacer(),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    for (var i = 0; i < 3; i++)
                      Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 5),
                        child: Icon(
                          Icons.star_rounded,
                          size: i == 1 ? 80 : 60,
                          color: i < stars
                              ? const Color(0xFFFFC928)
                              : const Color(0x88FFFFFF),
                          shadows: const [
                            Shadow(
                              color: GameColors.titleOutline,
                              offset: Offset(0, 3),
                            ),
                          ],
                        ),
                      ),
                  ],
                ),
                const SizedBox(height: 12),
                const Text(
                  'Stage clear!',
                  style: TextStyle(
                    fontSize: 38,
                    fontWeight: FontWeight.w900,
                    color: GameColors.title,
                    shadows: _outline,
                  ),
                ),
                const SizedBox(height: 22),
                Row(
                  children: [
                    Expanded(
                      child: _Stat(
                        '+$xp',
                        'XP earned',
                        const Color(0xFFD9761A),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: _Stat(
                        '$accuracy%',
                        'Accuracy',
                        const Color(0xFF3F8A2F),
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: _Stat(
                        'x$combo',
                        'Best combo',
                        const Color(0xFFC24A94),
                      ),
                    ),
                  ],
                ),
                const Spacer(),
                ChunkyButton(
                  label: 'Continue',
                  large: true,
                  faceColor: GameColors.yellow,
                  edgeColor: GameColors.yellowEdge,
                  labelColor: GameColors.ink,
                  onPressed: () => goNext(context, next),
                ),
                const SizedBox(height: 8),
                TextButton(
                  style: TextButton.styleFrom(
                    foregroundColor: const Color(0xFF5E3FB0),
                  ),
                  onPressed: () => context.go('/home'),
                  child: const Text(
                    'Back to map',
                    style: TextStyle(fontWeight: FontWeight.w900),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _Stat extends StatelessWidget {
  const _Stat(this.value, this.label, this.color);

  final String value;
  final String label;
  final Color color;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(vertical: 14),
    decoration: BoxDecoration(
      color: Colors.white,
      borderRadius: BorderRadius.circular(20),
      boxShadow: [BoxShadow(color: color, offset: const Offset(0, 4))],
    ),
    child: Column(
      children: [
        Text(
          value,
          style: TextStyle(
            fontSize: 24,
            fontWeight: FontWeight.w900,
            color: color,
          ),
        ),
        const SizedBox(height: 2),
        const SizedBox(height: 0),
        Text(
          label,
          style: const TextStyle(
            fontSize: 11,
            fontWeight: FontWeight.w800,
            color: Color(0xFF5B6B7B),
          ),
        ),
      ],
    ),
  );
}
