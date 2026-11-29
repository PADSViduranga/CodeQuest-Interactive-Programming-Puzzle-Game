// Dart Advanced: stage list. Questions and lessons live in content/parts/dt_adv_*.js
const stages = [
  { id: 'dt_adv_s1', title: 'Classes and Constructors', subtitle: 'Mastery', unlockXp: 4000, isBoss: false },
  { id: 'dt_adv_s2', title: 'Inheritance', subtitle: 'Mastery', unlockXp: 4150, isBoss: false },
  { id: 'dt_adv_s3', title: 'Futures and Async', subtitle: 'Mastery', unlockXp: 4300, isBoss: false },
  { id: 'dt_adv_s4', title: 'Streams', subtitle: 'Mastery', unlockXp: 4450, isBoss: false },
  { id: 'dt_adv_s5', title: 'Generics', subtitle: 'Mastery', unlockXp: 4600, isBoss: false },
  { id: 'dt_adv_s6', title: 'Mixins and Extensions', subtitle: 'Mastery', unlockXp: 4750, isBoss: false },
  { id: 'dt_adv_s7', title: 'Boss: Dart Master', subtitle: 'Boss', unlockXp: 4900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('dt_adv_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'dart', level: 'advanced', stages, lessons, puzzles };
