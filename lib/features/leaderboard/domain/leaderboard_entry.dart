/// One player on the leaderboard (a copy the server keeps in sync with XP).
class LeaderboardEntry {
  const LeaderboardEntry({
    required this.uid,
    required this.name,
    required this.xp,
    required this.level,
  });

  final String uid;
  final String name;
  final int xp;
  final int level;

  factory LeaderboardEntry.fromMap(String uid, Map<String, dynamic> data) {
    final name = data['displayName'];
    return LeaderboardEntry(
      uid: uid,
      name: name is String && name.trim().isNotEmpty ? name.trim() : 'Player',
      xp: (data['totalXp'] as num?)?.toInt() ?? 0,
      level: (data['level'] as num?)?.toInt() ?? 1,
    );
  }
}

/// Highest XP first. Equal XP is ordered by name, then id, so it is stable.
List<LeaderboardEntry> rankEntries(Iterable<LeaderboardEntry> entries) {
  final list = entries.toList();
  list.sort((a, b) {
    final byXp = b.xp.compareTo(a.xp);
    if (byXp != 0) return byXp;
    final byName = a.name.toLowerCase().compareTo(b.name.toLowerCase());
    return byName != 0 ? byName : a.uid.compareTo(b.uid);
  });
  return list;
}
