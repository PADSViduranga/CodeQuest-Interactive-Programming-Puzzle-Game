import 'package:flutter/material.dart';

import 'game_motion.dart';

/// The Farm Flip style colors shared by the game-style pages.
class GameColors {
  GameColors._();

  static const skyTop = Color(0xFF8ED4FF);
  static const skyBottom = Color(0xFFD8F0FF);
  static const yellow = Color(0xFFFFD43B);
  static const yellowEdge = Color(0xFFE0A100);
  static const title = Color(0xFFFFC928);
  static const titleOutline = Color(0xFF7A4B00);
  static const ink = Color(0xFF4A3000);
  static const cream = Color(0xFFFFF6D6);
}

/// A bright face color with a darker edge for the 3D look.
class GameTone {
  const GameTone(this.face, this.edge);

  final Color face;
  final Color edge;

  static const yellow = GameTone(GameColors.yellow, GameColors.yellowEdge);
  static const purple = GameTone(Color(0xFF8E6BD9), Color(0xFF5E3FB0));
  static const orange = GameTone(Color(0xFFFF9F43), Color(0xFFD9761A));
  static const blue = GameTone(Color(0xFF2F9BD6), Color(0xFF1E6FA0));
  static const green = GameTone(Color(0xFF5DB84A), Color(0xFF3F8A2F));
  static const red = GameTone(Color(0xFFE5484D), Color(0xFFA82A30));
  static const pink = GameTone(Color(0xFFFF79C6), Color(0xFFC24A94));
  static const grey = GameTone(Color(0xFFB7C7D6), Color(0xFF8FA3B8));
}

/// Bright cartoon backdrop: sky, sun, clouds, hills, trees, a barn, a pond,
/// a fence and flowers. [child] is drawn on top of it.
class GameScene extends StatelessWidget {
  const GameScene({super.key, required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        const Positioned.fill(
          child: DecoratedBox(
            decoration: BoxDecoration(
              gradient: LinearGradient(
                begin: Alignment.topCenter,
                end: Alignment.bottomCenter,
                colors: [GameColors.skyTop, GameColors.skyBottom],
              ),
            ),
          ),
        ),
        const Positioned.fill(
          child: IgnorePointer(child: CustomPaint(painter: _ScenePainter())),
        ),
        if (gameMotionOn)
          const Positioned.fill(child: IgnorePointer(child: MitoWalker())),
        Positioned.fill(child: child),
      ],
    );
  }
}

class _ScenePainter extends CustomPainter {
  const _ScenePainter();

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width;
    final h = size.height;
    Paint fill(int argb) => Paint()..color = Color(argb);

    // Sun.
    canvas.drawCircle(Offset(w * 0.55, h * 0.07), 34, fill(0x33FFD43B));
    canvas.drawCircle(Offset(w * 0.55, h * 0.07), 22, fill(0xFFFFD43B));

    final cloud = fill(0xE6FFFFFF);
    void puff(double x, double y, double s) {
      canvas.drawOval(
        Rect.fromCenter(center: Offset(x, y), width: 120 * s, height: 38 * s),
        cloud,
      );
      canvas.drawOval(
        Rect.fromCenter(
          center: Offset(x + 28 * s, y - 14 * s),
          width: 70 * s,
          height: 38 * s,
        ),
        cloud,
      );
    }

    puff(w * 0.2, h * 0.1, 1);
    puff(w * 0.8, h * 0.17, 0.8);

    final far = Path()
      ..moveTo(0, h * 0.78)
      ..quadraticBezierTo(w * 0.3, h * 0.66, w * 0.6, h * 0.78)
      ..quadraticBezierTo(w * 0.85, h * 0.88, w, h * 0.74)
      ..lineTo(w, h)
      ..lineTo(0, h)
      ..close();
    canvas.drawPath(far, fill(0xFF8FD16A));

    final near = Path()
      ..moveTo(0, h * 0.9)
      ..quadraticBezierTo(w * 0.25, h * 0.8, w * 0.55, h * 0.9)
      ..quadraticBezierTo(w * 0.8, h * 0.98, w, h * 0.86)
      ..lineTo(w, h)
      ..lineTo(0, h)
      ..close();
    canvas.drawPath(near, fill(0xFF5DB84A));

    // Pond.
    canvas.drawOval(
      Rect.fromCenter(
        center: Offset(w * 0.4, h * 0.94),
        width: w * 0.32,
        height: h * 0.05,
      ),
      fill(0xFF6EC1F0),
    );

    // Barn.
    final bx = w * 0.74;
    final by = h * 0.86;
    canvas.drawRect(Rect.fromLTWH(bx, by - 34, 46, 34), fill(0xFFD9412F));
    canvas.drawPath(
      Path()
        ..moveTo(bx - 4, by - 34)
        ..lineTo(bx + 23, by - 54)
        ..lineTo(bx + 50, by - 34)
        ..close(),
      fill(0xFF8E2A1E),
    );
    canvas.drawRect(Rect.fromLTWH(bx + 16, by - 20, 14, 20), fill(0xFFF3E2C0));

    // Fence.
    final post = fill(0xFFF3E2C0);
    for (var i = 0; i < 5; i++) {
      canvas.drawRRect(
        RRect.fromRectAndRadius(
          Rect.fromLTWH(w * 0.05 + i * 18, h * 0.88, 6, 22),
          const Radius.circular(2),
        ),
        post,
      );
    }
    canvas.drawRect(Rect.fromLTWH(w * 0.05, h * 0.885, 78, 4), post);

    // Trees.
    void tree(double x, double y, double k) {
      canvas.drawRect(
        Rect.fromLTWH(x - 3 * k, y - 14 * k, 6 * k, 16 * k),
        fill(0xFF8B5A2B),
      );
      canvas.drawCircle(Offset(x, y - 26 * k), 18 * k, fill(0xFF3F9E3A));
      canvas.drawCircle(
        Offset(x - 11 * k, y - 18 * k),
        12 * k,
        fill(0xFF4DB848),
      );
      canvas.drawCircle(
        Offset(x + 11 * k, y - 18 * k),
        12 * k,
        fill(0xFF4DB848),
      );
    }

    tree(w * 0.92, h * 0.8, 1);
    tree(w * 0.1, h * 0.79, 0.8);

    // Flowers.
    for (final f in [
      (0.18, 0.96, 0xFFFF79C6),
      (0.27, 0.93, 0xFFFFFFFF),
      (0.52, 0.91, 0xFFBD93F9),
      (0.62, 0.96, 0xFFFFA94D),
      (0.7, 0.93, 0xFFFF79C6),
      (0.9, 0.95, 0xFFFFFFFF),
    ]) {
      canvas.drawCircle(Offset(w * f.$1, h * f.$2), 4, fill(f.$3));
    }
  }

  @override
  bool shouldRepaint(_ScenePainter old) => false;
}

/// Dark outline around yellow titles, like the Farm Flip logo.
const gameTitleShadows = [
  Shadow(color: GameColors.titleOutline, offset: Offset(-2, -2)),
  Shadow(color: GameColors.titleOutline, offset: Offset(2, -2)),
  Shadow(color: GameColors.titleOutline, offset: Offset(-2, 2)),
  Shadow(color: GameColors.titleOutline, offset: Offset(2, 2)),
  Shadow(color: GameColors.titleOutline, offset: Offset(0, 3)),
  Shadow(color: GameColors.titleOutline, offset: Offset(0, -3)),
  Shadow(color: GameColors.titleOutline, offset: Offset(3, 0)),
  Shadow(color: GameColors.titleOutline, offset: Offset(-3, 0)),
];
