// Python Advanced: stage list. Questions and lessons live in content/parts/py_adv_*.js
const stages = [
  { id: 'py_adv_s1', title: 'Comprehensions', subtitle: 'Pythonic code', unlockXp: 4000, isBoss: false },
  { id: 'py_adv_s2', title: 'Functions Deeper', subtitle: 'Pythonic code', unlockXp: 4150, isBoss: false },
  { id: 'py_adv_s3', title: 'Classes and Objects', subtitle: 'Building programs', unlockXp: 4300, isBoss: false },
  { id: 'py_adv_s4', title: 'Errors and Exceptions', subtitle: 'Building programs', unlockXp: 4450, isBoss: false },
  { id: 'py_adv_s5', title: 'Files and Modules', subtitle: 'Real projects', unlockXp: 4600, isBoss: false },
  { id: 'py_adv_s6', title: 'Iterators and Generators', subtitle: 'Real projects', unlockXp: 4750, isBoss: false },
  { id: 'py_adv_s7', title: 'Boss: Python Master', subtitle: 'Boss', unlockXp: 4900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('py_adv_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'python', level: 'advanced', stages, lessons, puzzles };
