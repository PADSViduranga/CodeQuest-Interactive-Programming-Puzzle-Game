import 'package:cloud_firestore/cloud_firestore.dart';

import '../../../core/firebase/emulator.dart';
import '../core/game_type.dart';
import '../domain/puzzle.dart';

abstract class PuzzleRepository {
  Future<List<Puzzle>> puzzlesForStage(String stageId);
}

/// Sample puzzles until puzzles are loaded from Firestore.
class SamplePuzzleRepository implements PuzzleRepository {
  @override
  Future<List<Puzzle>> puzzlesForStage(String stageId) async {
    Puzzle po(String id, String prompt, List<String> code, List<String> opts) {
      return Puzzle(
        id: id,
        type: GameType.predictOutput,
        language: 'python',
        level: 'beginner',
        title: 'Predict the output',
        prompt: prompt,
        payload: {
          'code': code,
          'options': [
            for (var i = 0; i < opts.length; i++)
              {'id': 'abcd'[i], 'text': opts[i]},
          ],
        },
        difficulty: 1,
        xpReward: 20,
        maxHints: 2,
      );
    }

    return [
      po(
        'demo_po_1',
        'What does this code print?',
        ['x = 3', 'for i in range(x):', '    x = x - 1', 'print(x)'],
        ['0', '1', '3', '2'],
      ),
      po(
        'demo_po_2',
        'What does this print?',
        ['nums = [4, 8, 15]', 'print(len(nums))'],
        ['2', '3', '4', '15'],
      ),
      po(
        'demo_po_3',
        'What does this print?',
        ['name = "Mito"', 'print(name.upper())'],
        ['Mito', 'MITO', 'mito', '"MITO"'],
      ),
      Puzzle(
        id: 'demo_do_1',
        type: GameType.dragOrder,
        language: 'python',
        level: 'beginner',
        title: 'Drag to order',
        prompt: 'Put the lines in order so the code prints 6.',
        payload: {
          'items': [
            {'id': 'c', 'text': '    total = total + n'},
            {'id': 'a', 'text': 'total = 0'},
            {'id': 'd', 'text': 'print(total)'},
            {'id': 'b', 'text': 'for n in [1, 2, 3]:'},
          ],
        },
        difficulty: 1,
        xpReward: 20,
        maxHints: 2,
      ),
      Puzzle(
        id: 'demo_fb_1',
        type: GameType.fillBlank,
        language: 'python',
        level: 'beginner',
        title: 'Fill in the blank',
        prompt: 'Fill the blank so the code prints 3.',
        payload: {
          'code': ['nums = [4, 8, 15]', 'print(____(nums))'],
          'options': [
            {'id': 'a', 'text': 'sum'},
            {'id': 'b', 'text': 'len'},
            {'id': 'c', 'text': 'max'},
            {'id': 'd', 'text': 'min'},
          ],
        },
        difficulty: 1,
        xpReward: 20,
        maxHints: 2,
      ),
      Puzzle(
        id: 'demo_ty_1',
        type: GameType.typing,
        language: 'python',
        level: 'beginner',
        title: 'Type it',
        prompt: 'Type the missing code so it prints 3.',
        payload: {
          'code': ['nums = [4, 8, 15]', 'print(____)'],
          'placeholder': 'Type the missing code',
        },
        difficulty: 1,
        xpReward: 20,
        maxHints: 2,
      ),
      Puzzle(
        id: 'demo_gr_1',
        type: GameType.grid,
        language: 'python',
        level: 'beginner',
        title: 'Pick them all',
        prompt: 'Tap every valid Python variable name.',
        payload: {
          'columns': 2,
          'cells': [
            {'id': 'c1', 'text': 'my_name'},
            {'id': 'c2', 'text': '2cool'},
            {'id': 'c3', 'text': 'total_1'},
            {'id': 'c4', 'text': 'class'},
            {'id': 'c5', 'text': 'score'},
            {'id': 'c6', 'text': 'first-name'},
          ],
        },
        difficulty: 1,
        xpReward: 20,
        maxHints: 2,
      ),
      // Only the server can run code, so these appear with the emulators on.
      if (useEmulator) ...[
        Puzzle(
          id: 'demo_wc_1',
          type: GameType.writeCode,
          language: 'python',
          level: 'beginner',
          title: 'Write the code',
          prompt: 'Read a number n and print n times 2.',
          payload: {
            'starter': '# Read n, then print n * 2\n',
            'examples': [
              {'input': '4', 'output': '8'},
            ],
          },
          difficulty: 1,
          xpReward: 20,
          maxHints: 2,
        ),
        Puzzle(
          id: 'demo_fx_1',
          type: GameType.fixTheBug,
          language: 'python',
          level: 'beginner',
          title: 'Fix the bug',
          prompt: 'This should print the sum of 1 to n, but it prints the wrong number. Fix it.',
          payload: {
            'starter':
                'n = int(input())\n'
                'total = 0\n'
                'for i in range(n):\n'
                '    total = total + i\n'
                'print(total)\n',
            'examples': [
              {'input': '3', 'output': '6'},
            ],
          },
          difficulty: 1,
          xpReward: 20,
          maxHints: 2,
        ),
      ],
    ];
  }
}

/// Loads a stage's puzzles from Firestore. If the stage has none yet (or the
/// read fails), it uses the fallback so a stage is never empty.
class FirestorePuzzleRepository implements PuzzleRepository {
  FirestorePuzzleRepository(this._fallback);

  final PuzzleRepository _fallback;

  @override
  Future<List<Puzzle>> puzzlesForStage(String stageId) async {
    try {
      final snap = await FirebaseFirestore.instance
          .collection('puzzles')
          .where('stageId', isEqualTo: stageId)
          .get();
      final docs = snap.docs.toList()
        ..sort(
          (a, b) => ((a.data()['order'] as num?) ?? 0).compareTo(
            (b.data()['order'] as num?) ?? 0,
          ),
        );
      if (docs.isNotEmpty) {
        return [for (final d in docs) Puzzle.fromMap(d.id, d.data())];
      }
    } catch (_) {
      return _fallback.puzzlesForStage(stageId);
    }
    return _fallback.puzzlesForStage(stageId);
  }
}
