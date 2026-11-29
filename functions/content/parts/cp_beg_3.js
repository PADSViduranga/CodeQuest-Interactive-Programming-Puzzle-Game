const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_beg_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Numbers and Math',
    explanation:
      'C++ does maths with + - * / and % (the remainder). When both numbers are int, / drops the decimal part, so 10 / 4 is 2. If one number is a double, like 4.0, you get the exact answer 2.5. With #include <cmath> you also get sqrt(x) and pow(a, b).',
    example: ['cout << 7 + 3 * 2 << endl;', 'cout << 10 / 4 << endl;', 'cout << 10 / 4.0 << endl;', 'cout << 10 % 3 << endl;'],
    output: ['13', '2', '2.5', '1'],
    tip: 'Multiplying and dividing happen before adding and subtracting.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['cout << 7 + 3 * 2 << endl;'],
    ['20', '13', '16', 'Error'], 1,
    'Multiplication goes first: 3 * 2 = 6, then 7 + 6 = 13.',
    ['Multiply before you add.', '3 * 2 comes first.']),
  po(s(3), 2, 'What does this code print?', ['cout << 10 / 4 << endl;'],
    ['2', '2.5', '3', 'Error'], 0,
    'Both numbers are int, so C++ drops the decimal part and gives 2.',
    ['Both are whole numbers.', 'int division drops the decimals.']),
  po(s(3), 3, 'What does this code print?', ['cout << 10 / 4.0 << endl;'],
    ['2', '2.5', '3', 'Error'], 1,
    '4.0 is a double, so C++ gives the exact answer 2.5.',
    ['One number has a decimal point.', 'The answer keeps its decimals.']),
  po(s(3), 4, 'What does this code print?', ['cout << 10 % 3 << endl;'],
    ['3', '1', '0', '3.33'], 1,
    '% gives the remainder. 10 = 3 * 3 + 1, so the remainder is 1.',
    ['% is the remainder, not a percent.', '3 fits into 10 three times, what is left?']),
  po(s(3), 5, 'What does this code print?', ['cout << pow(2, 3) << endl;'],
    ['6', '8', '9', 'Error'], 1,
    'pow(2, 3) is 2 to the power of 3, which is 8.',
    ['pow means power.', '2 * 2 * 2.']),
  fb(s(3), 6, 'Fill the blank so the code prints 2, the remainder of 17 divided by 5.', ['cout << (17 ____ 5) << endl;'],
    ['%', '/', '*', 'pow'], 0,
    '17 = 5 * 3 + 2, and % gives that leftover 2.',
    ['You need the leftover part.', 'It is the percent sign.']),
  fb(s(3), 7, 'Fill the blank so the code prints 4.', ['cout << ____(16) << endl;'],
    ['sqrt', 'pow', 'abs', 'max'], 0,
    'sqrt gives the square root, and the square root of 16 is 4.',
    ['What times itself is 16?', 'Four letters.']),
  ty(s(3), 8, 'Type the number that makes the code print 20.', ['cout << 4 * ____ << endl;'],
    ['5'],
    '4 * 5 = 20.',
    ['Divide 20 by 4.', 'It is a single digit.'],
    'Type a number'),
  dr(s(3), 9, 'Put the lines in order so the code prints 30.',
    ['int apples = 10;', 'apples = apples * 3;', 'cout << apples << endl;'],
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
