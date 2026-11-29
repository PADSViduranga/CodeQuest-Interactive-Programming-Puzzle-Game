const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_beg_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Loops',
    explanation:
      'A loop repeats code. A for loop has three parts: a start, a condition and a step, like for (int i = 0; i < 3; i++). for (var x in list) goes through every item of a list. A while loop repeats as long as its condition is true. break stops a loop early and continue skips to the next round. i++ means add 1 to i.',
    example: ['for (int i = 0; i < 3; i++) {', '  print(i);', '}', 'for (var f in ["a", "b"]) {', '  print(f);', '}'],
    output: ['0', '1', '2', 'a', 'b'],
    tip: 'i < 3 stops before 3, so the loop runs for 0, 1 and 2.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['for (int i = 0; i < 3; i++) {', '  print(i);', '}'],
    ['1 2 3', '0 1 2', '0 1 2 3', '3'], 1,
    'i starts at 0 and the loop stops before it reaches 3, so it prints 0, 1 and 2.',
    ['i starts at 0.', 'i < 3 stops before 3.']),
  po(s(6), 2, 'What does this code print?', ['for (var f in ["a", "b"]) {', '  print(f);', '}'],
    ['a then b on separate lines', 'ab', '["a", "b"]', 'Error'], 0,
    'The loop goes through each item and prints it on its own line.',
    ['f is each item in turn.', 'print makes a new line.']),
  po(s(6), 3, 'What does this code print?', ['int n = 0;', 'while (n < 3) {', '  n++;', '}', 'print(n);'],
    ['0', '2', '3', '4'], 2,
    'n goes 1, 2, 3. At 3 the condition n < 3 is false and the loop ends.',
    ['n++ adds 1.', 'It stops when n reaches 3.']),
  po(s(6), 4, 'What does this code print?', ['for (int i = 1; i <= 5; i++) {', '  if (i == 3) break;', '  print(i);', '}'],
    ['1 2', '1 2 3', '1 2 4 5', '3'], 0,
    'break ends the loop when i is 3, before it can print, so only 1 and 2 are shown.',
    ['break stops the loop.', 'It stops before printing 3.']),
  po(s(6), 5, 'What does this code print?', ['int total = 0;', 'for (int i = 1; i <= 4; i++) {', '  total += i;', '}', 'print(total);'],
    ['4', '6', '10', '24'], 2,
    'It adds 1 + 2 + 3 + 4 which is 10.',
    ['+= adds to total each time.', 'Add the numbers 1 to 4.']),
  fb(s(6), 6, 'Fill the blank so the loop runs 5 times, for i from 0 to 4.', ['for (int i = 0; i ____ 5; i++) {', '  print(i);', '}'],
    ['<', '<=', '>', '=='], 0,
    'i < 5 stops before 5, so i is 0, 1, 2, 3 and 4.',
    ['Stop before 5.', 'It is the less than sign.']),
  fb(s(6), 7, 'Fill the blank so the loop stops early when i is 2.', ['for (int i = 0; i < 5; i++) {', '  if (i == 2) ____;', '}'],
    ['break', 'stop', 'exit', 'return'], 0,
    'break ends the loop straight away.',
    ['It breaks out of the loop.', 'Five letters.']),
  ty(s(6), 8, 'Type the keyword that skips to the next round of the loop.', ['for (int i = 0; i < 5; i++) {', '  if (i == 2) ____;', '  print(i);', '}'],
    ['continue'],
    'continue skips the rest of this round and moves on to the next.',
    ['It is not break.', 'It starts with con.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the loop prints 0, 1, 2.',
    ['for (int i = 0; i < 3; i++) {', '  print(i);', '}'],
    'The for line opens the loop, the body goes next and the closing brace ends it.',
    ['The for line starts.', 'The closing brace is last.']),
  gr(s(6), 10, 'Tap every loop that runs exactly 3 times.',
    [
      ['for (int i = 0; i < 3; i++)', true],
      ['for (int i = 1; i <= 3; i++)', true],
      ['for (int i = 0; i <= 3; i++)', false],
      ['for (var x in [7, 8, 9])', true],
      ['for (int i = 0; i < 4; i++)', false],
      ['for (int i = 2; i < 3; i++)', false],
    ],
    'i <= 3 from 0 runs 4 times, i < 4 from 0 runs 4 times and starting at 2 runs once.',
    ['Count the values of i.', 'Check whether the end is included.']),
];

module.exports = { lessons, puzzles };
