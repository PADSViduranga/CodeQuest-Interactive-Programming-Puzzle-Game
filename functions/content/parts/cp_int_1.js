const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_int_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Arrays',
    explanation:
      'An array holds a fixed number of values of the same type: int nums[3] = {10, 20, 30}; Positions start at 0. If you give fewer values than the size, the rest are filled with 0. An array has no length property, but sizeof(a) / sizeof(a[0]) gives the number of items. An array cannot grow.',
    example: ['int nums[3] = {10, 20, 30};', 'nums[1] = 25;', 'cout << nums[1] << endl;', 'cout << sizeof(nums) / sizeof(nums[0]) << endl;'],
    output: ['25', '3'],
    tip: 'C++ does not stop you from reading past the end of an array. Stay inside it.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['int nums[3] = {10, 20, 30};', 'cout << nums[1] << endl;'],
    ['10', '20', '30', 'Error'], 1,
    'Positions start at 0, so nums[1] is the second item, 20.',
    ['The first item is position 0.', 'Count from 0.']),
  po(s(1), 2, 'What does this code print?', ['int a[3] = {1, 2, 3};', 'a[1] = 9;', 'cout << a[1] << endl;'],
    ['1', '2', '9', 'Error'], 2,
    'The second item was replaced by 9.',
    ['Assigning to a position replaces it.', 'The last value wins.']),
  po(s(1), 3, 'What does this code print?', ['int a[4] = {1, 2, 3, 4};', 'cout << sizeof(a) / sizeof(a[0]) << endl;'],
    ['1', '4', '16', 'Error'], 1,
    'The whole array is 4 times as big as one item, so the result is 4.',
    ['Total size divided by item size.', 'Count the items.']),
  po(s(1), 4, 'What does this code print?', ['int a[3] = {5};', 'cout << a[2] << endl;'],
    ['5', '0', 'Error', '3'], 1,
    'Items without a value are filled with 0.',
    ['Only the first item was given.', 'The rest start at 0.']),
  po(s(1), 5, 'What does this code print?', ['int a[3] = {4, 8, 12};', 'cout << a[2] << endl;'],
    ['4', '8', '12', 'Error'], 2,
    'Position 2 is the third and last item, 12.',
    ['Positions are 0, 1 and 2.', 'The last item.']),
  fb(s(1), 6, 'Fill the blank to create an array of 5 ints.', ['int a[____];'],
    ['5', '[5]', '(5)', 'int'], 0,
    'The number in the square brackets is the size.',
    ['It is how many items.', 'A single digit.']),
  fb(s(1), 7, 'Fill the blank so the loop prints every item.', ['int a[3] = {1, 2, 3};', 'for (int i = 0; i < ____; i++) {', '  cout << a[i] << endl;', '}'],
    ['3', '2', '4', 'a'], 0,
    'The array has 3 items, so i must go from 0 up to 2.',
    ['There are 3 items.', 'The loop stops before this number.']),
  ty(s(1), 8, 'Type the position that holds 20.', ['int a[3] = {10, 20, 30};', 'cout << a[____] << endl;'],
    ['1'],
    '20 is the second item, which is position 1.',
    ['Positions start at 0.', 'A single digit.'],
    'Type a number'),
  dr(s(1), 9, 'Put the lines in order so the code prints 9.',
    ['int a[3] = {1, 2, 3};', 'a[2] = 9;', 'cout << a[2] << endl;'],
    'Create the array, change it, then print it.',
    ['The array must exist first.', 'Print comes last.']),
  gr(s(1), 10, 'Tap every expression that equals 3 when a = {1, 2, 3, 4}.',
    [
      ['a[2]', true],
      ['a[3] - 1', true],
      ['a[3]', false],
      ['a[1] + 1', true],
      ['a[0] + 2', true],
      ['a[2] + 1', false],
    ],
    'a[3] is 4 and a[2] + 1 is 4. The others all give 3.',
    ['Work out each one.', 'Remember positions start at 0.']),
];

module.exports = { lessons, puzzles };
