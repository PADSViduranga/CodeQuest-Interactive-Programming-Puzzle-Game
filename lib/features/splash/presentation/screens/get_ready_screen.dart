import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/widgets/mito_logo.dart';

/// A short "Get ready!" page shown after Play is tapped. Mito runs on the
/// spot while speed lines whoosh past, then the player moves on.
class GetReadyScreen extends StatefulWidget {
  const GetReadyScreen({super.key});

  @override
  State<GetReadyScreen> createState() => _GetReadyScreenState();
}

class _GetReadyScreenState extends State<GetReadyScreen>
    with TickerProviderStateMixin {
  static const _brown = Color(0xFF4A2F00);

  late final AnimationController _run = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 560),
  )..repeat();
  late final AnimationController _total = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 1800),
  );

  @override
  void initState() {
    super.initState();
    _total.forward().whenComplete(() {
      if (mounted) context.go(AppRoutes.chooseLanguage);
    });
  }

  @override
  void dispose() {
    _run.dispose();
    _total.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [Color(0xFF8FD3FF), Color(0xFFD4EEFF)],
          ),
        ),
        child: Stack(
          children: [
            Positioned(
              left: -80,
              right: -80,
              bottom: -90,
              height: 280,
              child: Container(
                decoration: const BoxDecoration(
                  color: Color(0xFF58B947),
                  borderRadius: BorderRadius.vertical(
                    top: Radius.elliptical(500, 140),
                  ),
                ),
              ),
            ),
            LayoutBuilder(
              builder: (context, box) {
                return AnimatedBuilder(
                  animation: _run,
                  builder: (context, _) {
                    final w = box.maxWidth;
                    final h = box.maxHeight;
                    final lines = <Widget>[];
                    for (var i = 0; i < 4; i++) {
                      final t = (_run.value + i / 4) % 1;
                      lines.add(
                        Positioned(
                          left: w - t * (w + 90),
                          top: h * (0.34 + 0.07 * i),
                          child: Container(
                            width: 70 - i * 8,
                            height: 6,
                            decoration: BoxDecoration(
                              color: const Color(0xCCFFFFFF),
                              borderRadius: BorderRadius.circular(3),
                            ),
                          ),
                        ),
                      );
                    }
                    return Stack(children: lines);
                  },
                );
              },
            ),
            Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  AnimatedBuilder(
                    animation: _run,
                    builder: (context, _) {
                      final a = _run.value * 2 * math.pi;
                      final hop = math.sin(a).abs();
                      return Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Transform.translate(
                            offset: Offset(0, -26 * hop),
                            child: Transform.rotate(
                              angle: 0.08 * math.sin(a),
                              child: const MitoLogo(size: 150),
                            ),
                          ),
                          const SizedBox(height: 4),
                          Container(
                            width: 90 - 30 * hop,
                            height: 12,
                            decoration: BoxDecoration(
                              color: const Color(0x33000000),
                              borderRadius: BorderRadius.circular(8),
                            ),
                          ),
                        ],
                      );
                    },
                  ),
                  const SizedBox(height: 28),
                  const Text(
                    'Get ready!',
                    style: TextStyle(
                      color: _brown,
                      fontSize: 34,
                      fontWeight: FontWeight.w900,
                      letterSpacing: 1,
                    ),
                  ),
                  const SizedBox(height: 8),
                  AnimatedBuilder(
                    animation: _total,
                    builder: (context, _) {
                      final dots = '.' * (1 + (_total.value * 6).floor() % 3);
                      return Text(
                        'Loading your world$dots',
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
          ],
        ),
      ),
    );
  }
}
