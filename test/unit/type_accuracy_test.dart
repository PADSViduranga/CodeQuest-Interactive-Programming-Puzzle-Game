import 'package:codequest/features/progress/domain/type_accuracy.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  test('no attempts gives no rows', () {
    expect(typeAccuracy(const {}), isEmpty);
    expect(typeAccuracy(const {'puzzlesSolved': 5}), isEmpty);
  });

  test('the percentage is correct over attempts', () {
    final r = typeAccuracy(const {
      'attempts_predict_output': 4,
      'correct_predict_output': 3,
    });
    expect(r.single.label, 'Predict the output');
    expect(r.single.attempts, 4);
    expect(r.single.percent, 75);
  });

  test('an unknown type gets a readable label', () {
    final r = typeAccuracy(const {'attempts_new_kind': 1});
    expect(r.single.label, 'New kind');
    expect(r.single.percent, 0);
  });

  test('correct can never be more than attempts', () {
    final r = typeAccuracy(const {'attempts_typing': 4, 'correct_typing': 9});
    expect(r.single.percent, 100);
  });

  test('rows are ordered by most attempts', () {
    final r = typeAccuracy(const {
      'attempts_typing': 2,
      'attempts_grid': 7,
      'attempts_write_code': 0,
    });
    expect(r.map((x) => x.type), ['grid', 'typing']);
  });

  test('keys without the prefix are ignored', () {
    final r = typeAccuracy(const {
      'correct_typing': 3,
      'miniGamesWon': 8,
      'attempts_': 5,
    });
    expect(r, isEmpty);
  });
}
