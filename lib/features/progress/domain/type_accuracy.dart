import 'dart:math' as math;

/// How well the player does on one kind of puzzle.
class TypeAccuracy {
  const TypeAccuracy({
    required this.type,
    required this.label,
    required this.attempts,
    required this.correct,
  });

  final String type;
  final String label;
  final int attempts;
  final int correct;

  int get percent => attempts == 0 ? 0 : (correct * 100 / attempts).round();
}

const _labels = {
  'predict_output': 'Predict the output',
  'drag_order': 'Put in order',
  'fill_blank': 'Fill the blank',
  'typing': 'Typing',
  'grid': 'Grid puzzles',
  'write_code': 'Write code',
};

const _attemptsPrefix = 'attempts_';
const _correctPrefix = 'correct_';

String _prettify(String type) {
  final words = type.replaceAll('_', ' ').trim();
  return words.isEmpty ? type : words[0].toUpperCase() + words.substring(1);
}

/// Turns the server's attempts_<type> / correct_<type> counters into rows,
/// most-played first. Types with no attempts are left out.
List<TypeAccuracy> typeAccuracy(Map<String, int> stats) {
  final rows = <TypeAccuracy>[];
  for (final e in stats.entries) {
    if (!e.key.startsWith(_attemptsPrefix) || e.value <= 0) continue;
    final type = e.key.substring(_attemptsPrefix.length);
    if (type.isEmpty) continue;
    final correct = math.max(
      0,
      math.min(stats['$_correctPrefix$type'] ?? 0, e.value),
    );
    rows.add(
      TypeAccuracy(
        type: type,
        label: _labels[type] ?? _prettify(type),
        attempts: e.value,
        correct: correct,
      ),
    );
  }
  rows.sort((a, b) {
    final byAttempts = b.attempts.compareTo(a.attempts);
    return byAttempts != 0 ? byAttempts : a.label.compareTo(b.label);
  });
  return rows;
}

/// The friendly name of a puzzle type.
String puzzleTypeLabel(String type) => _labels[type] ?? _prettify(type);
