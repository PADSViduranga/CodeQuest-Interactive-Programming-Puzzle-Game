const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_beg_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Numbers and Math',
    explanation:
      'JavaScript does maths with + - * /. % gives the remainder and ** means power. / always gives an exact answer with decimals, so use Math.floor() to drop the decimal part and Math.round() to round. Multiplying and dividing happen before adding and subtracting.',
    example: ['console.log(7 + 3 * 2);', 'console.log(10 / 4);', 'console.log(Math.floor(10 / 4));', 'console.log(10 % 3);', 'console.log(2 ** 3);'],
    output: ['13', '2.5', '2', '1', '8'],
    tip: 'Use brackets to change the order, like (7 + 3) * 2.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['console.log(7 + 3 * 2);'],
    ['20', '13', '16', 'Error'], 1,
    'Multiplication goes first: 3 * 2 = 6, then 7 + 6 = 13.',
    ['Multiply before you add.', '3 * 2 comes first.']),
  po(s(3), 2, 'What does this code print?', ['console.log(10 / 4);'],
    ['2', '2.5', '3', 'Error'], 1,
    '/ gives the exact answer with decimals.',
    ['/ keeps the decimal part.', 'Ten divided by four is two and a half.']),
  po(s(3), 3, 'What does this code print?', ['console.log(Math.floor(10 / 4));'],
    ['2.5', '2', '3', '1'], 1,
    '10 / 4 is 2.5 and Math.floor rounds it down to 2.',
    ['Work out the inside first.', 'floor means down.']),
  po(s(3), 4, 'What does this code print?', ['console.log(10 % 3);'],
    ['3', '1', '0', '3.33'], 1,
    '% gives the remainder. 10 = 3 * 3 + 1, so the remainder is 1.',
    ['% is the remainder, not a percent.', '3 fits into 10 three times, what is left?']),
  po(s(3), 5, 'What does this code print?', ['console.log(2 ** 3);'],
    ['6', '5', '8', '9'], 2,
    '2 ** 3 means 2 * 2 * 2 = 8.',
    ['** is power.', 'Multiply 2 by itself 3 times.']),
  fb(s(3), 6, 'Fill the blank so the code prints 2, the remainder of 17 divided by 5.', ['console.log(17 ____ 5);'],
    ['%', '/', '**', 'Math'], 0,
    '17 = 5 * 3 + 2, and % gives that leftover 2.',
    ['You need the leftover part.', 'It is the percent sign.']),
  fb(s(3), 7, 'Fill the blank so the code prints 9.', ['console.log(3 ____ 2);'],
    ['**', '*', '/', '%'], 0,
    '3 ** 2 is 3 squared, which is 9. 3 * 2 would be 6.',
    ['9 is 3 times 3.', 'You need the power operator.']),
  ty(s(3), 8, 'Type the number that makes the code print 20.', ['console.log(4 * ____);'],
    ['5'],
    '4 * 5 = 20.',
    ['Divide 20 by 4.', 'It is a single digit.'],
    'Type a number'),
  dr(s(3), 9, 'Put the lines in order so the code prints 30.',
    ['let apples = 10;', 'apples = apples * 3;', 'console.log(apples);'],
    'Create the variable, change it, then print it.',
    ['The variable must exist first.', 'Print comes last.']),
  gr(s(3), 10, 'Tap every expression that equals 8.',
    [
      ['2 ** 3', true],
      ['Math.floor(17 / 2)', true],
      ['4 + 4', true],
      ['3 * 3', false],
      ['17 % 9', true],
      ['20 / 4', false],
    ],
    '3 * 3 is 9 and 20 / 4 is 5. The others all give 8.',
    ['Work each one out.', 'Math.floor(8.5) is 8.']),
];

module.exports = { lessons, puzzles };
