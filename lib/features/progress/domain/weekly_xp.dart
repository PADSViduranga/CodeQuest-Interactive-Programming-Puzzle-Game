/// One bar of the "last 7 days" XP chart.
class WeekBar {
  const WeekBar({
    required this.key,
    required this.label,
    required this.xp,
    required this.isToday,
  });

  /// The UTC day, YYYY-MM-DD.
  final String key;

  /// A one-letter weekday: M, T, W, T, F, S, S.
  final String label;
  final int xp;
  final bool isToday;
}

const _weekdayLetters = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

String _dayKey(DateTime d) =>
    '${d.year.toString().padLeft(4, '0')}-'
    '${d.month.toString().padLeft(2, '0')}-'
    '${d.day.toString().padLeft(2, '0')}';

/// The last 7 UTC days ending today (oldest first), with the XP earned on
/// each. Days are UTC so they match the server.
List<WeekBar> weekBars(Map<String, int> dailyXp, DateTime now) {
  final u = now.toUtc();
  final today = DateTime.utc(u.year, u.month, u.day);
  final bars = <WeekBar>[];
  for (var i = 6; i >= 0; i--) {
    final day = today.subtract(Duration(days: i));
    final key = _dayKey(day);
    bars.add(
      WeekBar(
        key: key,
        label: _weekdayLetters[day.weekday - 1],
        xp: dailyXp[key] ?? 0,
        isToday: i == 0,
      ),
    );
  }
  return bars;
}
