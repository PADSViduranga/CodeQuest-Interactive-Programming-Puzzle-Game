const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_int_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Lists',
    explanation:
      'A list keeps many values in one variable, written in square brackets. Positions start at 0 and -1 is the last item. append() adds to the end, len() counts the items, and word in my_list checks if something is there. A slice like items[1:3] takes positions 1 and 2.',
    example: ['nums = [10, 20, 30]', 'nums.append(40)', 'print(nums[1])', 'print(len(nums))', 'print(nums[1:3])'],
    output: ['20', '4', '[20, 30]'],
    tip: 'A slice stops before the end number, just like range.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['nums = [10, 20, 30]', 'print(nums[1])'],
    ['10', '20', '30', 'Error'], 1,
    'Positions start at 0, so nums[1] is the second item, 20.',
    ['The first item is position 0.', 'Count from 0.']),
  po(s(1), 2, 'What does this code print?', ['nums = [1, 2]', 'nums.append(3)', 'print(nums)'],
    ['[1, 2, 3]', '[3, 1, 2]', '[1, 2]', 'Error'], 0,
    'append() adds the new item to the end of the list.',
    ['append means add to the end.', 'The list grows by one.']),
  po(s(1), 3, 'What does this code print?', ['print(len([5, 6, 7, 8]))'],
    ['3', '4', '5', 'Error'], 1,
    'The list has 4 items.',
    ['len counts the items.', 'Count the numbers inside the brackets.']),
  po(s(1), 4, 'What does this code print?', ['letters = ["a", "b", "c", "d"]', 'print(letters[1:3])'],
    ["['a', 'b']", "['b', 'c']", "['b', 'c', 'd']", "['a', 'b', 'c']"], 1,
    'The slice starts at position 1 and stops before 3, so it gives b and c.',
    ['The end position is not included.', 'Start at position 1.']),
  po(s(1), 5, 'What does this code print?', ['items = ["x", "y", "z"]', 'print(items[-1])'],
    ['x', 'y', 'z', 'Error'], 2,
    '-1 means the last item, z.',
    ['Negative positions count from the end.', 'The last item.']),
  fb(s(1), 6, 'Fill the blank to add 9 to the end of the list.', ['scores = [4, 7]', 'scores.____(9)'],
    ['append', 'add', 'push', 'insert_end'], 0,
    'append() is the list method that adds an item to the end.',
    ['It is a list method.', 'Six letters.']),
  fb(s(1), 7, 'Fill the blank so the code prints True.', ['fruits = ["apple", "pear"]', 'print("pear" ____ fruits)'],
    ['in', 'is', 'has', 'of'], 0,
    'in checks if a value is inside a list.',
    ['You are checking membership.', 'Two letters.']),
  ty(s(1), 8, 'Type the function that counts the items in a list.', ['pets = ["cat", "dog"]', 'print(____(pets))'],
    ['len'],
    'len(pets) gives 2.',
    ['It is short for length.', 'Three letters.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints [1, 2, 3].',
    ['nums = [1, 2]', 'nums.append(3)', 'print(nums)'],
    'Create the list, add to it, then print it.',
    ['The list must exist first.', 'Print comes last.']),
  gr(s(1), 10, 'Tap every expression that equals 3 when nums = [1, 2, 3, 4].',
    [
      ['nums[2]', true],
      ['len(nums) - 1', true],
      ['nums[3]', false],
      ['nums[-2]', true],
      ['nums[1] + 1', true],
      ['len(nums)', false],
    ],
    'nums[3] is 4 and len(nums) is 4. The others all give 3.',
    ['Work out each one.', 'Remember positions start at 0.']),
];

module.exports = { lessons, puzzles };
