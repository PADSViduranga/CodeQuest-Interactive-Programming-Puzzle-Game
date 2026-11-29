const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_int_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'List Methods',
    explanation:
      'map() makes a new sequence by changing every item and where() keeps only the items that pass a test. Both give back an Iterable, so add .toList() to get a list. reduce() combines all the items into one value. sort() puts a list in order and changes the list itself, and .reversed gives the items backwards.',
    example: ['var nums = [1, 2, 3, 4];', 'print(nums.map((x) => x * 2).toList());', 'print(nums.where((x) => x % 2 == 0).toList());', 'print(nums.reduce((a, b) => a + b));'],
    output: ['[2, 4, 6, 8]', '[2, 4]', '10'],
    tip: 'Forget .toList() and you print an Iterable such as (2, 4), not a list.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['print([1, 2, 3].map((x) => x * 2).toList());'],
    ['[1, 2, 3]', '[2, 4, 6]', '[1, 4, 9]', 'Error'], 1,
    'map() doubles every item, giving [2, 4, 6].',
    ['map changes every item.', 'Double each one.']),
  po(s(4), 2, 'What does this code print?', ['print([1, 2, 3, 4].where((x) => x % 2 == 0).toList());'],
    ['[1, 3]', '[2, 4]', '[1, 2, 3, 4]', '[]'], 1,
    'where() keeps only the even numbers.',
    ['where keeps items that pass the test.', 'Even means divisible by 2.']),
  po(s(4), 3, 'What does this code print?', ['print([1, 2, 3, 4].reduce((a, b) => a + b));'],
    ['4', '10', '24', '[10]'], 1,
    'reduce() adds the items together: 1 + 2 + 3 + 4 = 10.',
    ['reduce combines everything into one value.', 'Add them all up.']),
  po(s(4), 4, 'What does this code print?', ['var l = [3, 1, 2];', 'l.sort();', 'print(l);'],
    ['[3, 1, 2]', '[1, 2, 3]', '[3, 2, 1]', 'null'], 1,
    'sort() puts the list in order and changes the list itself.',
    ['sort puts them in order.', 'Smallest first.']),
  po(s(4), 5, 'What does this code print?', ['print([1, 2, 3].reversed.toList());'],
    ['[1, 2, 3]', '[3, 2, 1]', '[2, 1, 3]', 'Error'], 1,
    'reversed gives the items backwards, and toList() turns them into a list.',
    ['Backwards order.', 'Last item first.']),
  fb(s(4), 6, 'Fill the blank so every number is tripled.', ['print([1, 2].____((x) => x * 3).toList());'],
    ['map', 'where', 'reduce', 'sort'], 0,
    'map() changes every item.',
    ['You change every item.', 'It starts with m.']),
  fb(s(4), 7, 'Fill the blank so only numbers above 2 are kept.', ['print([1, 2, 3, 4].____((x) => x > 2).toList());'],
    ['where', 'map', 'reduce', 'add'], 0,
    'where() keeps only the items that pass the test.',
    ['You are filtering.', 'It starts with w.']),
  ty(s(4), 8, 'Type the method that puts a list in order.', ['var l = [3, 1, 2];', 'l.____();'],
    ['sort'],
    'sort() puts the list in order.',
    ['Four letters.', 'Lowercase.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints [20, 40].',
    ['var nums = [1, 2, 3, 4];', 'var big = nums.where((x) => x % 2 == 0);', 'print(big.map((x) => x * 10).toList());'],
    'Make the list, keep the even numbers, then multiply each by 10 and print.',
    ['The list comes first.', 'Filter before you change.']),
  gr(s(4), 10, 'Tap every expression that equals [2, 4].',
    [
      ['[1, 2, 3, 4].where((x) => x % 2 == 0).toList()', true],
      ['[1, 2].map((x) => x * 2).toList()', true],
      ['[4, 2].reversed.toList()', true],
      ['[2, 4, 6].sublist(0, 2)', true],
      ['[1, 2].map((x) => x + 2).toList()', false],
      ['[2, 4].reduce((a, b) => a + b)', false],
    ],
    'The map with + 2 gives [3, 4], and reduce gives the number 6, not a list.',
    ['Work each one out.', 'reduce gives one value, not a list.']),
];

module.exports = { lessons, puzzles };
