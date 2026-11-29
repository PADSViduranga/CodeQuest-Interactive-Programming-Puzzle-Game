import 'package:flutter/material.dart';

import 'code_snippet_card.dart';
import 'game_scene.dart';

/// A white rounded label, like the stage names on the map.
class GamePill extends StatelessWidget {
  const GamePill(this.text, {super.key});

  final String text;

  @override
  Widget build(BuildContext context) => Container(
    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
    decoration: BoxDecoration(
      color: Colors.white.withValues(alpha: 0.92),
      borderRadius: BorderRadius.circular(10),
      boxShadow: const [
        BoxShadow(color: Color(0x22000000), offset: Offset(0, 2)),
      ],
    ),
    child: Text(
      text,
      maxLines: 2,
      textAlign: TextAlign.center,
      overflow: TextOverflow.ellipsis,
      style: const TextStyle(
        fontSize: 12,
        fontWeight: FontWeight.w800,
        color: GameColors.ink,
      ),
    ),
  );
}

/// A white rounded card for lists and bars.
class GameCard extends StatelessWidget {
  const GameCard({super.key, required this.child});

  final Widget child;

  @override
  Widget build(BuildContext context) => Container(
    width: double.infinity,
    padding: const EdgeInsets.all(14),
    decoration: BoxDecoration(
      color: Colors.white.withValues(alpha: 0.92),
      borderRadius: BorderRadius.circular(18),
      boxShadow: const [
        BoxShadow(color: Color(0x22000000), offset: Offset(0, 4)),
      ],
    ),
    child: child,
  );
}

/// A banner used as a page or section title.
class GameRibbon extends StatelessWidget {
  const GameRibbon(this.text, {super.key, this.tone = GameTone.purple});

  final String text;
  final GameTone tone;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 18),
        child: Stack(
          clipBehavior: Clip.none,
          children: [
            Positioned(
              left: -16,
              top: 8,
              child: Container(
                width: 30,
                height: 36,
                decoration: BoxDecoration(
                  color: tone.edge,
                  borderRadius: BorderRadius.circular(6),
                ),
              ),
            ),
            Positioned(
              right: -16,
              top: 8,
              child: Container(
                width: 30,
                height: 36,
                decoration: BoxDecoration(
                  color: tone.edge,
                  borderRadius: BorderRadius.circular(6),
                ),
              ),
            ),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 30, vertical: 8),
              decoration: BoxDecoration(
                color: tone.face,
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: Colors.white, width: 3),
                boxShadow: [
                  BoxShadow(color: tone.edge, offset: const Offset(0, 4)),
                ],
              ),
              child: Text(
                text,
                style: const TextStyle(
                  fontSize: 19,
                  fontWeight: FontWeight.w900,
                  letterSpacing: 1,
                  color: Colors.white,
                  shadows: [
                    Shadow(color: Color(0x55000000), offset: Offset(0, 2)),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// A round colored button with a white ring and a pill label, like the map
/// nodes. [caption] is a small mono line under the label.
class GameIconButton extends StatelessWidget {
  const GameIconButton({
    super.key,
    required this.icon,
    required this.label,
    required this.tone,
    required this.onTap,
    this.caption,
  });

  final IconData icon;
  final String label;
  final GameTone tone;
  final VoidCallback onTap;
  final String? caption;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      behavior: HitTestBehavior.opaque,
      child: SizedBox(
        width: 104,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(
              width: 66,
              height: 66,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: tone.face,
                border: Border.all(color: Colors.white, width: 4),
                boxShadow: [
                  BoxShadow(color: tone.edge, offset: const Offset(0, 5)),
                ],
              ),
              child: Icon(icon, color: Colors.white, size: 32),
            ),
            const SizedBox(height: 8),
            GamePill(label),
            if (caption != null)
              Padding(
                padding: const EdgeInsets.only(top: 4),
                child: Text(
                  caption!,
                  textAlign: TextAlign.center,
                  style: const TextStyle(
                    fontFamily: gameMono,
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    color: GameColors.ink,
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

/// A round stat badge: icon and mono value in a colored circle, label below.
/// The color follows the label (Level purple, XP yellow, streak orange).
class GameStatTile extends StatelessWidget {
  const GameStatTile({super.key, required this.value, required this.label});

  final String value;
  final String label;

  @override
  Widget build(BuildContext context) {
    final (tone, icon, fg) = switch (label) {
      'Level' => (GameTone.purple, Icons.military_tech_rounded, Colors.white),
      'Total XP' => (GameTone.yellow, Icons.bolt_rounded, GameColors.ink),
      'Day streak' => (
        GameTone.orange,
        Icons.local_fire_department_rounded,
        Colors.white,
      ),
      _ => (GameTone.blue, Icons.star_rounded, Colors.white),
    };

    return Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 76,
          height: 76,
          padding: const EdgeInsets.all(6),
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: tone.face,
            border: Border.all(color: Colors.white, width: 4),
            boxShadow: [
              BoxShadow(color: tone.edge, offset: const Offset(0, 5)),
            ],
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Icon(icon, color: fg, size: 20),
              Flexible(
                child: FittedBox(
                  fit: BoxFit.scaleDown,
                  child: Text(
                    value,
                    style: TextStyle(
                      fontFamily: gameMono,
                      fontSize: 20,
                      fontWeight: FontWeight.w900,
                      color: fg,
                    ),
                  ),
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 8),
        GamePill(label),
      ],
    );
  }
}

/// A code-editor window: three colored dots and a file-name title on top,
/// the content below.
class GameCodePanel extends StatelessWidget {
  const GameCodePanel({
    super.key,
    required this.title,
    required this.child,
    this.titleColor = CodeColors.comment,
  });

  final String title;
  final Widget child;
  final Color titleColor;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: CodeColors.panel,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.white, width: 3),
        boxShadow: const [
          BoxShadow(color: Color(0x33000000), offset: Offset(0, 5)),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Container(
            color: CodeColors.bar,
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            child: Row(
              children: [
                for (final c in const [
                  Color(0xFFFF5F56),
                  Color(0xFFFFBD2E),
                  Color(0xFF27C93F),
                ])
                  Container(
                    width: 10,
                    height: 10,
                    margin: const EdgeInsets.only(right: 6),
                    decoration: BoxDecoration(color: c, shape: BoxShape.circle),
                  ),
                const SizedBox(width: 6),
                Expanded(
                  child: Text(
                    title,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(
                      fontFamily: gameMono,
                      fontSize: 12,
                      fontWeight: FontWeight.w800,
                      color: titleColor,
                    ),
                  ),
                ),
              ],
            ),
          ),
          Padding(padding: const EdgeInsets.all(14), child: child),
        ],
      ),
    );
  }
}

/// A round badge for any value: colored circle with a white ring, the mono
/// value inside and a pill label below.
class GameBadge extends StatelessWidget {
  const GameBadge({
    super.key,
    required this.value,
    required this.label,
    required this.tone,
  });

  final String value;
  final String label;
  final GameTone tone;

  @override
  Widget build(BuildContext context) => Column(
    mainAxisSize: MainAxisSize.min,
    children: [
      Container(
        width: 76,
        height: 76,
        padding: const EdgeInsets.all(8),
        alignment: Alignment.center,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          color: tone.face,
          border: Border.all(color: Colors.white, width: 4),
          boxShadow: [BoxShadow(color: tone.edge, offset: const Offset(0, 5))],
        ),
        child: FittedBox(
          fit: BoxFit.scaleDown,
          child: Text(
            value,
            style: const TextStyle(
              fontFamily: gameMono,
              fontSize: 26,
              fontWeight: FontWeight.w900,
              color: Colors.white,
            ),
          ),
        ),
      ),
      const SizedBox(height: 8),
      GamePill(label),
    ],
  );
}
