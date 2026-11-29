/// XP earned by all players on one UTC day.
class DayXp {
  const DayXp(this.day, this.xp);

  final String day;
  final int xp;
}

/// Accuracy on one puzzle type across all players.
class AccuracyRow {
  const AccuracyRow({
    required this.type,
    required this.attempts,
    required this.correct,
    required this.percent,
  });

  final String type;
  final int attempts;
  final int correct;
  final int percent;
}

/// How many players have a badge or achievement.
class CountRow {
  const CountRow(this.id, this.count);

  final String id;
  final int count;
}

/// Totals across all players, from the server's getAdminReport.
class AdminReport {
  const AdminReport({
    required this.generatedDay,
    required this.truncated,
    required this.total,
    required this.guests,
    required this.registered,
    required this.activeToday,
    required this.activeLast7Days,
    required this.totalXp,
    required this.averageXp,
    required this.highestLevel,
    required this.xpByDay,
    required this.accuracy,
    required this.badges,
    required this.achievements,
  });

  final String generatedDay;
  final bool truncated;
  final int total;
  final int guests;
  final int registered;
  final int activeToday;
  final int activeLast7Days;
  final int totalXp;
  final int averageXp;
  final int highestLevel;
  final List<DayXp> xpByDay;
  final List<AccuracyRow> accuracy;
  final List<CountRow> badges;
  final List<CountRow> achievements;

  factory AdminReport.fromMap(Map m) {
    final players = _asMap(m['players']);
    final xp = _asMap(m['xp']);
    return AdminReport(
      generatedDay: m['generatedDay'] is String
          ? m['generatedDay'] as String
          : '',
      truncated: m['truncated'] == true,
      total: _int(players['total']),
      guests: _int(players['guests']),
      registered: _int(players['registered']),
      activeToday: _int(players['activeToday']),
      activeLast7Days: _int(players['activeLast7Days']),
      totalXp: _int(xp['total']),
      averageXp: _int(xp['average']),
      highestLevel: _int(xp['highestLevel']),
      xpByDay: [
        for (final r in _rows(xp['byDay'])) DayXp('${r['day']}', _int(r['xp'])),
      ],
      accuracy: [
        for (final r in _rows(m['accuracy']))
          AccuracyRow(
            type: '${r['type']}',
            attempts: _int(r['attempts']),
            correct: _int(r['correct']),
            percent: _int(r['percent']),
          ),
      ],
      badges: [
        for (final r in _rows(m['badges']))
          CountRow('${r['id']}', _int(r['count'])),
      ],
      achievements: [
        for (final r in _rows(m['achievements']))
          CountRow('${r['id']}', _int(r['count'])),
      ],
    );
  }
}

int _int(Object? v) => v is num ? v.toInt() : 0;

Map _asMap(Object? v) => v is Map ? v : const {};

List<Map> _rows(Object? v) =>
    v is List ? v.whereType<Map>().toList() : const [];

/// first_win -> "First win".
String prettyId(String id) {
  final words = id.replaceAll('_', ' ').trim();
  return words.isEmpty ? id : words[0].toUpperCase() + words.substring(1);
}
