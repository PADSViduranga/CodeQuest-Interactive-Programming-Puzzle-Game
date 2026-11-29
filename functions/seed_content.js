// Loads the real questions (stages, lessons, puzzles, answers) into the LOCAL
// emulator. Run while the emulators are running:  node seed_content.js
// Check the content files without touching the database:  node seed_content.js --check
const fs = require('fs');
const path = require('path');

const CHECK_ONLY = process.argv.includes('--check');
const ID = /^[A-Za-z0-9_-]{1,64}$/;
const DIFFICULTY = { beginner: 1, intermediate: 2, advanced: 3 };

function validate(name, c) {
  const problems = [];
  const stageIds = new Set(c.stages.map((s) => s.id));
  const seen = new Set();
  for (const p of c.puzzles) {
    const at = p.id;
    if (!ID.test(p.id)) problems.push(`${at}: bad id`);
    if (seen.has(p.id)) problems.push(`${at}: duplicate id`);
    seen.add(p.id);
    if (!stageIds.has(p.stageId)) problems.push(`${at}: unknown stage ${p.stageId}`);
    if (!p.prompt) problems.push(`${at}: missing prompt`);
    if (!p.explanation) problems.push(`${at}: missing explanation`);
    if (!Array.isArray(p.hints) || p.hints.length < 2) problems.push(`${at}: needs 2 hints`);
    const pool = (p.payload.options || p.payload.cells || p.payload.items || []).map((o) => o.id);
    if (p.type === 'predict_output' || p.type === 'fill_blank') {
      if (!pool.includes(p.answer)) problems.push(`${at}: answer ${p.answer} is not one of the options`);
      if (pool.length < 2) problems.push(`${at}: needs at least 2 options`);
    } else if (p.type === 'drag_order') {
      if (!Array.isArray(p.answer) || p.answer.length !== pool.length || !p.answer.every((a) => pool.includes(a))) {
        problems.push(`${at}: order answer does not match the items`);
      }
    } else if (p.type === 'grid') {
      if (!Array.isArray(p.answer) || p.answer.length === 0 || !p.answer.every((a) => pool.includes(a))) {
        problems.push(`${at}: grid answer does not match the cells`);
      }
    } else if (p.type === 'typing') {
      if (!Array.isArray(p.answer) || p.answer.length === 0) problems.push(`${at}: typing needs accepted answers`);
    } else {
      problems.push(`${at}: unknown type ${p.type}`);
    }
  }
  for (const s of c.stages) {
    if (!c.lessons[s.id]) problems.push(`${s.id}: no lesson yet`);
  }
  return problems.filter((x) => !x.endsWith('no lesson yet') || false);
}

const dir = path.join(__dirname, 'content');
const files = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.js') && f !== 'helpers.js')
  .sort();

const loaded = files.map((f) => ({ name: f, content: require(path.join(dir, f)) }));
let failed = false;
for (const { name, content } of loaded) {
  const problems = validate(name, content);
  const perStage = content.stages.map((s) => content.puzzles.filter((p) => p.stageId === s.id).length);
  console.log(`${name}: ${content.stages.length} stages, ${Object.keys(content.lessons).length} lessons, ${content.puzzles.length} puzzles  [per stage: ${perStage.join(', ')}]`);
  if (problems.length) {
    failed = true;
    problems.forEach((x) => console.log('  PROBLEM  ' + x));
  }
}
if (failed) {
  console.log('Fix the problems above. Nothing was written.');
  process.exit(1);
}
if (CHECK_ONLY) {
  console.log('Content looks good (check only, nothing written).');
  process.exit(0);
}

process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';
const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
initializeApp({ projectId: 'codequest-puzzle-game' });
const db = getFirestore();

(async () => {
  let puzzleCount = 0;
  for (const { content } of loaded) {
    const { language, level } = content;
    for (const [i, s] of content.stages.entries()) {
      const { id, ...data } = s;
      await db.collection('stages').doc(id).set({ isBoss: false, ...data, order: i, language, level });
    }
    for (const [id, data] of Object.entries(content.lessons)) {
      await db.collection('lessons').doc(id).set({ ...data, language, level });
    }
    for (const p of content.puzzles) {
      await db.collection('puzzles').doc(p.id).set({
        type: p.type,
        language,
        level,
        stageId: p.stageId,
        order: p.order,
        title: p.title,
        prompt: p.prompt,
        payload: p.payload,
        difficulty: DIFFICULTY[level] || 1,
        xpReward: 20,
        maxHints: 2,
      });
      await db.collection('puzzleSecrets').doc(p.id).set({
        xpReward: 20,
        type: p.type,
        answer: p.answer,
        explanation: p.explanation,
        hints: p.hints,
      });
      puzzleCount++;
    }
  }
  console.log(`Seeded ${puzzleCount} puzzles into the local emulator.`);
})();
