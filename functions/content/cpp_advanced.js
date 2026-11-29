// C++ Advanced: stage list. Questions and lessons live in content/parts/cp_adv_*.js
const stages = [
  { id: 'cp_adv_s1', title: 'Inheritance and Virtual', subtitle: 'Objects', unlockXp: 4000, isBoss: false },
  { id: 'cp_adv_s2', title: 'Templates', subtitle: 'Objects', unlockXp: 4150, isBoss: false },
  { id: 'cp_adv_s3', title: 'Map and Set', subtitle: 'The STL', unlockXp: 4300, isBoss: false },
  { id: 'cp_adv_s4', title: 'Lambdas and Algorithms', subtitle: 'The STL', unlockXp: 4450, isBoss: false },
  { id: 'cp_adv_s5', title: 'Smart Pointers', subtitle: 'Safe code', unlockXp: 4600, isBoss: false },
  { id: 'cp_adv_s6', title: 'Exceptions', subtitle: 'Safe code', unlockXp: 4750, isBoss: false },
  { id: 'cp_adv_s7', title: 'Boss: C++ Master', subtitle: 'Boss', unlockXp: 4900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('cp_adv_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'cpp', level: 'advanced', stages, lessons, puzzles };
