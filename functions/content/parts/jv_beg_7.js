const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_beg_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: The Basics',
    explanation:
      'Time to use everything: println, variables, math, strings, if and loops. Read each line slowly, work out the value of every variable, and remember Java runs from top to bottom.',
    example: ['int total = 0;', 'for (int i = 1; i < 4; i++) {', '  total = total + i;', '}', 'if (total > 5) {', '  System.out.println("big");', '}'],
    output: ['big'],
    tip: 'Write down the value of each variable as you go.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['int x = 4;', 'int y = x * 2;', 'System.out.println(y + 1);'],
    ['8', '9', '10', 'Error'], 1,
    'y is 8, so y + 1 is 9.',
    ['Work out y first.', 'x * 2 is 8.']),
  po(s(7), 2, 'What does this code print?', ['System.out.println("ab" + "ab" + "c");'],
    ['abc', 'ababc', 'ab2c', 'Error'], 1,
    'The strings are joined in order: ab, ab and c.',
    ['+ joins the text.', 'abab then c.']),
  po(s(7), 3, 'What does this code print?', ['int n = 7;', 'if (n % 2 == 0) {', '  System.out.println("even");', '} else {', '  System.out.println("odd");', '}'],
    ['even', 'odd', '7', 'Error'], 1,
    '7 % 2 is 1, not 0, so the else part runs.',
    ['% gives the remainder.', 'The remainder of 7 / 2 is 1.']),
  po(s(7), 4, 'What does this code print?', ['int total = 0;', 'for (int i = 0; i < 4; i++) {', '  total = total + i;', '}', 'System.out.println(total);'],
    ['4', '6', '10', '3'], 1,
    '0 + 1 + 2 + 3 = 6.',
    ['i goes 0, 1, 2, 3.', 'Add them up.']),
  po(s(7), 5, 'What does this code print?', ['System.out.println("hello".length() * 2);'],
    ['5', '10', '52', 'Error'], 1,
    '"hello".length() is 5, and 5 * 2 is 10.',
    ['Work out length() first.', 'Hello has 5 letters.']),
  fb(s(7), 6, 'Fill the blank so the code prints big.', ['int score = 80;', 'if (score ____ 50) {', '  System.out.println("big");', '}'],
    ['>', '<', '==', '<='], 0,
    '80 is greater than 50, so > makes the condition true.',
    ['80 is more than 50.', 'Pick the greater-than symbol.']),
  fb(s(7), 7, 'Fill the blank so the loop adds up 1, 2 and 3.', ['int total = 0;', 'for (int i = 1; i < ____; i++) {', '  total = total + i;', '}', 'System.out.println(total);'],
    ['4', '3', '2', '5'], 0,
    'Stopping before 4 gives 1, 2, 3.',
    ['The loop stops before the number.', 'You want to stop after 3.']),
  ty(s(7), 8, 'Type the number that makes the code print 15.', ['int a = 5;', 'System.out.println(a * ____);'],
    ['3'],
    '5 * 3 = 15.',
    ['Divide 15 by 5.', 'A single digit.'],
    'Type a number'),
  dr(s(7), 9, 'Put the lines in order so the code prints 6.',
    ['int total = 0;', 'for (int i = 1; i < 4; i++) {', '  total = total + i;', '}', 'System.out.println(total);'],
    'Start the total, add inside the loop, then print once the loop is done.',
    ['total must exist before the loop.', 'println is after the loop.']),
  gr(s(7), 10, 'Tap every line that is correct Java.',
    [
      ['String name = "Sam";', true],
      ['if (x == 3) {', true],
      ['for (int i = 0; i < 3; i++) {', true],
      ['System.out.println "hi";', false],
      ['int 2name = 5;', false],
      ['while x > 0 {', false],
    ],
    'println needs brackets, names cannot start with a number, and while needs brackets around the condition.',
    ['Check brackets and names.', 'Three of these have a mistake.']),
];

module.exports = { lessons, puzzles };
