// Small builders so a question takes only a few lines to write.
const letter = (i) => 'abcdefgh'[i];
const pid = (stage, n) => `${stage}_${String(n).padStart(2, '0')}`;
const options = (list) => list.map((text, i) => ({ id: letter(i), text }));

function base(stage, n, type, title, prompt, payload, answer, explanation, hints) {
  return { id: pid(stage, n), stageId: stage, order: n, type, title, prompt, payload, answer, explanation, hints };
}

// Predict the output. `correct` is the index (0 to 3) of the right option.
function po(stage, n, prompt, code, list, correct, explanation, hints) {
  return base(stage, n, 'predict_output', 'Predict the output', prompt, { code, options: options(list) }, letter(correct), explanation, hints);
}

// Fill in the blank. Put ____ in the code. `correct` is the option index.
function fb(stage, n, prompt, code, list, correct, explanation, hints) {
  return base(stage, n, 'fill_blank', 'Fill in the blank', prompt, { code, options: options(list) }, letter(correct), explanation, hints);
}

// Type it. `accepted` is a list of answers that count as right.
function ty(stage, n, prompt, code, accepted, explanation, hints, placeholder = 'Type the missing code') {
  return base(stage, n, 'typing', 'Type it', prompt, { code, placeholder }, accepted, explanation, hints);
}

// Drag to order. Give the lines in the CORRECT order; the app shows them shifted.
function dr(stage, n, prompt, lines, explanation, hints) {
  const items = lines.map((text, i) => ({ id: letter(i), text }));
  const shown = items.slice(1).concat(items[0]);
  return base(stage, n, 'drag_order', 'Drag to order', prompt, { items: shown }, items.map((i) => i.id), explanation, hints);
}

// Pick them all. cells = [[text, isCorrect], ...]
function gr(stage, n, prompt, cells, explanation, hints, columns = 2) {
  const list = cells.map(([text], i) => ({ id: `c${i + 1}`, text }));
  const answer = cells.flatMap(([, ok], i) => (ok ? [`c${i + 1}`] : []));
  return base(stage, n, 'grid', 'Pick them all', prompt, { columns, cells: list }, answer, explanation, hints);
}

module.exports = { po, fb, ty, dr, gr };
