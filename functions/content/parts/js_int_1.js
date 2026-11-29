const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_int_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Arrays',
    explanation:
      'An array keeps many values in one variable, written in square brackets. Positions start at 0. push() adds to the end, .length counts the items, includes() checks if a value is there, and slice(1, 3) takes positions 1 and 2. The last item is arr[arr.length - 1].',
    example: ['let nums = [10, 20, 30];', 'nums.push(40);', 'console.log(nums[1]);', 'console.log(nums.length);', 'console.log(nums.slice(1, 3));'],
    output: ['20', '4', '[ 20, 30 ]'],
    tip: 'slice stops before the end position, just like a loop with <.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['let nums = [10, 20, 30];', 'console.log(nums[1]);'],
    ['10', '20', '30', 'Error'], 1,
    'Positions start at 0, so nums[1] is the second item, 20.',
    ['The first item is position 0.', 'Count from 0.']),
  po(s(1), 2, 'What does this code print?', ['let nums = [1, 2];', 'nums.push(3);', 'console.log(nums);'],
    ['[ 1, 2, 3 ]', '[ 3, 1, 2 ]', '[ 1, 2 ]', 'Error'], 0,
    'push() adds the new item to the end of the array.',
    ['push adds to the end.', 'The array grows by one.']),
  po(s(1), 3, 'What does this code print?', ['console.log([5, 6, 7, 8].length);'],
    ['3', '4', '5', 'Error'], 1,
    'The array has 4 items.',
    ['length counts the items.', 'Count the numbers inside the brackets.']),
  po(s(1), 4, 'What does this code print?', ['let letters = ["a", "b", "c", "d"];', 'console.log(letters.slice(1, 3));'],
    ["[ 'a', 'b' ]", "[ 'b', 'c' ]", "[ 'b', 'c', 'd' ]", "[ 'a', 'b', 'c' ]"], 1,
    'The slice starts at position 1 and stops before 3, so it gives b and c.',
    ['The end position is not included.', 'Start at position 1.']),
  po(s(1), 5, 'What does this code print?', ['let items = ["x", "y", "z"];', 'console.log(items[items.length - 1]);'],
    ['x', 'y', 'z', 'Error'], 2,
    'The length is 3, so length - 1 is position 2, which holds z.',
    ['The last position is one less than the length.', 'The length is 3.']),
  fb(s(1), 6, 'Fill the blank to add 9 to the end of the array.', ['let scores = [4, 7];', 'scores.____(9);'],
    ['push', 'add', 'append', 'insert'], 0,
    'push() is the array method that adds to the end.',
    ['It is an array method.', 'Four letters.']),
  fb(s(1), 7, 'Fill the blank so the code prints true.', ['let fruits = ["apple", "pear"];', 'console.log(fruits.____("pear"));'],
    ['includes', 'has', 'contains', 'in'], 0,
    'includes() checks if a value is inside an array.',
    ['You are checking membership.', 'Starts with the letter i.']),
  ty(s(1), 8, 'Type the property that counts the items in an array.', ['let pets = ["cat", "dog"];', 'console.log(pets.____);'],
    ['length'],
    'pets.length gives 2.',
    ['It tells you how long it is.', 'Six letters.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints [ 1, 2, 3 ].',
    ['let nums = [1, 2];', 'nums.push(3);', 'console.log(nums);'],
    'Create the array, add to it, then print it.',
    ['The array must exist first.', 'Print comes last.']),
  gr(s(1), 10, 'Tap every expression that equals 3 when nums = [1, 2, 3, 4].',
    [
      ['nums[2]', true],
      ['nums.length - 1', true],
      ['nums[3]', false],
      ['nums[nums.length - 2]', true],
      ['nums[1] + 1', true],
      ['nums.length', false],
    ],
    'nums[3] is 4 and nums.length is 4. The others all give 3.',
    ['Work out each one.', 'Remember positions start at 0.']),
];

module.exports = { lessons, puzzles };
