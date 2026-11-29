import 'package:flutter/material.dart';

import '../../../../core/widgets/game_scene.dart';

const authPurple = Color(0xFF8E6BD9);
const authPurpleEdge = Color(0xFF5E3FB0);

const authOutline = [
  Shadow(offset: Offset(-2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, -2), color: GameColors.titleOutline),
  Shadow(offset: Offset(-2, 2), color: GameColors.titleOutline),
  Shadow(offset: Offset(2, 3), color: GameColors.titleOutline),
];

const authInputStyle = TextStyle(
  color: GameColors.ink,
  fontWeight: FontWeight.w700,
);

InputDecoration authField(String hint, {Widget? suffix}) {
  OutlineInputBorder border(Color c, double w) => OutlineInputBorder(
    borderRadius: BorderRadius.circular(14),
    borderSide: BorderSide(color: c, width: w),
  );
  return InputDecoration(
    hintText: hint,
    hintStyle: const TextStyle(color: Color(0xFF9AA7B5)),
    suffixIcon: suffix,
    filled: true,
    fillColor: const Color(0xFFF3F7FB),
    border: border(const Color(0xFFD5DEE8), 2),
    enabledBorder: border(const Color(0xFFD5DEE8), 2),
    focusedBorder: border(authPurple, 2.5),
  );
}

class AuthLabel extends StatelessWidget {
  const AuthLabel(this.text, {super.key});
  final String text;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.only(bottom: 6),
    child: Text(
      text.toUpperCase(),
      style: const TextStyle(
        fontSize: 11,
        fontWeight: FontWeight.w900,
        letterSpacing: 1.2,
        color: authPurpleEdge,
      ),
    ),
  );
}

class AuthCard extends StatelessWidget {
  const AuthCard({super.key, required this.child});
  final Widget child;

  @override
  Widget build(BuildContext context) => Container(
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
    child: child,
  );
}

class AuthMessage extends StatelessWidget {
  const AuthMessage(this.text, {super.key, this.good = false});
  final String text;
  final bool good;

  @override
  Widget build(BuildContext context) {
    final bg = good ? const Color(0xFFE3F7DE) : const Color(0xFFFFE3E5);
    final line = good ? const Color(0xFF5DB84A) : const Color(0xFFE5484D);
    final ink = good ? const Color(0xFF2F6B22) : const Color(0xFFA82A30);
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: line, width: 2),
      ),
      child: Row(
        children: [
          if (good) ...[
            Icon(Icons.check_circle, color: line),
            const SizedBox(width: 10),
          ],
          Expanded(
            child: Text(
              text,
              style: TextStyle(
                color: ink,
                fontSize: 13,
                fontWeight: FontWeight.w700,
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class AuthTopBar extends StatelessWidget {
  const AuthTopBar({super.key, required this.title, required this.onBack});
  final String title;
  final VoidCallback onBack;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.fromLTRB(16, 12, 16, 0),
    child: Row(
      children: [
        GestureDetector(
          onTap: onBack,
          child: Container(
            width: 46,
            height: 46,
            decoration: BoxDecoration(
              color: GameColors.yellow,
              shape: BoxShape.circle,
              border: Border.all(color: Colors.white, width: 3),
              boxShadow: const [
                BoxShadow(color: GameColors.yellowEdge, offset: Offset(0, 3)),
              ],
            ),
            child: const Icon(Icons.arrow_back_rounded, color: GameColors.ink),
          ),
        ),
        const SizedBox(width: 14),
        Expanded(
          child: Text(
            title,
            style: const TextStyle(
              fontSize: 28,
              fontWeight: FontWeight.w900,
              color: GameColors.title,
              shadows: authOutline,
            ),
          ),
        ),
      ],
    ),
  );
}
