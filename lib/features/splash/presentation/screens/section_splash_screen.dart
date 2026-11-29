import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/widgets/mito_logo.dart';

/// A short transition page shown when a Start screen button is tapped.
/// Mito holds a prop that matches the button, then the player moves on.
class SectionSplashScreen extends StatefulWidget {
  const SectionSplashScreen({super.key, required this.kind});

  /// profile, rankings or progress.
  final String kind;

  @override
  State<SectionSplashScreen> createState() => _SectionSplashScreenState();
}

class _SectionSplashScreenState extends State<SectionSplashScreen>
    with TickerProviderStateMixin {
  static const _brown = Color(0xFF4A2F00);

  late final AnimationController _t = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 2000),
  );
  late final AnimationController _loop = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 900),
  )..repeat();

  ({String title, String sub, String dest, IconData icon, Color color})
  get _cfg {
    switch (widget.kind) {
      case 'profile':
        return (
          title: 'Your Profile',
          sub: 'Getting your badge ready',
          dest: AppRoutes.profile,
          icon: Icons.person_rounded,
          color: const Color(0xFF8B66D9),
        );
      case 'rankings':
        return (
          title: 'Rankings',
          sub: 'Counting the points',
          dest: AppRoutes.leaderboard,
          icon: Icons.emoji_events_rounded,
          color: const Color(0xFFFF9A3D),
        );
      default:
        return (
          title: 'Your Progress',
          sub: 'Drawing your chart',
          dest: AppRoutes.progress,
          icon: Icons.bar_chart_rounded,
          color: const Color(0xFF3A9AD9),
        );
    }
  }

  @override
  void initState() {
    super.initState();
    final known = const {
      'profile',
      'rankings',
      'progress',
    }.contains(widget.kind);
    _t.forward().whenComplete(() {
      if (mounted) context.go(known ? _cfg.dest : AppRoutes.start);
    });
  }

  @override
  void dispose() {
    _t.dispose();
    _loop.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final cfg = _cfg;
    return Scaffold(
      body: Stack(
        children: [
          Container(
            decoration: const BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [Color(0xFF8FD3FF), Color(0xFFD4EEFF)],
              ),
            ),
          ),
          Positioned(
            top: 50,
            right: 56,
            child: Container(
              width: 64,
              height: 64,
              decoration: const BoxDecoration(
                color: AppColors.yellow,
                shape: BoxShape.circle,
                boxShadow: [
                  BoxShadow(
                    color: Color(0x66FFD43B),
                    blurRadius: 30,
                    spreadRadius: 10,
                  ),
                ],
              ),
            ),
          ),
          Positioned(top: 90, left: 40, child: _cloud(1.0)),
          Positioned(top: 170, right: 30, child: _cloud(0.7)),
          Positioned(
            left: -120,
            right: -120,
            bottom: -110,
            height: 300,
            child: Container(
              decoration: const BoxDecoration(
                color: Color(0xFF7CCB5B),
                borderRadius: BorderRadius.vertical(
                  top: Radius.elliptical(700, 150),
                ),
              ),
            ),
          ),
          Positioned(
            left: -60,
            right: -200,
            bottom: -150,
            height: 280,
            child: Container(
              decoration: const BoxDecoration(
                color: Color(0xFF58B947),
                borderRadius: BorderRadius.vertical(
                  top: Radius.elliptical(700, 130),
                ),
              ),
            ),
          ),
          SafeArea(
            child: Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  SizedBox(
                    width: 280,
                    height: 190,
                    child: AnimatedBuilder(
                      animation: Listenable.merge([_t, _loop]),
                      builder: (context, _) {
                        final pop = Curves.elasticOut.transform(
                          (_t.value / 0.45).clamp(0.0, 1.0),
                        );
                        final bob = math.sin(_loop.value * 2 * math.pi) * 5;
                        return Stack(
                          alignment: Alignment.center,
                          children: [
                            const Positioned(
                              left: 30,
                              top: 20,
                              child: MitoLogo(size: 140, animate: true),
                            ),
                            Positioned(
                              right: 14,
                              top: 14 + bob,
                              child: Transform.scale(
                                scale: pop,
                                child: Container(
                                  width: 76,
                                  height: 76,
                                  decoration: BoxDecoration(
                                    color: cfg.color,
                                    shape: BoxShape.circle,
                                    border: Border.all(
                                      color: Colors.white,
                                      width: 5,
                                    ),
                                    boxShadow: const [
                                      BoxShadow(
                                        color: Color(0x44000000),
                                        blurRadius: 0,
                                        offset: Offset(0, 5),
                                      ),
                                    ],
                                  ),
                                  child: Icon(
                                    cfg.icon,
                                    color: Colors.white,
                                    size: 40,
                                  ),
                                ),
                              ),
                            ),
                          ],
                        );
                      },
                    ),
                  ),
                  const SizedBox(height: 18),
                  Text(
                    cfg.title,
                    style: const TextStyle(
                      color: _brown,
                      fontSize: 32,
                      fontWeight: FontWeight.w900,
                      letterSpacing: 1,
                    ),
                  ),
                  const SizedBox(height: 6),
                  AnimatedBuilder(
                    animation: _t,
                    builder: (context, _) {
                      final dots = '.' * (1 + (_t.value * 6).floor() % 3);
                      return Text(
                        '${cfg.sub}$dots',
                        style: const TextStyle(
                          color: _brown,
                          fontSize: 15,
                          fontWeight: FontWeight.w700,
                        ),
                      );
                    },
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _cloud(double scale) {
    const c = Color(0xE6FFFFFF);
    return SizedBox(
      width: 150 * scale,
      height: 60 * scale,
      child: Stack(
        children: [
          Positioned(
            left: 0,
            bottom: 0,
            child: Container(
              width: 150 * scale,
              height: 34 * scale,
              decoration: BoxDecoration(
                color: c,
                borderRadius: BorderRadius.circular(20 * scale),
              ),
            ),
          ),
          Positioned(
            left: 30 * scale,
            bottom: 12 * scale,
            child: Container(
              width: 50 * scale,
              height: 46 * scale,
              decoration: const BoxDecoration(color: c, shape: BoxShape.circle),
            ),
          ),
          Positioned(
            left: 70 * scale,
            bottom: 12 * scale,
            child: Container(
              width: 40 * scale,
              height: 36 * scale,
              decoration: const BoxDecoration(color: c, shape: BoxShape.circle),
            ),
          ),
        ],
      ),
    );
  }
}
