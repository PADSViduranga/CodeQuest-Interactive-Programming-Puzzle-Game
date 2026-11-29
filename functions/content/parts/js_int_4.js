const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_int_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Array Methods',
    explanation:
      'Arrays have powerful methods that take a function. map() makes a new array by changing every item, filter() keeps only the items that pass a test, reduce() combines all items into one value, find() returns the first item that passes and forEach() runs code for each item.',
    example: ['let nums = [1, 2, 3, 4];', 'console.log(nums.map(n => n * 2));', 'console.log(nums.filter(n => n > 2));', 'console.log(nums.reduce((a, b) => a + b, 0));'],
    output: ['[ 2, 4, 6, 8 ]', '[ 3, 4 ]', '10'],
    tip: 'map and filter give back a new array. The original does not change.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['console.log([1, 2, 3].map(n => n * 2));'],
    ['[ 1, 2, 3 ]', '[ 2, 4, 6 ]', '[ 2, 4, 6, 8 ]', 'Error'], 1,
    'map doubles every item and returns a new array.',
    ['map changes every item.', 'Double 1, 2 and 3.']),
  po(s(4), 2, 'What does this code print?', ['console.log([1, 2, 3, 4].filter(n => n % 2 === 0));'],
    ['[ 1, 3 ]', '[ 2, 4 ]', '[ 1, 2, 3, 4 ]', 'Error'], 1,
    'filter keeps only the even numbers.',
    ['filter keeps items that pass the test.', 'Even numbers have no remainder.']),
  po(s(4), 3, 'What does this code print?', ['console.log([1, 2, 3].reduce((sum, n) => sum + n, 0));'],
    ['3', '6', '123', 'Error'], 1,
    'reduce starts at 0 and adds each number: 0 + 1 + 2 + 3 = 6.',
    ['The 0 at the end is the starting value.', 'Add them all up.']),
  po(s(4), 4, 'What does this code print?', ['[1, 2, 3].forEach(n => console.log(n * 10));'],
    ['10 20 30, one per line', '60', '[ 10, 20, 30 ]', 'Error'], 0,
    'forEach runs the function for each item, and every call prints a line.',
    ['forEach does not build an array.', 'Each item is printed.']),
  po(s(4), 5, 'What does this code print?', ['console.log([5, 8, 12].find(n => n > 6));'],
    ['5', '8', '12', '[ 8, 12 ]'], 1,
    'find returns the first item that passes the test, which is 8.',
    ['find gives only one item.', 'The first one above 6.']),
  fb(s(4), 6, 'Fill the blank so the new array has only numbers above 2.', ['let big = [1, 2, 3, 4].____(n => n > 2);'],
    ['filter', 'map', 'find', 'sort'], 0,
    'filter keeps the items that pass the test.',
    ['You want to keep some items.', 'Six letters.']),
  fb(s(4), 7, 'Fill the blank to double every number.', ['let d = [1, 2, 3].____(n => n * 2);'],
    ['map', 'filter', 'reduce', 'find'], 0,
    'map changes every item into a new one.',
    ['Every item is changed.', 'Three letters.']),
  ty(s(4), 8, 'Type the method that adds up all the values into one result.', ['console.log([1, 2, 3].____((a, b) => a + b, 0));'],
    ['reduce'],
    'reduce combines all the items into a single value.',
    ['It reduces many values to one.', 'Six letters.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints [ 2, 4, 6 ].',
    ['let nums = [1, 2, 3];', 'let doubled = nums.map(n => n * 2);', 'console.log(doubled);'],
    'Make nums, build doubled from it, then print.',
    ['nums is used in line two.', 'Print comes last.']),
  gr(s(4), 10, 'Tap every expression that gives [ 1, 2, 3 ].',
    [
      ['[1, 2, 3].map(n => n)', true],
      ['[0, 1, 2].map(n => n + 1)', true],
      ['[1, 2, 3, 4].filter(n => n < 4)', true],
      ['[1, 2, 3].map(n => n * 2)', false],
      ['[3, 2, 1].filter(n => n > 0)', false],
      ['[1, 2, 3].filter(n => n > 0)', true],
    ],
    'Doubling gives 2, 4, 6 and filtering [3, 2, 1] keeps it as 3, 2, 1.',
    ['Work out each result.', 'Order matters in an array.']),
];

module.exports = { lessons, puzzles };
