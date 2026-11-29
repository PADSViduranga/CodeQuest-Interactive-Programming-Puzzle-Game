import 'dart:math' as math;

import 'package:flutter/material.dart';

import 'game_motion.dart';

/// Monospace font used for the coding look.
const gameMono = 'monospace';

/// One colored piece of a code line.
class CodeSpan {
  const CodeSpan(this.text, this.color);

  final String text;
  final Color color;
}

/// Editor colors for [CodeSnippetCard].
class CodeColors {
  CodeColors._();

  static const panel = Color(0xFF1E2A3A);
  static const bar = Color(0xFF16202D);
  static const plain = Color(0xFFF8F8F2);
  static const keyword = Color(0xFFFF79C6);
  static const func = Color(0xFF50FA7B);
  static const string = Color(0xFFF1FA8C);
  static const number = Color(0xFFBD93F9);
  static const comment = Color(0xFF6272A4);
}

/// A small code editor: three window dots, a file name and numbered lines.
/// With [typing] set the code types itself out and a cursor keeps blinking.
class CodeSnippetCard extends StatefulWidget {
  const CodeSnippetCard({
    super.key,
    required this.fileName,
    required this.lines,
    this.typing = false,
  });

  final String fileName;
  final List<List<CodeSpan>> lines;
  final bool typing;

  @override
  State<CodeSnippetCard> createState() => _CodeSnippetCardState();
}

class _CodeSnippetCardState extends State<CodeSnippetCard>
    with TickerProviderStateMixin {
  AnimationController? _type;
  AnimationController? _caret;

  int get _total => widget.lines.fold(
    0,
    (n, l) => n + l.fold(0, (m, s) => m + s.text.length),
  );

  @override
  void initState() {
    super.initState();
    if (widget.typing && gameMotionOn) {
      _type = AnimationController(
        vsync: this,
        duration: Duration(milliseconds: 600 + _total * 55),
      )..forward();
      _caret = AnimationController(
        vsync: this,
        duration: const Duration(milliseconds: 520),
      )..repeat(reverse: true);
    }
  }

  @override
  void dispose() {
    _type?.dispose();
    _caret?.dispose();
    super.dispose();
  }

  Widget _lines() {
    final type = _type;
    final caret = _caret;
    final animated = type != null && caret != null;
    return AnimatedBuilder(
      animation: animated
          ? Listenable.merge([type, caret])
          : const AlwaysStoppedAnimation<double>(0),
      builder: (context, _) {
        var remaining = animated ? (type.value * _total).floor() : _total;
        var caretLine = 0;
        final rows = <Widget>[];
        for (var i = 0; i < widget.lines.length; i++) {
          final spans = <TextSpan>[];
          for (final s in widget.lines[i]) {
            final take = math.min(remaining, s.text.length);
            if (take > 0) {
              spans.add(
                TextSpan(
                  text: s.text.substring(0, take),
                  style: TextStyle(color: s.color),
                ),
              );
              remaining -= take;
              caretLine = i;
            }
          }
          if (animated && i == caretLine) {
            spans.add(
              TextSpan(
                text: '\u258c',
                style: TextStyle(
                  color: CodeColors.keyword.withValues(alpha: caret.value),
                ),
              ),
            );
          }
          rows.add(
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 2),
              child: Row(
                children: [
                  SizedBox(
                    width: 22,
                    child: Text(
                      '${i + 1}',
                      style: const TextStyle(
                        fontFamily: gameMono,
                        fontSize: 13,
                        color: CodeColors.comment,
                      ),
                    ),
                  ),
                  Expanded(
                    child: Text.rich(
                      TextSpan(children: spans),
                      style: const TextStyle(
                        fontFamily: gameMono,
                        fontSize: 13,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          );
        }
        return Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: rows,
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: CodeColors.panel,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: Colors.white, width: 3),
        boxShadow: const [
          BoxShadow(color: Color(0x33000000), offset: Offset(0, 5)),
        ],
      ),
      clipBehavior: Clip.antiAlias,
      child: Column(
        mainAxisSize: MainAxisSize.min,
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
                Text(
                  widget.fileName,
                  style: const TextStyle(
                    fontFamily: gameMono,
                    fontSize: 12,
                    color: CodeColors.comment,
                  ),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
            child: _lines(),
          ),
        ],
      ),
    );
  }
}
