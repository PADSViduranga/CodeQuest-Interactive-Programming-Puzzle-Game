const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_beg_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Loops',
    explanation:
      'A loop repeats code. for (int i = 0; i < 3; i++) starts i at 0, keeps going while i < 3 and adds 1 each round, so it runs 3 times. A while loop keeps going as long as its condition is true. break stops a loop early.',
    example: ['for (int i = 0; i < 3; i++) {', '  System.out.println(i);', '}', 'int count = 0;', 'while (count < 2) {', '  count = count + 1;', '}', 'System.out.println(count);'],
    output: ['0', '1', '2', '2'],
    tip: 'The loop stops as soon as the condition in the middle becomes false.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['for (int i = 0; i < 3; i++) {', '  System.out.println(i);', '}'],
    ['0 1 2', '1 2 3', '0 1 2 3', 'Error'], 0,
    'i starts at 0 and the loop stops before it reaches 3.',
    ['i starts at 0.', 'It stops when i < 3 is false.']),
  po(s(6), 2, 'What does this code print?', ['for (int i = 1; i < 4; i++) {', '  System.out.println(i);', '}'],
    ['1 2 3', '1 2 3 4', '0 1 2 3', '2 3 4'], 0,
    'i starts at 1 and the loop stops before it reaches 4.',
    ['Start at 1.', 'Stop before 4.']),
  po(s(6), 3, 'What does this code print?', ['int total = 0;', 'for (int i = 1; i <= 3; i++) {', '  total = total + i;', '}', 'System.out.println(total);'],
    ['3', '6', '10', '4'], 1,
    '1 + 2 + 3 = 6. <= means the 3 is included.',
    ['i is 1, then 2, then 3.', 'Add them up.']),
  po(s(6), 4, 'What does this code print?', ['int count = 0;', 'while (count < 3) {', '  count = count + 1;', '}', 'System.out.println(count);'],
    ['2', '3', '4', '0'], 1,
    'The loop stops when count reaches 3, so 3 is printed.',
    ['It adds 1 each time.', 'It stops when count < 3 is false.']),
  po(s(6), 5, 'What does this code print?', ['for (int i = 0; i < 5; i++) {', '  if (i == 2) {', '    break;', '  }', '  System.out.println(i);', '}'],
    ['0 1', '0 1 2', '0 1 2 3 4', '2'], 0,
    'When i becomes 2, break stops the loop before printing it.',
    ['break ends the loop immediately.', 'Only 0 and 1 get printed.']),
  fb(s(6), 6, 'Fill the blank so the loop runs 4 times.', ['for (int i = 0; i < ____; i++) {', '  System.out.println("Go");', '}'],
    ['4', '3', '5', 'i'], 0,
    'Starting at 0 and stopping before 4 gives 4 rounds.',
    ['Start at 0.', 'The number is how many rounds.']),
  fb(s(6), 7, 'Fill the blank so the loop keeps going while lives is more than 0.', ['int lives = 3;', 'while (lives ____ 0) {', '  lives = lives - 1;', '}'],
    ['>', '<', '==', '='], 0,
    'lives > 0 is true for 3, 2 and 1, and the loop stops at 0.',
    ['More than means greater than.', 'You want it true while lives is positive.']),
  ty(s(6), 8, 'Type the number so the loop prints Hi 5 times.', ['for (int i = 0; i < ____; i++) {', '  System.out.println("Hi");', '}'],
    ['5'],
    'Starting at 0 and stopping before 5 gives 5 rounds.',
    ['It is the number of rounds.', 'A single digit.'],
    'Type a number'),
  dr(s(6), 9, 'Put the lines in order so the code prints Start, 0, 1.',
    ['System.out.println("Start");', 'for (int i = 0; i < 2; i++) {', '  System.out.println(i);', '}'],
    'Start is printed first, then the loop prints 0 and 1.',
    ['Start comes before the loop.', 'The bracket closes the loop.']),
  gr(s(6), 10, 'Tap every loop that runs exactly 3 times.',
    [
      ['for (int i = 0; i < 3; i++)', true],
      ['for (int i = 1; i <= 3; i++)', true],
      ['for (int i = 0; i < 4; i++)', false],
      ['for (int i = 1; i < 4; i++)', true],
      ['for (int i = 0; i < 2; i++)', false],
      ['for (int i = 1; i < 3; i++)', false],
    ],
    'Count the values i takes. i < 4 starting at 0 gives 4 rounds and i < 3 starting at 1 gives 2.',
    ['Count the rounds.', 'Watch < versus <=.']),
];

module.exports = { lessons, puzzles };
