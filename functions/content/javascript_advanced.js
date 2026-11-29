// JavaScript Advanced: stage list. Questions and lessons live in content/parts/js_adv_*.js
const stages = [
  { id: 'js_adv_s1', title: 'Scope and Closures', subtitle: 'Core ideas', unlockXp: 4000, isBoss: false },
  { id: 'js_adv_s2', title: 'Promises', subtitle: 'Core ideas', unlockXp: 4150, isBoss: false },
  { id: 'js_adv_s3', title: 'Async and Await', subtitle: 'Async code', unlockXp: 4300, isBoss: false },
  { id: 'js_adv_s4', title: 'Classes', subtitle: 'Async code', unlockXp: 4450, isBoss: false },
  { id: 'js_adv_s5', title: 'Modules and JSON', subtitle: 'Real projects', unlockXp: 4600, isBoss: false },
  { id: 'js_adv_s6', title: 'Error Handling', subtitle: 'Real projects', unlockXp: 4750, isBoss: false },
  { id: 'js_adv_s7', title: 'Boss: JavaScript Master', subtitle: 'Boss', unlockXp: 4900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('js_adv_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'javascript', level: 'advanced', stages, lessons, puzzles };
