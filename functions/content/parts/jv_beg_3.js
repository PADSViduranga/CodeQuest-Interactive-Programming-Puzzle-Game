const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_beg_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Numbers and Math',
    explanation:
      'Java does maths with + - * / and % (the remainder). When both numbers are int, / drops the decimal part, so 10 / 4 is 2. If one number is a double, like 4.0, you get the exact answer 2.5. The Math class has helpers like Math.max(a, b), Math.sqrt(x) and Math.pow(a, b).',
    example: ['System.out.println(7 + 3 * 2);', 'System.out.println(10 / 4);', 'System.out.println(10 / 4.0);', 'System.out.println(10 % 3);'],
    output: ['13', '2', '2.5', '1'],
    tip: 'Multiplying and dividing happen before adding and subtracting.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['System.out.println(7 + 3 * 2);'],
    ['20', '13', '16', 'Error'], 1,
    'Multiplication goes first: 3 * 2 = 6, then 7 + 6 = 13.',
    ['Multiply before you add.', '3 * 2 comes first.']),
  po(s(3), 2, 'What does this code print?', ['System.out.println(10 / 4);'],
    ['2', '2.5', '3', 'Error'], 0,
    'Both numbers are int, so Java drops the decimal part and gives 2.',
    ['Both are whole numbers.', 'int division drops the decimals.']),
  po(s(3), 3, 'What does this code print?', ['System.out.println(10 / 4.0);'],
    ['2', '2.5', '3', 'Error'], 1,
    '4.0 is a double, so Java gives the exact answer 2.5.',
    ['One number has a decimal point.', 'The answer keeps its decimals.']),
  po(s(3), 4, 'What does this code print?', ['System.out.println(10 % 3);'],
    ['3', '1', '0', '3.33'], 1,
    '% gives the remainder. 10 = 3 * 3 + 1, so the remainder is 1.',
    ['% is the remainder, not a percent.', '3 fits into 10 three times, what is left?']),
  po(s(3), 5, 'What does this code print?', ['System.out.println(Math.max(4, 9));'],
    ['4', '9', '13', 'Error'], 1,
    'Math.max gives the bigger of the two numbers.',
    ['max means the largest.', 'Compare 4 and 9.']),
  fb(s(3), 6, 'Fill the blank so the code prints 2, the remainder of 17 divided by 5.', ['System.out.println(17 ____ 5);'],
    ['%', '/', '*', 'Math'], 0,
    '17 = 5 * 3 + 2, and % gives that leftover 2.',
    ['You need the leftover part.', 'It is the percent sign.']),
  fb(s(3), 7, 'Fill the blank so the code prints 8.0.', ['System.out.println(Math.____(2, 3));'],
    ['pow', 'max', 'sqrt', 'abs'], 0,
    'Math.pow(2, 3) is 2 to the power of 3, which is 8.0.',
    ['You need a power.', 'Three letters.']),
  ty(s(3), 8, 'Type the number that makes the code print 20.', ['System.out.println(4 * ____);'],
    ['5'],
    '4 * 5 = 20.',
    ['Divide 20 by 4.', 'It is a single digit.'],
    'Type a number'),
  dr(s(3), 9, 'Put the lines in order so the code prints 30.',
    ['int apples = 10;', 'apples = apples * 3;', 'System.out.println(apples);'],
    'Create the variable, change it, then print it.',
    ['The variable must exist first.', 'Print comes last.']),
  gr(s(3), 10, 'Tap every int expression that equals 8.',
    [
      ['2 * 4', true],
      ['16 / 2', true],
      ['4 + 4', true],
      ['3 * 3', false],
      ['17 % 9', true],
      ['20 / 4', false],
    ],
    '3 * 3 is 9 and 20 / 4 is 5. The others all give 8.',
    ['Work each one out.', 'Remember int division drops decimals.']),
];

module.exports = { lessons, puzzles };
