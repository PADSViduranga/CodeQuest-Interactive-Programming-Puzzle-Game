const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_int_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Arrays',
    explanation:
      'An array holds a fixed number of values of the same type. Write int[] nums = {10, 20, 30}; or make an empty one with new int[3], where every int starts at 0. Positions start at 0, and nums.length (with no brackets) gives the size. The last item is nums[nums.length - 1].',
    example: ['int[] nums = {10, 20, 30};', 'nums[1] = 25;', 'System.out.println(nums[1]);', 'System.out.println(nums.length);'],
    output: ['25', '3'],
    tip: 'An array cannot grow. Its size is fixed when you make it.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['int[] nums = {10, 20, 30};', 'System.out.println(nums[1]);'],
    ['10', '20', '30', 'Error'], 1,
    'Positions start at 0, so nums[1] is the second item, 20.',
    ['The first item is position 0.', 'Count from 0.']),
  po(s(1), 2, 'What does this code print?', ['int[] a = {5, 6, 7, 8};', 'System.out.println(a.length);'],
    ['3', '4', '5', 'Error'], 1,
    'The array has 4 items.',
    ['length counts the items.', 'Count the numbers inside the brackets.']),
  po(s(1), 3, 'What does this code print?', ['int[] a = new int[3];', 'System.out.println(a[0]);'],
    ['0', 'null', 'Error', '3'], 0,
    'A new int array is filled with zeros.',
    ['Nothing was stored yet.', 'int values start at 0.']),
  po(s(1), 4, 'What does this code print?', ['int[] a = {1, 2, 3};', 'a[1] = 9;', 'System.out.println(a[1]);'],
    ['1', '2', '9', 'Error'], 2,
    'The second item was replaced by 9.',
    ['Assigning to a position replaces it.', 'The last value wins.']),
  po(s(1), 5, 'What does this code print?', ['int[] a = {4, 8, 12};', 'System.out.println(a[a.length - 1]);'],
    ['4', '8', '12', 'Error'], 2,
    'The length is 3, so length - 1 is position 2, which holds 12.',
    ['The last position is one less than the length.', 'The length is 3.']),
  fb(s(1), 6, 'Fill the blank to create an array of 5 ints.', ['int[] a = new int[____];'],
    ['5', '[5]', '(5)', 'int'], 0,
    'The number in the square brackets is the size.',
    ['It is how many items.', 'A single digit.']),
  fb(s(1), 7, 'Fill the blank to count the items in the array.', ['int[] a = {1, 2, 3};', 'System.out.println(a.____);'],
    ['length', 'length()', 'size', 'size()'], 0,
    'An array uses length with no brackets. Strings use length().',
    ['Arrays are different from Strings.', 'No brackets.']),
  ty(s(1), 8, 'Type the position that holds 20.', ['int[] a = {10, 20, 30};', 'System.out.println(a[____]);'],
    ['1'],
    '20 is the second item, which is position 1.',
    ['Positions start at 0.', 'A single digit.'],
    'Type a number'),
  dr(s(1), 9, 'Put the lines in order so the code prints 9.',
    ['int[] a = {1, 2, 3};', 'a[2] = 9;', 'System.out.println(a[2]);'],
    'Create the array, change it, then print it.',
    ['The array must exist first.', 'Print comes last.']),
  gr(s(1), 10, 'Tap every expression that equals 3 when a = {1, 2, 3, 4}.',
    [
      ['a[2]', true],
      ['a.length - 1', true],
      ['a[3]', false],
      ['a[a.length - 2]', true],
      ['a[1] + 1', true],
      ['a.length', false],
    ],
    'a[3] is 4 and a.length is 4. The others all give 3.',
    ['Work out each one.', 'Remember positions start at 0.']),
];

module.exports = { lessons, puzzles };
