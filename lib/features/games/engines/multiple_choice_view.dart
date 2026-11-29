import 'package:flutter/material.dart';

import '../../../core/widgets/chunky_button.dart';
import '../../../core/widgets/game_scene.dart';
import '../core/game_module.dart';

const _badgeFaces = [
  Color(0xFF8E6BD9),
  Color(0xFFFF9F43),
  Color(0xFF2F9BD6),
  Color(0xFF5DB84A),
  Color(0xFFFF79C6),
  Color(0xFFE5484D),
];

/// Shared engine for games that show a prompt, optional code and options.
/// Answer shape: { "selectedOptionId": "b" }
class MultipleChoiceView extends StatefulWidget {
  const MultipleChoiceView({super.key, required this.args});

  final GameModuleArgs args;

  @override
  State<MultipleChoiceView> createState() => _MultipleChoiceViewState();
}

class _MultipleChoiceViewState extends State<MultipleChoiceView> {
  String? _selected;
  bool? _correct; // null until the server answers
  bool _submitting = false;

  Future<void> _check() async {
    if (_selected == null || _submitting || _correct != null) return;
    setState(() => _submitting = true);
    try {
      final result = await widget.args.submit({'selectedOptionId': _selected});
      if (mounted) setState(() => _correct = result.correct);
    } finally {
      if (mounted) setState(() => _submitting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final puzzle = widget.args.puzzle;
    final code = (puzzle.payload['code'] as List?)?.cast<String>();
    final options = (puzzle.payload['options'] as List)
        .map((e) => Map<String, dynamic>.from(e as Map))
        .toList();
    final hidden = widget.args.session.hiddenOptionIds;
    final canCheck = _selected != null && !_submitting && _correct == null;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(
          puzzle.title.toUpperCase(),
          style: const TextStyle(
            fontFamily: 'monospace',
            fontSize: 12,
            fontWeight: FontWeight.w900,
            letterSpacing: 1.2,
            color: Color(0xFF50FA7B),
          ),
        ),
        const SizedBox(height: 6),
        Text(
          puzzle.prompt,
          style: const TextStyle(
            fontSize: 22,
            fontWeight: FontWeight.w900,
            height: 1.25,
            color: Colors.white,
          ),
        ),
        if (code != null) ...[
          const SizedBox(height: 14),
          _CodeBox(lines: code),
        ],
        const SizedBox(height: 16),
        for (var i = 0; i < options.length; i++)
          if (!hidden.contains(options[i]['id']))
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: _OptionTile(
                letter: String.fromCharCode(65 + i),
                badge: _badgeFaces[i % _badgeFaces.length],
                text: options[i]['text'] as String,
                selected: _selected == options[i]['id'],
                result: _selected == options[i]['id'] ? _correct : null,
                onTap: _correct != null || _submitting
                    ? null
                    : () => setState(
                        () => _selected = options[i]['id'] as String,
                      ),
              ),
            ),
        const SizedBox(height: 6),
        ChunkyButton(
          label: _submitting ? 'Checking...' : 'Check answer',
          faceColor: canCheck ? GameColors.yellow : const Color(0xFF3A4D63),
          edgeColor: canCheck ? GameColors.yellowEdge : const Color(0xFF2A3A4E),
          labelColor: canCheck ? GameColors.ink : const Color(0xFF7F93A8),
          onPressed: () {
            if (canCheck) _check();
          },
        ),
      ],
    );
  }
}

class _CodeBox extends StatelessWidget {
  const _CodeBox({required this.lines});

  final List<String> lines;

  @override
  Widget build(BuildContext context) => Container(
    width: double.infinity,
    decoration: BoxDecoration(
      color: const Color(0xFF111B27),
      borderRadius: BorderRadius.circular(16),
      border: Border.all(color: const Color(0xFF3A4D63), width: 2),
    ),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          decoration: const BoxDecoration(
            color: Color(0xFF0C141E),
            borderRadius: BorderRadius.vertical(top: Radius.circular(14)),
          ),
          child: const Row(
            children: [
              CircleAvatar(radius: 4.5, backgroundColor: Color(0xFFFF5F56)),
              SizedBox(width: 6),
              CircleAvatar(radius: 4.5, backgroundColor: Color(0xFFFFBD2E)),
              SizedBox(width: 6),
              CircleAvatar(radius: 4.5, backgroundColor: Color(0xFF27C93F)),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (var i = 0; i < lines.length; i++)
                Row(
                  children: [
                    SizedBox(
                      width: 22,
                      child: Text(
                        '${i + 1}',
                        style: const TextStyle(
                          fontFamily: 'monospace',
                          fontSize: 12,
                          height: 1.7,
                          color: Color(0xFF6272A4),
                        ),
                      ),
                    ),
                    Expanded(
                      child: Text(
                        lines[i],
                        style: const TextStyle(
                          fontFamily: 'monospace',
                          fontSize: 13,
                          height: 1.7,
                          color: Color(0xFFF1FA8C),
                        ),
                      ),
                    ),
                  ],
                ),
            ],
          ),
        ),
      ],
    ),
  );
}

class _OptionTile extends StatelessWidget {
  const _OptionTile({
    required this.letter,
    required this.badge,
    required this.text,
    required this.selected,
    required this.result,
    required this.onTap,
  });

  final String letter;
  final Color badge;
  final String text;
  final bool selected;
  final bool? result;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    Color border = const Color(0xFF3A4D63);
    Color fill = const Color(0xFF26364A);
    Color edge = const Color(0xFF0F1823);
    double width = 2;
    if (selected) {
      border = GameColors.yellow;
      fill = const Color(0xFF33405A);
      edge = GameColors.yellowEdge;
      width = 3;
    }
    if (result == true) {
      border = const Color(0xFF50FA7B);
      fill = const Color(0xFF1F5A33);
      edge = const Color(0xFF2F8A4A);
    } else if (result == false) {
      border = const Color(0xFFFF6B6B);
      fill = const Color(0xFF5A2128);
      edge = const Color(0xFFA82A30);
    }
    return GestureDetector(
      onTap: onTap,
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 13),
        decoration: BoxDecoration(
          color: fill,
          borderRadius: BorderRadius.circular(18),
          border: Border.all(color: border, width: width),
          boxShadow: [BoxShadow(color: edge, offset: const Offset(0, 4))],
        ),
        child: Row(
          children: [
            Container(
              width: 32,
              height: 32,
              decoration: BoxDecoration(
                color: badge,
                shape: BoxShape.circle,
                border: Border.all(color: Colors.white, width: 2),
              ),
              alignment: Alignment.center,
              child: Text(
                letter,
                style: const TextStyle(
                  fontSize: 13,
                  fontWeight: FontWeight.w900,
                  color: Colors.white,
                ),
              ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                text,
                style: const TextStyle(
                  fontFamily: 'monospace',
                  fontSize: 15,
                  fontWeight: FontWeight.w700,
                  color: Colors.white,
                ),
              ),
            ),
            if (result == true)
              const Icon(Icons.check_circle, color: Color(0xFF50FA7B)),
            if (result == false)
              const Icon(Icons.cancel, color: Color(0xFFFF6B6B)),
          ],
        ),
      ),
    );
  }
}
