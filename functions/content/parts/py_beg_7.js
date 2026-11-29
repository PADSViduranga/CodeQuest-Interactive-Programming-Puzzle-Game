const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_beg_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: The Basics',
    explanation:
      'Time to use everything: print, variables, math, strings, if and loops. Read each line slowly, work out the value of every variable, and remember Python runs from top to bottom.',
    example: ['total = 0', 'for i in range(1, 4):', '    total = total + i', 'if total > 5:', '    print("big")'],
    output: ['big'],
    tip: 'Write down the value of each variable as you go. It makes tricky questions easy.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['x = 4', 'y = x * 2', 'print(y + 1)'],
    ['8', '9', '10', 'Error'], 1,
    'y is 8, so y + 1 is 9.',
    ['Work out y first.', 'x * 2 is 8.']),
  po(s(7), 2, 'What does this code print?', ['print("ab" * 2 + "c")'],
    ['abc', 'ababc', 'ab2c', 'Error'], 1,
    '"ab" * 2 is abab, then + "c" joins c on the end.',
    ['Repeat first, then join.', 'abab then c.']),
  po(s(7), 3, 'What does this code print?', ['n = 7', 'if n % 2 == 0:', '    print("even")', 'else:', '    print("odd")'],
    ['even', 'odd', '7', 'Error'], 1,
    '7 % 2 is 1, not 0, so the else part runs.',
    ['% gives the remainder.', 'The remainder of 7 / 2 is 1.']),
  po(s(7), 4, 'What does this code print?', ['total = 0', 'for i in range(4):', '    total = total + i', 'print(total)'],
    ['4', '6', '10', '3'], 1,
    '0 + 1 + 2 + 3 = 6.',
    ['range(4) is 0, 1, 2, 3.', 'Add them up.']),
  po(s(7), 5, 'What does this code print?', ['print(len("hello") * 2)'],
    ['5', '10', '52', 'Error'], 1,
    'len("hello") is 5, and 5 * 2 is 10.',
    ['Work out len first.', 'Hello has 5 letters.']),
  fb(s(7), 6, 'Fill the blank so the code prints big.', ['score = 80', 'if score ____ 50:', '    print("big")'],
    ['>', '<', '==', '<='], 0,
    '80 is greater than 50, so > makes the condition True.',
    ['80 is more than 50.', 'Pick the greater-than symbol.']),
  fb(s(7), 7, 'Fill the blank so the loop adds up 1, 2 and 3.', ['total = 0', 'for i in range(1, ____):', '    total = total + i', 'print(total)'],
    ['4', '3', '2', '5'], 0,
    'range(1, 4) gives 1, 2, 3 because the end number is not included.',
    ['The end number is not included.', 'You want to stop after 3.']),
  ty(s(7), 8, 'Type the number that makes the code print 15.', ['a = 5', 'print(a * ____)'],
    ['3'],
    '5 * 3 = 15.',
    ['Divide 15 by 5.', 'A single digit.'],
    'Type a number'),
  dr(s(7), 9, 'Put the lines in order so the code prints 6.',
    ['total = 0', 'for i in range(1, 4):', '    total = total + i', 'print(total)'],
    'Start the total, add inside the loop, then print once the loop is done.',
    ['total must exist before the loop.', 'print is outside the loop.']),
  gr(s(7), 10, 'Tap every line that is correct Python.',
    [
      ['name = "Sam"', true],
      ['if x == 3:', true],
      ['for i in range(3):', true],
      ['print "hi"', false],
      ['2name = 5', false],
      ['while x > 0', false],
    ],
    'print needs brackets, names cannot start with a number, and while needs a colon.',
    ['Check brackets, names and colons.', 'Three of these have a mistake.']),
];

module.exports = { lessons, puzzles };
