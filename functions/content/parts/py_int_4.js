const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_int_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Loops Deeper',
    explanation:
      'A for loop can walk through a list or a string: for item in items. range(start, stop, step) can count in jumps, like range(0, 10, 3). continue skips to the next round and break stops the loop. A loop inside a loop is called a nested loop and the inside one runs fully for every round of the outside one.',
    example: ['for n in [1, 2, 3]:', '    print(n * 2)', 'for i in range(0, 10, 5):', '    print(i)'],
    output: ['2', '4', '6', '0', '5'],
    tip: 'range(0, 10, 3) gives 0, 3, 6, 9 and never reaches 10.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['for n in [1, 2, 3]:', '    print(n * 2)'],
    ['1 2 3', '2 4 6', '2 4 6 8', 'Error'], 1,
    'n is each item in turn, and each one is doubled.',
    ['n takes each value in the list.', 'Double 1, then 2, then 3.']),
  po(s(4), 2, 'What does this code print?', ['for i in range(0, 10, 3):', '    print(i)'],
    ['0 3 6', '0 3 6 9', '3 6 9', '0 1 2 3'], 1,
    'It counts in steps of 3: 0, 3, 6, 9. The next one, 12, is past 10.',
    ['The third number is the step.', 'Keep adding 3 while below 10.']),
  po(s(4), 3, 'What does this code print?', ['for ch in "cat":', '    print(ch)'],
    ['cat', 'c, a, t on separate lines', 't, a, c on separate lines', 'Error'], 1,
    'A for loop over a string gives one letter at a time.',
    ['A string is a row of letters.', 'Each letter is printed on its own line.']),
  po(s(4), 4, 'What does this code print?', ['for i in range(5):', '    if i % 2 == 0:', '        continue', '    print(i)'],
    ['0 2 4', '1 3', '1 2 3 4', '0 1 2 3 4'], 1,
    'continue skips the even numbers, so only 1 and 3 are printed.',
    ['continue skips the rest of that round.', 'Even numbers are skipped.']),
  po(s(4), 5, 'What does this code print?', ['count = 0', 'for a in range(2):', '    for b in range(3):', '        count = count + 1', 'print(count)'],
    ['5', '6', '2', '3'], 1,
    'The inside loop runs 3 times for each of the 2 outside rounds: 2 * 3 = 6.',
    ['The inner loop runs completely each time.', 'Multiply 2 by 3.']),
  fb(s(4), 6, 'Fill the blank to loop over every item in the list.', ['names = ["Ann", "Bo"]', 'for n ____ names:', '    print(n)'],
    ['in', 'of', 'on', 'is'], 0,
    'A for loop uses the word in.',
    ['It is a two letter word.', 'for item in list.']),
  fb(s(4), 7, 'Fill the blank to skip to the next round when i is 2.', ['for i in range(4):', '    if i == 2:', '        ____', '    print(i)'],
    ['continue', 'break', 'skip', 'next'], 0,
    'continue jumps to the next round. break would stop the whole loop.',
    ['You want to skip, not stop.', 'It is a Python keyword.']),
  ty(s(4), 8, 'Type the step so the code prints 0, 2, 4, 6, 8.', ['for i in range(0, 10, ____):', '    print(i)'],
    ['2'],
    'Counting from 0 in steps of 2 gives 0, 2, 4, 6, 8.',
    ['Look at how much each number grows.', 'A single digit.'],
    'Type a number'),
  dr(s(4), 9, 'Put the lines in order so the code prints 6.',
    ['total = 0', 'for n in [1, 2, 3]:', '    total = total + n', 'print(total)'],
    'Start the total, add inside the loop, then print at the end.',
    ['total must exist before the loop.', 'print is outside the loop.']),
  gr(s(4), 10, 'Tap every loop that prints exactly 4 lines.',
    [
      ['for i in range(4):    print(i)', true],
      ['for i in range(1, 5):    print(i)', true],
      ['for n in [5, 6, 7, 8]:    print(n)', true],
      ['for i in range(0, 8, 2):    print(i)', true],
      ['for i in range(5):    print(i)', false],
      ['for ch in "abc":    print(ch)', false],
    ],
    'range(5) runs 5 times and "abc" has 3 letters. range(0, 8, 2) gives 0, 2, 4, 6.',
    ['Count how many values each loop gives.', 'Watch the step in the last range.']),
];

module.exports = { lessons, puzzles };
