const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_beg_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Numbers and Math',
    explanation:
      'Dart does maths with + - * and /. A single / always gives a double (a number with a decimal), so 10 / 4 is 2.5. ~/ divides and drops the decimal part, so 10 ~/ 4 is 2. % gives the remainder. A double always prints with a decimal point, like 7.0. Multiplying and dividing happen before adding and subtracting.',
    example: ['print(7 + 3 * 2);', 'print(10 / 4);', 'print(10 ~/ 4);', 'print(10 % 3);'],
    output: ['13', '2.5', '2', '1'],
    tip: 'Use brackets to change the order, like (7 + 3) * 2.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['print(7 + 3 * 2);'],
    ['20', '13', '16', 'Error'], 1,
    'Multiplication goes first: 3 * 2 = 6, then 7 + 6 = 13.',
    ['Multiply before you add.', '3 * 2 comes first.']),
  po(s(3), 2, 'What does this code print?', ['print(10 / 4);'],
    ['2', '2.5', '3', 'Error'], 1,
    'A single / always gives a double, so 10 / 4 is 2.5.',
    ['/ keeps the decimal part.', 'Ten divided by four is two and a half.']),
  po(s(3), 3, 'What does this code print?', ['print(10 ~/ 4);'],
    ['2.5', '2', '3', '1'], 1,
    '~/ divides and drops the decimal part, so the answer is 2.',
    ['~/ is integer division.', 'The decimals are thrown away.']),
  po(s(3), 4, 'What does this code print?', ['print(10 % 3);'],
    ['3', '1', '0', '3.33'], 1,
    '% gives the remainder. 10 = 3 * 3 + 1, so the remainder is 1.',
    ['% is the remainder, not a percent.', '3 fits into 10 three times, what is left?']),
  po(s(3), 5, 'What does this code print?', ['print(2 * 3.5);'],
    ['7', '7.0', '6', 'Error'], 1,
    'One number is a double, so the answer is a double and prints as 7.0.',
    ['3.5 has a decimal part.', 'A double prints with a decimal point.']),
  fb(s(3), 6, 'Fill the blank so the code prints 2, the remainder of 17 divided by 5.', ['print(17 ____ 5);'],
    ['%', '/', '~/', '*'], 0,
    '17 = 5 * 3 + 2, and % gives that leftover 2.',
    ['You need the leftover part.', 'It is the percent sign.']),
  fb(s(3), 7, 'Fill the blank so the code prints 3, the whole number result of 17 divided by 5.', ['print(17 ____ 5);'],
    ['~/', '/', '%', '**'], 0,
    '~/ divides and drops the decimal part, so 17 ~/ 5 is 3.',
    ['You want no decimals.', 'It starts with a tilde.']),
  ty(s(3), 8, 'Type the number that makes the code print 20.', ['print(4 * ____);'],
    ['5'],
    '4 * 5 = 20.',
    ['Divide 20 by 4.', 'It is a single digit.'],
    'Type a number'),
  dr(s(3), 9, 'Put the lines in order so the code prints 30.',
    ['int apples = 10;', 'apples = apples * 3;', 'print(apples);'],
    'Create the variable, change it, then print it.',
    ['The variable must exist first.', 'Print comes last.']),
  gr(s(3), 10, 'Tap every expression that equals 8.',
    [
      ['2 * 4', true],
      ['16 ~/ 2', true],
      ['4 + 4', true],
      ['3 * 3', false],
      ['17 % 9', true],
      ['20 / 4', false],
    ],
    '3 * 3 is 9 and 20 / 4 is 5.0. The others all give 8.',
    ['Work each one out.', '/ gives a double.']),
];

module.exports = { lessons, puzzles };
