import 'dart:math' as math;

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../../core/router/app_routes.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/widgets/mito_logo.dart';
import '../../../auth/presentation/providers/auth_provider.dart';

/// The first screen: Mito codes on a laptop under a sunny sky while the app
/// wakes up. It stays for at least a couple of seconds and until the login
/// check ends, then hands over to the router.
class SplashScreen extends ConsumerStatefulWidget {
  const SplashScreen({super.key});

  @override
  ConsumerState<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends ConsumerState<SplashScreen>
    with TickerProviderStateMixin {
  static const _outline = Color(0xFF04080E);
  static const _brown = Color(0xFF4A2F00);
  static const _lines = [
    ('void main() {', Color(0xFF7DD3FC)),
    ('  print("Hi!");', Color(0xFFFFFFFF)),
    ('  levelUp();', Color(0xFF86EFAC)),
    ('}', Color(0xFF7DD3FC)),
  ];
  static const _messages = [
    'Waking Mito up...',
    'Compiling puzzles...',
    'Polishing the keyboard...',
    'Ready to code!',
  ];

  late final AnimationController _progress = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 3200),
  );
  late final AnimationController _type = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 4200),
  );
  late final AnimationController _drift = AnimationController(
    vsync: this,
    duration: const Duration(seconds: 24),
  )..repeat();

  bool _barDone = false;
  bool _left = false;

  @override
  void initState() {
    super.initState();
    _type.repeat();
    _progress.forward().whenComplete(() {
      _barDone = true;
      _tryLeave();
    });
  }

  @override
  void dispose() {
    _progress.dispose();
    _type.dispose();
    _drift.dispose();
    super.dispose();
  }

  void _tryLeave() {
    if (_left || !_barDone || !mounted) return;
    if (ref.read(authStateProvider).isLoading) return;
    _left = true;
    context.go(AppRoutes.welcome);
  }

  @override
  Widget build(BuildContext context) {
    ref.listen(authStateProvider, (_, _) => _tryLeave());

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
              width: 74,
              height: 74,
              decoration: BoxDecoration(
                color: AppColors.yellow,
                shape: BoxShape.circle,
                boxShadow: const [
                  BoxShadow(
                    color: Color(0x66FFD43B),
                    blurRadius: 36,
                    spreadRadius: 14,
                  ),
                ],
              ),
            ),
          ),
          LayoutBuilder(
            builder: (context, box) {
              return AnimatedBuilder(
                animation: _drift,
                builder: (context, _) {
                  final w = box.maxWidth;
                  final h = box.maxHeight;
                  Widget cloud(double offset, double top, double scale) {
                    final t = (_drift.value + offset) % 1;
                    return Positioned(
                      left: t * (w + 240) - 200,
                      top: h * top,
                      child: _cloud(scale),
                    );
                  }

                  return Stack(
                    children: [
                      cloud(0.05, 0.12, 1.0),
                      cloud(0.45, 0.25, 0.7),
                      cloud(0.75, 0.07, 0.85),
                    ],
                  );
                },
              );
            },
          ),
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
                    width: 260,
                    height: 250,
                    child: Stack(
                      alignment: Alignment.topCenter,
                      children: [
                        const Positioned(
                          top: 0,
                          child: MitoLogo(size: 130, animate: true),
                        ),
                        Positioned(top: 98, child: _laptop()),
                      ],
                    ),
                  ),
                  const SizedBox(height: 18),
                  _title(),
                  const SizedBox(height: 22),
                  AnimatedBuilder(
                    animation: _progress,
                    builder: (context, _) {
                      final p = Curves.easeInOut.transform(_progress.value);
                      final i = math.min(
                        _messages.length - 1,
                        (p * _messages.length).floor(),
                      );
                      return Column(
                        children: [
                          Container(
                            width: 240,
                            height: 18,
                            decoration: BoxDecoration(
                              color: const Color(0xB3FFFFFF),
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: _brown, width: 3),
                            ),
                            child: ClipRRect(
                              borderRadius: BorderRadius.circular(9),
                              child: Align(
                                alignment: Alignment.centerLeft,
                                child: FractionallySizedBox(
                                  widthFactor: p.clamp(0.04, 1.0),
                                  child: Container(color: AppColors.yellow),
                                ),
                              ),
                            ),
                          ),
                          const SizedBox(height: 12),
                          Text(
                            _messages[i],
                            style: const TextStyle(
                              color: _brown,
                              fontSize: 14,
                              fontWeight: FontWeight.w800,
                            ),
                          ),
                        ],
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

  // Yellow title with a brown outline, like the one on the Start screen.
  Widget _title() {
    const size = 40.0;
    return Stack(
      children: [
        Text(
          'CODEQUEST',
          style: TextStyle(
            fontSize: size,
            fontWeight: FontWeight.w900,
            letterSpacing: 2,
            foreground: Paint()
              ..style = PaintingStyle.stroke
              ..strokeWidth = 7
              ..strokeJoin = StrokeJoin.round
              ..color = _brown,
          ),
        ),
        const Text(
          'CODEQUEST',
          style: TextStyle(
            fontSize: size,
            fontWeight: FontWeight.w900,
            letterSpacing: 2,
            color: AppColors.yellow,
          ),
        ),
      ],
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

  // A small laptop whose screen types out code, with a blinking cursor.
  Widget _laptop() {
    return Column(
      children: [
        Container(
          width: 200,
          height: 120,
          padding: const EdgeInsets.fromLTRB(14, 12, 10, 8),
          decoration: BoxDecoration(
            color: const Color(0xFF111A2B),
            borderRadius: const BorderRadius.vertical(top: Radius.circular(14)),
            border: Border.all(color: _outline, width: 4),
          ),
          child: AnimatedBuilder(
            animation: _type,
            builder: (context, _) {
              final total = _lines.fold<int>(0, (a, l) => a + l.$1.length);
              final shown = (_type.value * 1.35 * total).floor().clamp(
                0,
                total,
              );
              final cursorOn = (_type.value * 4200 / 450).floor().isEven;
              var left = shown;
              final rows = <Widget>[];
              for (var i = 0; i < _lines.length; i++) {
                final text = _lines[i].$1;
                final n = left.clamp(0, text.length);
                left -= n;
                final upTo = _lines
                    .take(i + 1)
                    .fold<int>(0, (a, l) => a + l.$1.length);
                final isLast =
                    shown <= upTo && (i == 0 || shown > upTo - text.length);
                rows.add(
                  Text(
                    text.substring(0, n) + (isLast && cursorOn ? '|' : ''),
                    style: TextStyle(
                      color: _lines[i].$2,
                      fontFamily: 'monospace',
                      fontSize: 13,
                      fontWeight: FontWeight.w700,
                      height: 1.5,
                    ),
                  ),
                );
              }
              return Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: rows,
              );
            },
          ),
        ),
        Container(
          width: 236,
          height: 12,
          decoration: BoxDecoration(
            color: const Color(0xFFCBD5E1),
            borderRadius: const BorderRadius.vertical(
              bottom: Radius.circular(10),
            ),
            border: Border.all(color: _outline, width: 3),
          ),
        ),
      ],
    );
  }
}
