// HTML and CSS Beginner: stage list. Questions and lessons live in content/parts/hc_beg_*.js
const stages = [
  { id: 'hc_beg_s1', title: 'HTML Structure', subtitle: 'Web basics', unlockXp: 0, isBoss: false },
  { id: 'hc_beg_s2', title: 'Text and Links', subtitle: 'Web basics', unlockXp: 150, isBoss: false },
  { id: 'hc_beg_s3', title: 'Images and Lists', subtitle: 'Web basics', unlockXp: 300, isBoss: false },
  { id: 'hc_beg_s4', title: 'CSS Basics', subtitle: 'Web basics', unlockXp: 450, isBoss: false },
  { id: 'hc_beg_s5', title: 'Colors and Text', subtitle: 'Web basics', unlockXp: 600, isBoss: false },
  { id: 'hc_beg_s6', title: 'The Box Model', subtitle: 'Web basics', unlockXp: 750, isBoss: false },
  { id: 'hc_beg_s7', title: 'Boss: First Web Page', subtitle: 'Boss', unlockXp: 900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('hc_beg_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'html_css', level: 'beginner', stages, lessons, puzzles };
