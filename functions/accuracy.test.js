'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { recordAttempt } = require('./accuracy');

test('a correct answer counts an attempt and a correct', () => {
  assert.deepEqual(recordAttempt({}, 'typing', true), {
    attempts_typing: 1,
    correct_typing: 1,
  });
});

test('a wrong answer counts only the attempt', () => {
  assert.deepEqual(recordAttempt({}, 'typing', false), { attempts_typing: 1 });
});

test('counts add up over several answers', () => {
  let s = {};
  s = recordAttempt(s, 'grid', true);
  s = recordAttempt(s, 'grid', false);
  s = recordAttempt(s, 'grid', true);
  assert.equal(s.attempts_grid, 3);
  assert.equal(s.correct_grid, 2);
});

test('other stats are kept and the input is not changed', () => {
  const before = { puzzlesSolved: 4 };
  const after = recordAttempt(before, 'fill_blank', true);
  assert.equal(after.puzzlesSolved, 4);
  assert.deepEqual(before, { puzzlesSolved: 4 });
});

test('an odd or missing type changes nothing', () => {
  assert.deepEqual(recordAttempt({ a: 1 }, 'Bad Type!', true), { a: 1 });
  assert.deepEqual(recordAttempt({ a: 1 }, undefined, true), { a: 1 });
  assert.deepEqual(recordAttempt(null, 7, true), {});
});
