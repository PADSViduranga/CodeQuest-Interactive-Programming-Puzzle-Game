// Git Advanced: stage list. Questions and lessons live in content/parts/gt_adv_*.js
const stages = [
  { id: 'gt_adv_s1', title: 'Rebase', subtitle: 'Mastery', unlockXp: 4000, isBoss: false },
  { id: 'gt_adv_s2', title: 'Interactive Rebase', subtitle: 'Mastery', unlockXp: 4150, isBoss: false },
  { id: 'gt_adv_s3', title: 'Cherry-pick', subtitle: 'Mastery', unlockXp: 4300, isBoss: false },
  { id: 'gt_adv_s4', title: 'Reset and Reflog', subtitle: 'Mastery', unlockXp: 4450, isBoss: false },
  { id: 'gt_adv_s5', title: 'Bisect and Blame', subtitle: 'Mastery', unlockXp: 4600, isBoss: false },
  { id: 'gt_adv_s6', title: 'Workflows and Hooks', subtitle: 'Mastery', unlockXp: 4750, isBoss: false },
  { id: 'gt_adv_s7', title: 'Boss: Git Master', subtitle: 'Boss', unlockXp: 4900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('gt_adv_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'git', level: 'advanced', stages, lessons, puzzles };
