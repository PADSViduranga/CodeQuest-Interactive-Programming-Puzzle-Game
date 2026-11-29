import 'package:flutter/material.dart';

import '../../../../core/widgets/celebration_background.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';

const _outline = [
  Shadow(offset: Offset(-2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(-2, 2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, 3), color: GameColors.titleOutline),
];

class LevelUpScreen extends StatelessWidget {
  const LevelUpScreen({super.key, required this.level, this.next});

  final int level;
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
                Container(
                  width: 190,
                  height: 190,
                  decoration: BoxDecoration(
                    shape: BoxShape.circle,
                    color: const Color(0xFF8E6BD9),
                    border: Border.all(color: Colors.white, width: 7),
                    boxShadow: const [
                      BoxShadow(color: Color(0xFF5E3FB0), offset: Offset(0, 8)),
                      BoxShadow(color: Color(0x66FFFFFF), blurRadius: 30),
                    ],
                  ),
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Text(
                        'LEVEL',
                        style: TextStyle(
                          fontSize: 14,
                          fontWeight: FontWeight.w900,
                          letterSpacing: 2,
                          color: Colors.white,
                        ),
                      ),
                      Text(
                        '$level',
                        style: const TextStyle(
                          fontSize: 76,
                          fontWeight: FontWeight.w900,
                          height: 1,
                          color: Colors.white,
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 26),
                const Text(
                  'You levelled up!',
                  style: TextStyle(
                    fontSize: 32,
                    fontWeight: FontWeight.w900,
                    color: GameColors.title,
                    shadows: _outline,
                  ),
                ),
                const SizedBox(height: 20),
                const Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    _Reward('+1 Freeze', Color(0xFF2F9BD6), Color(0xFF1E6FA0)),
                    SizedBox(width: 8),
                    _Reward('+1 Hint', Color(0xFFFF9F43), Color(0xFFD9761A)),
                    SizedBox(width: 8),
                    _Reward('+1 Life', Color(0xFFFF79C6), Color(0xFFC24A94)),
                  ],
                ),
                const Spacer(),
                ChunkyButton(
                  label: 'Awesome!',
                  large: true,
                  faceColor: GameColors.yellow,
                  edgeColor: GameColors.yellowEdge,
                  labelColor: GameColors.ink,
                  onPressed: () => goNext(context, next),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _Reward extends StatelessWidget {
  const _Reward(this.text, this.face, this.edge);

  final String text;
  final Color face;
  final Color edge;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
    decoration: BoxDecoration(
      color: face,
      borderRadius: BorderRadius.circular(999),
      border: Border.all(color: Colors.white, width: 2),
      boxShadow: [BoxShadow(color: edge, offset: const Offset(0, 3))],
    ),
    child: Text(
      text,
      style: const TextStyle(
        fontWeight: FontWeight.w900,
        fontSize: 13,
        color: Colors.white,
      ),
    ),
  );
}
