// SQL Advanced: stage list. Questions and lessons live in content/parts/sq_adv_*.js
const stages = [
  { id: 'sq_adv_s1', title: 'Multi-table Joins', subtitle: 'Mastery', unlockXp: 4000, isBoss: false },
  { id: 'sq_adv_s2', title: 'UNION and Sets', subtitle: 'Mastery', unlockXp: 4150, isBoss: false },
  { id: 'sq_adv_s3', title: 'Window Functions', subtitle: 'Mastery', unlockXp: 4300, isBoss: false },
  { id: 'sq_adv_s4', title: 'CASE and Functions', subtitle: 'Mastery', unlockXp: 4450, isBoss: false },
  { id: 'sq_adv_s5', title: 'Views and Indexes', subtitle: 'Mastery', unlockXp: 4600, isBoss: false },
  { id: 'sq_adv_s6', title: 'Transactions and Constraints', subtitle: 'Mastery', unlockXp: 4750, isBoss: false },
  { id: 'sq_adv_s7', title: 'Boss: SQL Master', subtitle: 'Boss', unlockXp: 4900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('sq_adv_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'sql', level: 'advanced', stages, lessons, puzzles };
