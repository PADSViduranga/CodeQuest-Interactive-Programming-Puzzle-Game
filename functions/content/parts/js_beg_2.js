const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_beg_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Variables',
    explanation:
      'A variable stores a value. Use let for a value that can change and const for a value that must stay the same. Trying to change a const causes an error. Names can use letters, numbers, _ and $, cannot start with a number, and are usually written in camelCase like playerName.',
    example: ['let age = 15;', 'age = 16;', 'const name = "Sam";', 'console.log(name, age);'],
    output: ['Sam 16'],
    tip: 'Start with const and only use let when the value needs to change.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['let age = 15;', 'console.log(age);'],
    ['age', '15', '"age"', 'Error'], 1,
    'console.log(age) shows the value stored in the variable.',
    ['It shows what is inside the box.', 'Look at what age was set to.']),
  po(s(2), 2, 'What does this code print?', ['let x = 5;', 'x = 8;', 'console.log(x);'],
    ['5', '8', '13', 'Error'], 1,
    'A let variable keeps its latest value, which is 8.',
    ['The second line replaces the first.', 'The old value is gone.']),
  po(s(2), 3, 'What does this code print?', ['const name = "Sam";', 'console.log("Hi " + name);'],
    ['Hi name', 'Hi Sam', 'HiSam', 'Error'], 1,
    'name holds Sam, and the + joins it to "Hi " including the space.',
    ['name has no quotes, so its value is used.', 'The space is inside "Hi ".']),
  po(s(2), 4, 'What happens when this code runs?', ['const n = 3;', 'n = 4;', 'console.log(n);'],
    ['It prints 4', 'It prints 3', 'It causes an error because const cannot change', 'Nothing happens'], 2,
    'A const variable cannot be given a new value.',
    ['const means constant.', 'The second line is the problem.']),
  po(s(2), 5, 'What does this code print?', ['let score = 10;', 'score = score + 5;', 'console.log(score);'],
    ['10', '5', '15', 'Error'], 2,
    'JavaScript calculates score + 5 first (15) and stores it back.',
    ['The right side is worked out first.', '10 + 5.']),
  fb(s(2), 6, 'Fill the blank so city can be changed later.', ['____ city = "Paris";', 'city = "Rome";'],
    ['let', 'const', 'final', 'fixed'], 0,
    'let creates a variable whose value can change.',
    ['const would block the change.', 'Three letters.']),
  fb(s(2), 7, 'Which name can fill the blank as a valid variable name?', ['let ____ = 7;'],
    ['myScore', '2fast', 'my-score', 'my score'], 0,
    'Names cannot start with a number or contain dashes or spaces.',
    ['No spaces and no dashes.', 'A name cannot start with a digit.']),
  ty(s(2), 8, 'Type the keyword for a value that never changes.', ['____ PI = 3.14;'],
    ['const'],
    'const creates a value that cannot be reassigned.',
    ['Short for constant.', 'Five letters.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 12.',
    ['let price = 10;', 'price = price + 2;', 'console.log(price);'],
    'Create the variable, change it, then print it.',
    ['A variable must exist first.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every valid variable name.',
    [
      ['playerName', true],
      ['1stPlace', false],
      ['score2', true],
      ['my score', false],
      ['_hidden', true],
      ['total-xp', false],
    ],
    'Valid names use letters, numbers, _ or $ and do not start with a number.',
    ['No spaces and no dashes.', 'A name cannot start with a number.']),
];

module.exports = { lessons, puzzles };
