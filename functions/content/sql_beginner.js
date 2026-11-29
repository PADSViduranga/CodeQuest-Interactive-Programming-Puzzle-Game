// SQL Beginner: stage list. Questions and lessons live in content/parts/sq_beg_*.js
const stages = [
  { id: 'sq_beg_s1', title: 'SELECT', subtitle: 'The basics', unlockXp: 0, isBoss: false },
  { id: 'sq_beg_s2', title: 'WHERE', subtitle: 'The basics', unlockXp: 150, isBoss: false },
  { id: 'sq_beg_s3', title: 'ORDER BY and LIMIT', subtitle: 'The basics', unlockXp: 300, isBoss: false },
  { id: 'sq_beg_s4', title: 'Counting and Totals', subtitle: 'The basics', unlockXp: 450, isBoss: false },
  { id: 'sq_beg_s5', title: 'INSERT, UPDATE, DELETE', subtitle: 'The basics', unlockXp: 600, isBoss: false },
  { id: 'sq_beg_s6', title: 'Creating Tables', subtitle: 'The basics', unlockXp: 750, isBoss: false },
  { id: 'sq_beg_s7', title: 'Boss: Query Basics', subtitle: 'Boss', unlockXp: 900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('sq_beg_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'sql', level: 'beginner', stages, lessons, puzzles };
