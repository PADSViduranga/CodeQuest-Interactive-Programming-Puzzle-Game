// Git Beginner: stage list. Questions and lessons live in content/parts/gt_beg_*.js
const stages = [
  { id: 'gt_beg_s1', title: 'First Repository', subtitle: 'Git basics', unlockXp: 0, isBoss: false },
  { id: 'gt_beg_s2', title: 'Staging and Committing', subtitle: 'Git basics', unlockXp: 150, isBoss: false },
  { id: 'gt_beg_s3', title: 'History', subtitle: 'Git basics', unlockXp: 300, isBoss: false },
  { id: 'gt_beg_s4', title: 'Undoing Changes', subtitle: 'Git basics', unlockXp: 450, isBoss: false },
  { id: 'gt_beg_s5', title: 'Branches', subtitle: 'Git basics', unlockXp: 600, isBoss: false },
  { id: 'gt_beg_s6', title: 'Remotes', subtitle: 'Git basics', unlockXp: 750, isBoss: false },
  { id: 'gt_beg_s7', title: 'Boss: Git Basics', subtitle: 'Boss', unlockXp: 900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('gt_beg_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'git', level: 'beginner', stages, lessons, puzzles };
