// Git Intermediate: stage list. Questions and lessons live in content/parts/gt_int_*.js
const stages = [
  { id: 'gt_int_s1', title: '.gitignore', subtitle: 'Teamwork', unlockXp: 2000, isBoss: false },
  { id: 'gt_int_s2', title: 'Merging', subtitle: 'Teamwork', unlockXp: 2150, isBoss: false },
  { id: 'gt_int_s3', title: 'Merge Conflicts', subtitle: 'Teamwork', unlockXp: 2300, isBoss: false },
  { id: 'gt_int_s4', title: 'Stash', subtitle: 'Teamwork', unlockXp: 2450, isBoss: false },
  { id: 'gt_int_s5', title: 'Tags', subtitle: 'Teamwork', unlockXp: 2600, isBoss: false },
  { id: 'gt_int_s6', title: 'Fetch and Pull Requests', subtitle: 'Teamwork', unlockXp: 2750, isBoss: false },
  { id: 'gt_int_s7', title: 'Boss: Team Player', subtitle: 'Boss', unlockXp: 2900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('gt_int_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'git', level: 'intermediate', stages, lessons, puzzles };
