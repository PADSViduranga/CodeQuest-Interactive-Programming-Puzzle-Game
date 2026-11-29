// SQL Intermediate: stage list. Questions and lessons live in content/parts/sq_int_*.js
const stages = [
  { id: 'sq_int_s1', title: 'GROUP BY', subtitle: 'Queries', unlockXp: 2000, isBoss: false },
  { id: 'sq_int_s2', title: 'HAVING and Aliases', subtitle: 'Queries', unlockXp: 2150, isBoss: false },
  { id: 'sq_int_s3', title: 'INNER JOIN', subtitle: 'Queries', unlockXp: 2300, isBoss: false },
  { id: 'sq_int_s4', title: 'LEFT JOIN', subtitle: 'Queries', unlockXp: 2450, isBoss: false },
  { id: 'sq_int_s5', title: 'LIKE, IN, BETWEEN', subtitle: 'Queries', unlockXp: 2600, isBoss: false },
  { id: 'sq_int_s6', title: 'Subqueries and NULL', subtitle: 'Queries', unlockXp: 2750, isBoss: false },
  { id: 'sq_int_s7', title: 'Boss: Data Detective', subtitle: 'Boss', unlockXp: 2900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('sq_int_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'sql', level: 'intermediate', stages, lessons, puzzles };
