import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'mito_logo.dart';

/// False under flutter test, so endless animations never block pumpAndSettle.
bool get gameMotionOn =>
    !WidgetsBinding.instance.runtimeType.toString().contains('Test');

/// Mito walks in from the left along the hills, stops to float and blink, then
/// walks off to the right. Repeats every 16 seconds.
class MitoWalker extends StatefulWidget {
  const MitoWalker({super.key});

  @override
  State<MitoWalker> createState() => _MitoWalkerState();
}

class _MitoWalkerState extends State<MitoWalker>
    with SingleTickerProviderStateMixin {
  late final AnimationController _c = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 16),
  )..repeat();

  @override
  void dispose() {
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return AnimatedBuilder(
      animation: _c,
      builder: (context, _) {
        final t = _c.value;
        double x;
        var walking = true;
        if (t < 0.3) {
          x = -0.2 + 0.62 * Curves.easeOut.transform(t / 0.3);
        } else if (t < 0.55) {
          x = 0.42;
          walking = false;
        } else if (t < 0.85) {
          x = 0.42 + 0.78 * Curves.easeIn.transform((t - 0.55) / 0.3);
        } else {
          x = 1.3;
          walking = false;
        }
        final hop = walking ? math.sin(t * 2 * math.pi * 36).abs() * 7 : 0.0;
        return Align(
          alignment: Alignment(-1 + 2 * x, 0.86),
          child: Transform.translate(
            offset: Offset(0, -hop),
            child: const MitoLogo(size: 56, animate: true),
          ),
        );
      },
    );
  }
}

/// Loading animation: Mito inside a spinning yellow ring.
class GameLoader extends StatelessWidget {
  const GameLoader({super.key, this.size = 92});

  final double size;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Column(
        mainAxisSize: MainAxisSize.min,
        children: [
          SizedBox(
            width: size,
            height: size,
            child: Stack(
              alignment: Alignment.center,
              children: [
                const SizedBox.expand(
                  child: CircularProgressIndicator(
                    strokeWidth: 6,
                    color: Color(0xFFFFD43B),
                    backgroundColor: Color(0x99FFFFFF),
                  ),
                ),
                MitoLogo(size: size * 0.6, animate: gameMotionOn),
              ],
            ),
          ),
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.92),
              borderRadius: BorderRadius.circular(10),
            ),
            child: const Text(
              'Loading...',
              style: TextStyle(
                fontFamily: 'monospace',
                fontSize: 12,
                fontWeight: FontWeight.w800,
                color: Color(0xFF4A3000),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
