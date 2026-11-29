// Dart Intermediate: stage list. Questions and lessons live in content/parts/dt_int_*.js
const stages = [
  { id: 'dt_int_s1', title: 'Lists', subtitle: 'Collections', unlockXp: 2000, isBoss: false },
  { id: 'dt_int_s2', title: 'Maps', subtitle: 'Collections', unlockXp: 2150, isBoss: false },
  { id: 'dt_int_s3', title: 'Functions', subtitle: 'Collections', unlockXp: 2300, isBoss: false },
  { id: 'dt_int_s4', title: 'List Methods', subtitle: 'Collections', unlockXp: 2450, isBoss: false },
  { id: 'dt_int_s5', title: 'String Methods', subtitle: 'Collections', unlockXp: 2600, isBoss: false },
  { id: 'dt_int_s6', title: 'Sets and Null Safety', subtitle: 'Collections', unlockXp: 2750, isBoss: false },
  { id: 'dt_int_s7', title: 'Boss: Data Wrangler', subtitle: 'Boss', unlockXp: 2900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('dt_int_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'dart', level: 'intermediate', stages, lessons, puzzles };
