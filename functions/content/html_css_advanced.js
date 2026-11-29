// HTML and CSS Advanced: stage list. Questions and lessons live in content/parts/hc_adv_*.js
const stages = [
  { id: 'hc_adv_s1', title: 'CSS Grid', subtitle: 'Mastery', unlockXp: 4000, isBoss: false },
  { id: 'hc_adv_s2', title: 'Responsive Design', subtitle: 'Mastery', unlockXp: 4150, isBoss: false },
  { id: 'hc_adv_s3', title: 'Transitions and Animations', subtitle: 'Mastery', unlockXp: 4300, isBoss: false },
  { id: 'hc_adv_s4', title: 'Variables and Units', subtitle: 'Mastery', unlockXp: 4450, isBoss: false },
  { id: 'hc_adv_s5', title: 'Specificity and Cascade', subtitle: 'Mastery', unlockXp: 4600, isBoss: false },
  { id: 'hc_adv_s6', title: 'Accessibility and Validation', subtitle: 'Mastery', unlockXp: 4750, isBoss: false },
  { id: 'hc_adv_s7', title: 'Boss: Web Master', subtitle: 'Boss', unlockXp: 4900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('hc_adv_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'html_css', level: 'advanced', stages, lessons, puzzles };
