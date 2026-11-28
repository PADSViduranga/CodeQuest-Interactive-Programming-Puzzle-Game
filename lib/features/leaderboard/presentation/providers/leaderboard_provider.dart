import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../domain/leaderboard_entry.dart';

const leaderboardSize = 20;

/// The signed-in player's id, used to highlight their row.
final currentUidProvider = Provider.autoDispose<String?>(
  (ref) => FirebaseAuth.instance.currentUser?.uid,
);

/// The top players by all-time XP, live from Firestore.
final leaderboardProvider = StreamProvider<List<LeaderboardEntry>>((ref) {
  return FirebaseFirestore.instance
      .collection('leaderboard')
      .orderBy('totalXp', descending: true)
      .limit(leaderboardSize)
      .snapshots()
      .map(
        (snap) => rankEntries(
          snap.docs.map((d) => LeaderboardEntry.fromMap(d.id, d.data())),
        ),
      );
});
