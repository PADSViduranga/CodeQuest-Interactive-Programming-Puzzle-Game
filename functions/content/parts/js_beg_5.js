const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_beg_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Conditions',
    explanation:
      'An if statement lets the code make a choice. If the condition is true, the code in the curly brackets runs. else if adds another check and else runs when nothing else matched. Compare values with === (equal), !== (not equal), < > <= >=. Join conditions with && (and), || (or) and ! (not).',
    example: ['let score = 80;', 'if (score >= 90) {', '  console.log("A");', '} else if (score >= 50) {', '  console.log("Pass");', '} else {', '  console.log("Try again");', '}'],
    output: ['Pass'],
    tip: 'One = stores a value. Three === compare values.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['let x = 7;', 'if (x > 5) {', '  console.log("big");', '} else {', '  console.log("small");', '}'],
    ['big', 'small', 'Error', 'Nothing'], 0,
    '7 is greater than 5, so the if part runs.',
    ['Is 7 more than 5?', 'else only runs when the if is false.']),
  po(s(5), 2, 'What does this code print?', ['let age = 12;', 'if (age >= 13) {', '  console.log("teen");', '} else {', '  console.log("kid");', '}'],
    ['teen', 'kid', 'Error', 'Nothing'], 1,
    '12 is not 13 or more, so the else part runs.',
    ['Is 12 at least 13?', 'The condition is false.']),
  po(s(5), 3, 'What does this code print?', ['console.log(3 !== 4);'],
    ['true', 'false', 'Error', 'undefined'], 0,
    '!== means not equal, and 3 is not equal to 4, so true.',
    ['!== asks if they are different.', 'The answer is true or false.']),
  po(s(5), 4, 'What does this code print?', ['let n = 0;', 'if (n > 0) {', '  console.log("positive");', '} else if (n < 0) {', '  console.log("negative");', '} else {', '  console.log("zero");', '}'],
    ['positive', 'negative', 'zero', 'Nothing'], 2,
    'n is not above 0 and not below 0, so the else part runs.',
    ['Check the first two conditions.', 'Both are false.']),
  po(s(5), 5, 'What does this code print?', ['console.log(true && false);'],
    ['true', 'false', 'Error', 'undefined'], 1,
    '&& needs both sides to be true. One is false, so the result is false.',
    ['&& means and.', 'Both must be true.']),
  fb(s(5), 6, 'Fill the blank to check if score is equal to 100.', ['if (score ____ 100) {', '  console.log("Perfect");', '}'],
    ['===', '=', '!==', '=>'], 0,
    '=== compares two values. A single = would store a value.',
    ['Comparing needs more than one symbol.', 'Three equals signs.']),
  fb(s(5), 7, 'Fill the blank so the second case runs when the first is false.', ['if (x > 10) {', '  console.log("big");', '} ____ (x > 5) {', '  console.log("medium");', '}'],
    ['else if', 'elif', 'elseif', 'otherwise'], 0,
    'JavaScript writes it as two words: else if.',
    ['It is two words.', 'Python uses elif, JavaScript does not.']),
  ty(s(5), 8, 'Type the word that runs when no other case matches.', ['if (x > 0) {', '  console.log("pos");', '} ____ {', '  console.log("not pos");', '}'],
    ['else'],
    'else is the fallback when every if and else if was false.',
    ['It has no condition after it.', 'Four letters.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints Hot.',
    ['let temp = 30;', 'if (temp > 25) {', '  console.log("Hot");', '}'],
    'Create the variable, test it with if, then the line inside the brackets runs.',
    ['The variable comes first.', 'The closing bracket ends the if.']),
  gr(s(5), 10, 'Tap every condition that is true when x is 10.',
    [
      ['x > 5', true],
      ['x === 10', true],
      ['x !== 10', false],
      ['x < 10', false],
      ['x >= 10', true],
      ['x > 10', false],
    ],
    'x is exactly 10, so it is equal to 10 but not smaller or bigger.',
    ['Try replacing x with 10.', 'Be careful with > versus >=.']),
];

module.exports = { lessons, puzzles };
