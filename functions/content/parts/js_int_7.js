const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_int_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Data Wrangler',
    explanation:
      'Time to use everything from this level: arrays, objects, functions, array methods, string methods, destructuring and spread. Take it one line at a time and write down the value of each variable.',
    example: ['const total = [1, 2, 3].reduce((a, b) => a + b, 0);', 'console.log(total);'],
    output: ['6'],
    tip: 'Break a hard question into small steps and work each one out.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['let data = [3, 1, 2];', 'data.push(4);', 'console.log(data.length);'],
    ['3', '4', '5', 'Error'], 1,
    'The array had 3 items and push added a fourth.',
    ['push adds one item.', 'Count after adding.']),
  po(s(7), 2, 'What does this code print?', ['let d = { a: 1 };', 'd.a = d.a + 1;', 'console.log(d);'],
    ['{ a: 1 }', '{ a: 2 }', '{ a: 3 }', 'Error'], 1,
    'The value of a becomes 1 + 1 = 2.',
    ['The old value is read first.', 'Then 1 is added to it.']),
  po(s(7), 3, 'What does this code print?', ['const f = n => n % 2 === 0;', 'console.log(f(4));'],
    ['4', 'true', 'false', 'Error'], 1,
    '4 % 2 is 0, so the comparison is true and the function returns true.',
    ['4 is an even number.', 'The function returns true or false.']),
  po(s(7), 4, 'What does this code print?', ['console.log("red green blue".split(" ").length);'],
    ['1', '3', '14', 'Error'], 1,
    'split(" ") cuts the text into 3 words.',
    ['split makes an array.', 'Count the colours.']),
  po(s(7), 5, 'What does this code print?', ['console.log([1, 2, 3, 4].filter(n => n > 1).map(n => n * 2));'],
    ['[ 2, 4, 6, 8 ]', '[ 4, 6, 8 ]', '[ 2, 3, 4 ]', 'Error'], 1,
    'filter keeps 2, 3, 4 and then map doubles them to 4, 6, 8.',
    ['Do the filter first.', 'Then double what is left.']),
  fb(s(7), 6, 'Fill the blank so the function gives back the bigger number.', ['function bigger(a, b) {', '  if (a > b) {', '    ____ a;', '  }', '  return b;', '}'],
    ['return', 'print', 'break', 'continue'], 0,
    'return sends a back when it is bigger. Otherwise the last line returns b.',
    ['The function must give a value back.', 'Six letters.']),
  fb(s(7), 7, 'Fill the blank so the code adds only the even numbers.', ['let total = 0;', '[1, 2, 3, 4].forEach(n => {', '  if (n % 2 ____ 0) {', '    total = total + n;', '  }', '});', 'console.log(total);'],
    ['===', '!==', '=', '>'], 0,
    'n % 2 === 0 is true for even numbers, so total is 2 + 4 = 6.',
    ['Even numbers leave no remainder.', 'You are comparing two values.']),
  ty(s(7), 8, 'Type what the code prints.', ['let d = { x: 2, y: 3 };', 'console.log(d.x * d.y);'],
    ['6'],
    '2 * 3 = 6.',
    ['Look up each key first.', 'Multiply the two values.'],
    'Type the answer'),
  dr(s(7), 9, 'Put the lines in order so the code prints 9.',
    ['function square(n) {', '  return n * n;', '}', 'console.log(square(3));'],
    'Define the function first, then call it.',
    ['A function must exist before you call it.', 'The call comes last.']),
  gr(s(7), 10, 'Tap every line that is correct JavaScript.',
    [
      ['let nums = [1, 2, 3];', true],
      ['let d = { a: 1 };', true],
      ['const f = (x) => x + 1;', true],
      ['function f(x {', false],
      ['let d = { a: 1;', false],
      ['let nums = [1, 2, 3;', false],
    ],
    'The last three are missing a closing bracket.',
    ['Check that every bracket is closed.', 'Three of these are broken.']),
];

module.exports = { lessons, puzzles };
