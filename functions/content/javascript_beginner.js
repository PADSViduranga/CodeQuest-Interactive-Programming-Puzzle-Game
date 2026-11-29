// JavaScript Beginner: stage list. Questions and lessons live in content/parts/js_beg_*.js
const stages = [
  { id: 'js_beg_s1', title: 'Hello, World', subtitle: 'The basics', unlockXp: 0, isBoss: false },
  { id: 'js_beg_s2', title: 'Variables', subtitle: 'The basics', unlockXp: 150, isBoss: false },
  { id: 'js_beg_s3', title: 'Numbers and Math', subtitle: 'The basics', unlockXp: 300, isBoss: false },
  { id: 'js_beg_s4', title: 'Strings', subtitle: 'The basics', unlockXp: 450, isBoss: false },
  { id: 'js_beg_s5', title: 'Conditions', subtitle: 'The basics', unlockXp: 600, isBoss: false },
  { id: 'js_beg_s6', title: 'Loops', subtitle: 'The basics', unlockXp: 750, isBoss: false },
  { id: 'js_beg_s7', title: 'Boss: The Basics', subtitle: 'Boss', unlockXp: 900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('js_beg_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'javascript', level: 'beginner', stages, lessons, puzzles };
