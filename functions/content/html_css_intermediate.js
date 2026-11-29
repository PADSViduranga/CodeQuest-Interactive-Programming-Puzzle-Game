// HTML and CSS Intermediate: stage list. Questions and lessons live in content/parts/hc_int_*.js
const stages = [
  { id: 'hc_int_s1', title: 'Forms', subtitle: 'Layouts', unlockXp: 2000, isBoss: false },
  { id: 'hc_int_s2', title: 'Tables', subtitle: 'Layouts', unlockXp: 2150, isBoss: false },
  { id: 'hc_int_s3', title: 'Semantic HTML', subtitle: 'Layouts', unlockXp: 2300, isBoss: false },
  { id: 'hc_int_s4', title: 'Selectors', subtitle: 'Layouts', unlockXp: 2450, isBoss: false },
  { id: 'hc_int_s5', title: 'Flexbox', subtitle: 'Layouts', unlockXp: 2600, isBoss: false },
  { id: 'hc_int_s6', title: 'Display and Position', subtitle: 'Layouts', unlockXp: 2750, isBoss: false },
  { id: 'hc_int_s7', title: 'Boss: Page Builder', subtitle: 'Boss', unlockXp: 2900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('hc_int_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'html_css', level: 'intermediate', stages, lessons, puzzles };
