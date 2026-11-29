const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_int_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Loops Deeper',
    explanation:
      'A range-based for loop walks through a vector or a string: for (int n : v). The colon means in. A for loop can count in steps: i += 3. continue skips to the next round and break stops the loop. A loop inside a loop is called a nested loop, and the inside one runs fully for every round of the outside one.',
    example: ['vector<int> v = {1, 2, 3};', 'for (int n : v) {', '  cout << n * 2 << endl;', '}'],
    output: ['2', '4', '6'],
    tip: 'for (int i = 0; i < 10; i += 3) gives 0, 3, 6, 9.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['vector<int> v = {1, 2, 3};', 'for (int n : v) {', '  cout << n * 2 << endl;', '}'],
    ['1 2 3', '2 4 6', '2 4 6 8', 'Error'], 1,
    'n is each item in turn, and each one is doubled.',
    ['n takes each value in the vector.', 'Double 1, then 2, then 3.']),
  po(s(5), 2, 'What does this code print?', ['for (int i = 0; i < 10; i += 3) {', '  cout << i << endl;', '}'],
    ['0 3 6', '0 3 6 9', '3 6 9', '0 1 2 3'], 1,
    'It counts in steps of 3: 0, 3, 6, 9. The next one, 12, is past 10.',
    ['i += 3 adds 3 each round.', 'Keep going while below 10.']),
  po(s(5), 3, 'What does this code print?', ['string s = "cat";', 'for (char c : s) {', '  cout << c << endl;', '}'],
    ['cat', 'c, a, t on separate lines', 't, a, c on separate lines', 'Error'], 1,
    'The loop gives one letter at a time.',
    ['A string is a row of letters.', 'Each letter is printed on its own line.']),
  po(s(5), 4, 'What does this code print?', ['for (int i = 0; i < 5; i++) {', '  if (i % 2 == 0) {', '    continue;', '  }', '  cout << i << endl;', '}'],
    ['0 2 4', '1 3', '1 2 3 4', '0 1 2 3 4'], 1,
    'continue skips the even numbers, so only 1 and 3 are printed.',
    ['continue skips the rest of that round.', 'Even numbers are skipped.']),
  po(s(5), 5, 'What does this code print?', ['int count = 0;', 'for (int a = 0; a < 2; a++) {', '  for (int b = 0; b < 3; b++) {', '    count = count + 1;', '  }', '}', 'cout << count << endl;'],
    ['5', '6', '2', '3'], 1,
    'The inside loop runs 3 times for each of the 2 outside rounds: 2 * 3 = 6.',
    ['The inner loop runs completely each time.', 'Multiply 2 by 3.']),
  fb(s(5), 6, 'Fill the blank to loop over every item in the vector.', ['vector<int> v = {1, 2};', 'for (int n ____ v) {', '  cout << n << endl;', '}'],
    [':', 'in', 'of', '='], 0,
    'A range-based for loop in C++ uses a colon.',
    ['It is a single symbol.', 'It reads as "in".']),
  fb(s(5), 7, 'Fill the blank to skip to the next round when i is 2.', ['for (int i = 0; i < 4; i++) {', '  if (i == 2) {', '    ____;', '  }', '  cout << i << endl;', '}'],
    ['continue', 'break', 'skip', 'next'], 0,
    'continue jumps to the next round. break would stop the whole loop.',
    ['You want to skip, not stop.', 'It is a C++ keyword.']),
  ty(s(5), 8, 'Type the step so the code prints 0, 2, 4, 6, 8.', ['for (int i = 0; i < 10; i += ____) {', '  cout << i << endl;', '}'],
    ['2'],
    'Counting from 0 in steps of 2 gives 0, 2, 4, 6, 8.',
    ['Look at how much each number grows.', 'A single digit.'],
    'Type a number'),
  dr(s(5), 9, 'Put the lines in order so the code prints 6.',
    ['int total = 0;', 'vector<int> v = {1, 2, 3};', 'for (int n : v) {', '  total = total + n;', '}', 'cout << total << endl;'],
    'Start the total, make the vector, add inside the loop, then print.',
    ['total must exist before the loop.', 'cout is after the loop.']),
  gr(s(5), 10, 'Tap every loop that prints exactly 4 lines.',
    [
      ['for (int i = 0; i < 4; i++)', true],
      ['for (int i = 1; i < 5; i++)', true],
      ['for (int i = 0; i < 8; i += 2)', true],
      ['for (char c : string("abcd"))', true],
      ['for (int i = 0; i < 5; i++)', false],
      ['for (char c : string("abc"))', false],
    ],
    'i < 5 from 0 runs 5 times and "abc" has 3 letters. i += 2 up to 8 gives 0, 2, 4, 6.',
    ['Count how many values each loop gives.', 'Watch the step in the third loop.']),
];

module.exports = { lessons, puzzles };
