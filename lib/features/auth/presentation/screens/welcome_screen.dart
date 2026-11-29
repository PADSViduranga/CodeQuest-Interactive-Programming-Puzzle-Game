import '../../../../core/widgets/splash_overlay.dart';

import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/widgets/chunky_button.dart';
import '../../../../core/widgets/game_scene.dart';
import '../../../../core/widgets/mito_logo.dart';

const _outline = [
  Shadow(offset: Offset(-2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(-2, 2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, 3), color: GameColors.titleOutline),
];

class WelcomeScreen extends StatelessWidget {
  const WelcomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: GameScene(
        child: SafeArea(
          child: Stack(
            children: [
              Center(
                child: ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 420),
                  child: ListView(
                    shrinkWrap: true,
                    padding: const EdgeInsets.all(28),
                    children: [
                      Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const _PopIn(
                            duration: Duration(milliseconds: 1000),
                            curve: Interval(
                              0.5,
                              1.0,
                              curve: Curves.easeOutBack,
                            ),
                            child: _SpeechBubble('Ready to code?'),
                          ),
                          const SizedBox(height: 4),
                          const _PopIn(
                            duration: Duration(milliseconds: 800),
                            curve: Curves.elasticOut,
                            child: MitoLogo(size: 150, animate: true),
                          ),
                          const SizedBox(height: 12),
                          const Text(
                            'CodeQuest',
                            style: TextStyle(
                              fontSize: 40,
                              fontWeight: FontWeight.w900,
                              color: GameColors.title,
                              shadows: _outline,
                            ),
                          ),
                          const SizedBox(height: 8),
                          const Text(
                            'Solve puzzles, win XP and learn to code with Mito.',
                            textAlign: TextAlign.center,
                            style: TextStyle(
                              fontSize: 15,
                              height: 1.4,
                              fontWeight: FontWeight.w700,
                              color: GameColors.ink,
                            ),
                          ),
                          const SizedBox(height: 36),
                          ChunkyButton(
                            label: 'GET STARTED',
                            faceColor: GameColors.yellow,
                            edgeColor: GameColors.yellowEdge,
                            labelColor: GameColors.ink,
                            large: true,
                            onPressed: () => runWithSplash(
                              context,
                              SplashKind.register,
                              () => context.push('/register'),
                            ),
                          ),
                          const SizedBox(height: 14),
                          ChunkyButton(
                            label: 'I ALREADY HAVE AN ACCOUNT',
                            faceColor: const Color(0xFF8E6BD9),
                            edgeColor: const Color(0xFF5E3FB0),
                            labelColor: Colors.white,
                            onPressed: () => runWithSplash(
                              context,
                              SplashKind.login,
                              () => context.push('/login'),
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Scales and fades its child in once, when it first appears.
class _PopIn extends StatelessWidget {
  const _PopIn({
    required this.child,
    required this.duration,
    required this.curve,
  });

  final Widget child;
  final Duration duration;
  final Curve curve;

  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0, end: 1),
      duration: duration,
      curve: curve,
      child: child,
      builder: (context, v, child) => Opacity(
        opacity: v.clamp(0.0, 1.0),
        child: Transform.scale(scale: v, child: child),
      ),
    );
  }
}

class _SpeechBubble extends StatelessWidget {
  const _SpeechBubble(this.text);

  final String text;

  @override
  Widget build(BuildContext context) {
    const border = BorderSide(color: GameColors.yellowEdge, width: 3);
    return Column(
      children: [
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 9),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(18),
            border: Border.fromBorderSide(border),
          ),
          child: const Text(
            'Ready to code?',
            style: TextStyle(
              fontSize: 15,
              fontWeight: FontWeight.w900,
              color: GameColors.ink,
            ),
          ),
        ),
        Transform.translate(
          offset: const Offset(0, -7),
          child: Transform.rotate(
            angle: math.pi / 4,
            child: Container(
              width: 12,
              height: 12,
              decoration: const BoxDecoration(
                color: Colors.white,
                border: Border(right: border, bottom: border),
              ),
            ),
          ),
        ),
      ],
    );
  }
}
