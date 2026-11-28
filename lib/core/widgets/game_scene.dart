import 'package:flutter/material.dart';

/// The Farm Flip style colors shared by the start page, the map and language
/// selection, so those pages always match each other.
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

/// Bright cartoon backdrop: sky, clouds, green hills, a barn, a pond and a
/// fence. [child] is drawn on top of it.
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
  }

  @override
  bool shouldRepaint(_ScenePainter old) => false;
}
