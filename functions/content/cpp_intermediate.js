// C++ Intermediate: stage list. Questions and lessons live in content/parts/cp_int_*.js
const stages = [
  { id: 'cp_int_s1', title: 'Arrays', subtitle: 'Collections', unlockXp: 2000, isBoss: false },
  { id: 'cp_int_s2', title: 'Vectors', subtitle: 'Collections', unlockXp: 2150, isBoss: false },
  { id: 'cp_int_s3', title: 'Functions', subtitle: 'Reusable code', unlockXp: 2300, isBoss: false },
  { id: 'cp_int_s4', title: 'Pointers and References', subtitle: 'Reusable code', unlockXp: 2450, isBoss: false },
  { id: 'cp_int_s5', title: 'Loops Deeper', subtitle: 'Building programs', unlockXp: 2600, isBoss: false },
  { id: 'cp_int_s6', title: 'Structs and Classes', subtitle: 'Building programs', unlockXp: 2750, isBoss: false },
  { id: 'cp_int_s7', title: 'Boss: Data Wrangler', subtitle: 'Boss', unlockXp: 2900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('cp_int_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'cpp', level: 'intermediate', stages, lessons, puzzles };
