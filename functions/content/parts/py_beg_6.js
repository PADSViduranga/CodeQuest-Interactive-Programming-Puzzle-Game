const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_beg_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Loops',
    explanation:
      'A loop repeats code. for i in range(3) runs 3 times with i = 0, 1, 2. range(1, 4) counts from 1 up to 3 (the end number is not included). A while loop keeps going as long as its condition is True. break stops a loop early.',
    example: ['for i in range(3):', '    print(i)', 'count = 0', 'while count < 2:', '    count = count + 1', 'print(count)'],
    output: ['0', '1', '2', '2'],
    tip: 'range(n) starts at 0 and stops before n.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['for i in range(3):', '    print(i)'],
    ['0 1 2', '1 2 3', '0 1 2 3', 'Error'], 0,
    'range(3) gives 0, 1, 2, each printed on its own line.',
    ['range starts at 0.', 'It stops before 3.']),
  po(s(6), 2, 'What does this code print?', ['for i in range(1, 4):', '    print(i)'],
    ['1 2 3', '1 2 3 4', '0 1 2 3', '2 3 4'], 0,
    'range(1, 4) starts at 1 and stops before 4.',
    ['The first number is where it starts.', 'The last number is not included.']),
  po(s(6), 3, 'What does this code print?', ['total = 0', 'for i in range(1, 4):', '    total = total + i', 'print(total)'],
    ['3', '6', '10', '4'], 1,
    '1 + 2 + 3 = 6.',
    ['i is 1, then 2, then 3.', 'Add them up.']),
  po(s(6), 4, 'What does this code print?', ['count = 0', 'while count < 3:', '    count = count + 1', 'print(count)'],
    ['2', '3', '4', '0'], 1,
    'The loop stops when count reaches 3, so 3 is printed.',
    ['It adds 1 each time.', 'It stops when count < 3 is False.']),
  po(s(6), 5, 'What does this code print?', ['for i in range(5):', '    if i == 2:', '        break', '    print(i)'],
    ['0 1', '0 1 2', '0 1 2 3 4', '2'], 0,
    'When i becomes 2, break stops the loop before printing it.',
    ['break ends the loop immediately.', 'Only 0 and 1 get printed.']),
  fb(s(6), 6, 'Fill the blank so the loop runs 4 times.', ['for i in ____(4):', '    print("Go")'],
    ['range', 'loop', 'repeat', 'count'], 0,
    'range(4) makes the loop run 4 times.',
    ['It is a built-in function.', 'It makes a run of numbers.']),
  fb(s(6), 7, 'Fill the blank so the loop keeps going while lives is more than 0.', ['lives = 3', 'while lives ____ 0:', '    lives = lives - 1'],
    ['>', '<', '==', '='], 0,
    'lives > 0 is True for 3, 2 and 1, and the loop stops at 0.',
    ['More than means greater than.', 'You want it True while lives is positive.']),
  ty(s(6), 8, 'Type the number so the loop prints Hi 5 times.', ['for i in range(____):', '    print("Hi")'],
    ['5'],
    'range(5) repeats the loop 5 times.',
    ['It is the number of times.', 'A single digit.'],
    'Type a number'),
  dr(s(6), 9, 'Put the lines in order so the code prints Start, 0, 1.',
    ['print("Start")', 'for i in range(2):', '    print(i)'],
    'Start is printed first, then the loop prints 0 and 1.',
    ['Start comes before the loop.', 'The indented line belongs to the loop.']),
  gr(s(6), 10, 'Tap every loop that runs exactly 3 times.',
    [
      ['for i in range(3):', true],
      ['for i in range(1, 4):', true],
      ['for i in range(4):', false],
      ['for i in range(0, 3):', true],
      ['for i in range(2):', false],
      ['for i in range(1, 3):', false],
    ],
    'range(1, 3) only gives 1 and 2. The end number is never included.',
    ['Count the numbers range gives.', 'The end number is not included.']),
];

module.exports = { lessons, puzzles };
