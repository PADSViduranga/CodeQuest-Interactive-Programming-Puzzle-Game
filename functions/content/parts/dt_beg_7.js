const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_beg_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: The Basics',
    explanation:
      'The boss mixes everything from this level: print, variables and types, maths (/ vs ~/ and %), strings and interpolation, if and else, and loops. Work through each question slowly, one line at a time, and keep track of what each variable holds.',
    example: ['int total = 0;', 'for (int i = 1; i <= 3; i++) {', '  total += i;', '}', 'print("Total: $total");'],
    output: ['Total: 6'],
    tip: 'Write down each variable after every line.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['int a = 7;', 'int b = 2;', 'print(a / b);'],
    ['3', '3.5', '4', 'Error'], 1,
    'A single / always gives a double, so 7 / 2 is 3.5.',
    ['/ keeps decimals in Dart.', 'Seven divided by two.']),
  po(s(7), 2, 'What does this code print?', ['String s = "dart";', 'print(s[0].toUpperCase() + s.substring(1));'],
    ['dart', 'Dart', 'DART', 'dARt'], 1,
    'The first letter is made uppercase and substring(1) gives the rest, so the result is Dart.',
    ['s[0] is d.', 'substring(1) is everything after the first letter.']),
  po(s(7), 3, 'What does this code print?', ['int count = 0;', 'for (int i = 0; i < 10; i++) {', '  if (i % 3 == 0) count++;', '}', 'print(count);'],
    ['3', '4', '9', '10'], 1,
    'The values 0, 3, 6 and 9 are divisible by 3, so count is 4.',
    ['% 3 == 0 means divisible by 3.', 'Check 0 to 9.']),
  po(s(7), 4, 'What does this code print?', ['int n = 15;', 'if (n % 3 == 0 && n % 5 == 0) {', '  print("FizzBuzz");', '} else if (n % 3 == 0) {', '  print("Fizz");', '} else {', '  print(n);', '}'],
    ['Fizz', 'Buzz', 'FizzBuzz', '15'], 2,
    '15 is divisible by both 3 and 5, so the first condition is true.',
    ['Both checks must pass.', 'The first true branch wins.']),
  po(s(7), 5, 'What does this code print?', ['var total = 0;', 'for (var n in [1, 2, 3]) {', '  total += n * 2;', '}', 'print("Total: $total");'],
    ['Total: 6', 'Total: 12', 'Total: $total', 'Total: 3'], 1,
    'Each number is doubled: 2 + 4 + 6 = 12.',
    ['Double each number then add.', '$total inserts the value.']),
  fb(s(7), 6, 'Fill the blank so the code prints 4, the whole number result of 9 divided by 2.', ['print(9 ____ 2);'],
    ['~/', '/', '%', '*'], 0,
    '~/ divides and drops the decimal part, so 9 ~/ 2 is 4.',
    ['You want no decimals.', 'It starts with a tilde.']),
  fb(s(7), 7, 'Fill the blank so the loop adds up 1 to 5.', ['int sum = 0;', 'for (int i = 1; i <= 5; i++) {', '  sum ____ i;', '}', 'print(sum);'],
    ['+=', '=', '==', '++'], 0,
    '+= adds i to sum each time, giving 15.',
    ['Add to the running total.', 'It is a shorthand for sum = sum + i.']),
  ty(s(7), 8, 'Type the keyword that stops a loop completely.', ['for (int i = 0; i < 9; i++) {', '  if (i == 4) ____;', '}'],
    ['break'],
    'break ends the loop immediately.',
    ['Five letters.', 'It breaks out of the loop.'],
    'Type the missing word'),
  dr(s(7), 9, 'Put the lines in order so the code prints Even or Odd for n = 4.',
    ['int n = 4;', 'if (n % 2 == 0) {', '  print("Even");', '} else {', '  print("Odd");', '}'],
    'Create n, test it with if, then the true block and the else block.',
    ['n must exist first.', 'else comes after the if block.']),
  gr(s(7), 10, 'Tap every statement that is correct Dart.',
    [
      ['int age = 15;', true],
      ['String name = "Sam";', true],
      ['print("Hi $name");', true],
      ['int age = "15";', false],
      ['if (x = 5) { }', false],
      ['for (int i = 0; i < 3; i++) { }', true],
    ],
    'An int cannot hold text and if (x = 5) assigns instead of comparing, so Dart rejects both.',
    ['Check the types.', 'A condition uses == to compare.']),
];

module.exports = { lessons, puzzles };
