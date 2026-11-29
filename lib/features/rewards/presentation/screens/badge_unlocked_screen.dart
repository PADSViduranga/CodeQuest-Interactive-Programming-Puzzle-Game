import 'dart:math' as math;

import 'package:flutter/material.dart';

import '../../../../core/widgets/celebration_background.dart';
import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';

class BadgeUnlockedScreen extends StatelessWidget {
  const BadgeUnlockedScreen({
    super.key,
    required this.name,
    required this.description,
    this.next,
    this.label = 'BADGE UNLOCKED',
  });

  final String name;
  final String description;
  final String? next;
  final String label;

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
                Transform.rotate(
                  angle: 8 * math.pi / 180,
                  child: Container(
                    width: 156,
                    height: 156,
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(44),
                      gradient: const LinearGradient(
                        colors: [GameColors.yellow, Color(0xFFFF8A4C)],
                        begin: Alignment.topLeft,
                        end: Alignment.bottomRight,
                      ),
                      border: Border.all(color: Colors.white, width: 6),
                      boxShadow: const [
                        BoxShadow(
                          color: GameColors.yellowEdge,
                          offset: Offset(0, 8),
                        ),
                        BoxShadow(color: Color(0x66FFFFFF), blurRadius: 30),
                      ],
                    ),
                    child: Transform.rotate(
                      angle: -8 * math.pi / 180,
                      child: const Icon(
                        Icons.local_fire_department_rounded,
                        size: 82,
                        color: Colors.white,
                      ),
                    ),
                  ),
                ),
                const SizedBox(height: 28),
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(18),
                  decoration: BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.circular(24),
                    boxShadow: const [
                      BoxShadow(
                        color: Color(0x33000000),
                        blurRadius: 12,
                        offset: Offset(0, 5),
                      ),
                    ],
                  ),
                  child: Column(
                    children: [
                      Text(
                        label,
                        style: const TextStyle(
                          fontSize: 12,
                          fontWeight: FontWeight.w900,
                          letterSpacing: 1.6,
                          color: Color(0xFFD9761A),
                        ),
                      ),
                      const SizedBox(height: 6),
                      Text(
                        name,
                        textAlign: TextAlign.center,
                        style: const TextStyle(
                          fontSize: 30,
                          fontWeight: FontWeight.w900,
                          color: GameColors.ink,
                        ),
                      ),
                      const SizedBox(height: 8),
                      Text(
                        description,
                        textAlign: TextAlign.center,
                        style: const TextStyle(
                          color: Color(0xFF5B6B7B),
                          fontWeight: FontWeight.w700,
                        ),
                      ),
                    ],
                  ),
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
              ],
            ),
          ),
        ),
      ),
    );
  }
}
