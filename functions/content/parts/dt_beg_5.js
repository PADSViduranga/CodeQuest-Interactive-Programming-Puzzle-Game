const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_beg_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Conditions',
    explanation:
      'An if statement runs code only when its condition is true. The condition goes in brackets and the code in curly braces. else runs when the condition is false, and else if checks another condition. Compare with == (equal), != (not equal), > < >= <=. Combine with && (and), || (or) and ! (not). A condition must be a bool, so if (1) does not work in Dart.',
    example: ['int age = 15;', 'if (age >= 18) {', '  print("Adult");', '} else {', '  print("Minor");', '}'],
    output: ['Minor'],
    tip: 'Use == to compare. A single = stores a value.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['int x = 5;', 'if (x > 3) {', '  print("big");', '}'],
    ['big', 'nothing', 'x', 'Error'], 0,
    '5 is greater than 3, so the condition is true.',
    ['Is 5 greater than 3?', 'The block runs when true.']),
  po(s(5), 2, 'What does this code print?', ['int x = 2;', 'if (x > 3) {', '  print("big");', '} else {', '  print("small");', '}'],
    ['big', 'small', 'big and small', 'nothing'], 1,
    '2 is not greater than 3, so the else part runs.',
    ['Is 2 greater than 3?', 'else runs when the condition is false.']),
  po(s(5), 3, 'What does this code print?', ['int n = 10;', 'if (n < 5) {', '  print("A");', '} else if (n < 20) {', '  print("B");', '} else {', '  print("C");', '}'],
    ['A', 'B', 'C', 'B and C'], 1,
    'n < 5 is false, n < 20 is true, so B runs and the rest is skipped.',
    ['Check from the top.', 'Stop at the first true condition.']),
  po(s(5), 4, 'What does this code print?', ['bool a = true;', 'bool b = false;', 'print(a && b);'],
    ['true', 'false', 'a', 'Error'], 1,
    '&& needs both sides to be true. b is false, so the result is false.',
    ['&& means and.', 'Both must be true.']),
  po(s(5), 5, 'What does this code print?', ['print(5 == 5.0);'],
    ['true', 'false', '5', 'Error'], 0,
    'Dart compares the values, and 5 equals 5.0, so the result is true.',
    ['== compares the values.', 'Both are the number five.']),
  fb(s(5), 6, 'Fill the blank so the code checks if x is equal to 10.', ['if (x ____ 10) {', '  print("ten");', '}'],
    ['==', '=', '!=', '=>'], 0,
    '== compares two values. A single = would store a value.',
    ['Two characters.', 'It is a double equals sign.']),
  fb(s(5), 7, 'Fill the blank so the message shows when age is 18 or more.', ['if (age ____ 18) {', '  print("Adult");', '}'],
    ['>=', '<=', '<', '=='], 0,
    '>= means greater than or equal to, so 18 itself counts.',
    ['18 must be included.', 'It points the other way to <=.']),
  ty(s(5), 8, 'Type the keyword that runs when the if condition is false.', ['if (x > 3) {', '  print("big");', '} ____ {', '  print("small");', '}'],
    ['else'],
    'else holds the code that runs when the condition is false.',
    ['It is a four letter word.', 'It means otherwise.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order to build a working if and else.',
    ['if (score >= 50) {', '  print("Pass");', '} else {', '  print("Fail");', '}'],
    'if comes first, then its block, then else and its block.',
    ['The if line starts it.', 'The closing brace comes last.']),
  gr(s(5), 10, 'Tap every condition that is true when x = 5.',
    [
      ['x == 5', true],
      ['x > 3', true],
      ['x != 5', false],
      ['x < 5', false],
      ['x >= 5', true],
      ['x > 3 && x < 5', false],
    ],
    'x != 5, x < 5 and x > 3 && x < 5 are all false when x is 5.',
    ['Put 5 in place of x.', 'For && both sides must be true.']),
];

module.exports = { lessons, puzzles };
