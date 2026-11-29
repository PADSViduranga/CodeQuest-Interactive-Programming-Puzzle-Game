const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_int_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Loops Deeper',
    explanation:
      'A for-each loop walks through an array: for (int n : nums). The colon means in. A for loop can count in steps: i += 3. continue skips to the next round and break stops the loop. A loop inside a loop is called a nested loop, and the inside one runs fully for every round of the outside one. "cat".toCharArray() gives the letters of a String as an array.',
    example: ['int[] nums = {1, 2, 3};', 'for (int n : nums) {', '  System.out.println(n * 2);', '}'],
    output: ['2', '4', '6'],
    tip: 'for (int i = 0; i < 10; i += 3) gives 0, 3, 6, 9.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['int[] a = {1, 2, 3};', 'for (int n : a) {', '  System.out.println(n * 2);', '}'],
    ['1 2 3', '2 4 6', '2 4 6 8', 'Error'], 1,
    'n is each item in turn, and each one is doubled.',
    ['n takes each value in the array.', 'Double 1, then 2, then 3.']),
  po(s(4), 2, 'What does this code print?', ['for (int i = 0; i < 10; i += 3) {', '  System.out.println(i);', '}'],
    ['0 3 6', '0 3 6 9', '3 6 9', '0 1 2 3'], 1,
    'It counts in steps of 3: 0, 3, 6, 9. The next one, 12, is past 10.',
    ['i += 3 adds 3 each round.', 'Keep going while below 10.']),
  po(s(4), 3, 'What does this code print?', ['for (char c : "cat".toCharArray()) {', '  System.out.println(c);', '}'],
    ['cat', 'c, a, t on separate lines', 't, a, c on separate lines', 'Error'], 1,
    'The loop gives one letter at a time.',
    ['A String is a row of letters.', 'Each letter is printed on its own line.']),
  po(s(4), 4, 'What does this code print?', ['for (int i = 0; i < 5; i++) {', '  if (i % 2 == 0) {', '    continue;', '  }', '  System.out.println(i);', '}'],
    ['0 2 4', '1 3', '1 2 3 4', '0 1 2 3 4'], 1,
    'continue skips the even numbers, so only 1 and 3 are printed.',
    ['continue skips the rest of that round.', 'Even numbers are skipped.']),
  po(s(4), 5, 'What does this code print?', ['int count = 0;', 'for (int a = 0; a < 2; a++) {', '  for (int b = 0; b < 3; b++) {', '    count = count + 1;', '  }', '}', 'System.out.println(count);'],
    ['5', '6', '2', '3'], 1,
    'The inside loop runs 3 times for each of the 2 outside rounds: 2 * 3 = 6.',
    ['The inner loop runs completely each time.', 'Multiply 2 by 3.']),
  fb(s(4), 6, 'Fill the blank to loop over every item in the array.', ['int[] a = {1, 2};', 'for (int n ____ a) {', '  System.out.println(n);', '}'],
    [':', 'in', 'of', '='], 0,
    'A for-each loop in Java uses a colon.',
    ['It is a single symbol.', 'It reads as "in".']),
  fb(s(4), 7, 'Fill the blank to skip to the next round when i is 2.', ['for (int i = 0; i < 4; i++) {', '  if (i == 2) {', '    ____;', '  }', '  System.out.println(i);', '}'],
    ['continue', 'break', 'skip', 'next'], 0,
    'continue jumps to the next round. break would stop the whole loop.',
    ['You want to skip, not stop.', 'It is a Java keyword.']),
  ty(s(4), 8, 'Type the step so the code prints 0, 2, 4, 6, 8.', ['for (int i = 0; i < 10; i += ____) {', '  System.out.println(i);', '}'],
    ['2'],
    'Counting from 0 in steps of 2 gives 0, 2, 4, 6, 8.',
    ['Look at how much each number grows.', 'A single digit.'],
    'Type a number'),
  dr(s(4), 9, 'Put the lines in order so the code prints 6.',
    ['int total = 0;', 'for (int n : new int[]{1, 2, 3}) {', '  total = total + n;', '}', 'System.out.println(total);'],
    'Start the total, add inside the loop, then print at the end.',
    ['total must exist before the loop.', 'println is after the loop.']),
  gr(s(4), 10, 'Tap every loop that prints exactly 4 lines.',
    [
      ['for (int i = 0; i < 4; i++)', true],
      ['for (int i = 1; i < 5; i++)', true],
      ['for (int n : new int[]{5, 6, 7, 8})', true],
      ['for (int i = 0; i < 8; i += 2)', true],
      ['for (int i = 0; i < 5; i++)', false],
      ['for (char c : "abc".toCharArray())', false],
    ],
    'i < 5 from 0 runs 5 times and "abc" has 3 letters. i += 2 up to 8 gives 0, 2, 4, 6.',
    ['Count how many values each loop gives.', 'Watch the step in the fourth loop.']),
];

module.exports = { lessons, puzzles };
