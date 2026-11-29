// Java Advanced: stage list. Questions and lessons live in content/parts/jv_adv_*.js
const stages = [
  { id: 'jv_adv_s1', title: 'Encapsulation and Static', subtitle: 'Objects', unlockXp: 4000, isBoss: false },
  { id: 'jv_adv_s2', title: 'Inheritance', subtitle: 'Objects', unlockXp: 4150, isBoss: false },
  { id: 'jv_adv_s3', title: 'Interfaces and Abstract', subtitle: 'Design', unlockXp: 4300, isBoss: false },
  { id: 'jv_adv_s4', title: 'Exceptions', subtitle: 'Design', unlockXp: 4450, isBoss: false },
  { id: 'jv_adv_s5', title: 'HashMap and HashSet', subtitle: 'Real projects', unlockXp: 4600, isBoss: false },
  { id: 'jv_adv_s6', title: 'Lambdas and Streams', subtitle: 'Real projects', unlockXp: 4750, isBoss: false },
  { id: 'jv_adv_s7', title: 'Boss: Java Master', subtitle: 'Boss', unlockXp: 4900, isBoss: true },
];

const lessons = {};
const puzzles = [];

for (const f of require('fs').readdirSync(__dirname + '/parts').filter((x) => x.startsWith('jv_adv_')).sort()) {
  const p = require('./parts/' + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'java', level: 'advanced', stages, lessons, puzzles };
