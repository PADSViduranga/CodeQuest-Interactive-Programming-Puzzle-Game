import 'package:cloud_firestore/cloud_firestore.dart';

import '../../lessons/domain/lesson.dart';
import '../domain/stage.dart';

/// Reads the world (stages) and lessons from Firestore.
class WorldRepository {
  WorldRepository(this._db);

  final FirebaseFirestore _db;

  /// Stages for one language and level. With no language or level it loads
  /// every stage, as before.
  Future<List<Stage>> loadStages({String? language, String? level}) async {
    Query<Map<String, dynamic>> query = _db.collection('stages');
    if (language != null && level != null) {
      query = query
          .where('language', isEqualTo: language)
          .where('level', isEqualTo: level);
    }
    final snap = await query.get();
    final docs = snap.docs.toList()
      ..sort(
        (a, b) => ((a.data()['order'] as num?) ?? 0).compareTo(
          (b.data()['order'] as num?) ?? 0,
        ),
      );
    return [for (final d in docs) Stage.fromMap(d.id, d.data())];
  }

  Future<Lesson?> loadLesson(String stageId) async {
    final doc = await _db.collection('lessons').doc(stageId).get();
    final data = doc.data();
    return data == null ? null : Lesson.fromMap(data);
  }
}
