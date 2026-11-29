const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_int_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Lists',
    explanation:
      'A List keeps items in order inside square brackets. Positions start at 0. list.length counts the items, list.first and list.last give the ends, add() puts an item on the end, removeLast() takes the last one off and contains() checks whether an item is there. Printing a list shows it like [1, 2, 3].',
    example: ['var nums = [10, 20, 30];', 'print(nums[1]);', 'nums.add(40);', 'print(nums.length);', 'print(nums.last);'],
    output: ['20', '4', '40'],
    tip: 'The first item is nums[0], not nums[1].',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['var a = [1, 2, 3];', 'print(a.length);'],
    ['2', '3', '4', 'Error'], 1,
    'length counts the items, and there are 3.',
    ['Count the items.', 'length has no brackets.']),
  po(s(1), 2, 'What does this code print?', ['var a = [10, 20, 30];', 'print(a[1]);'],
    ['10', '20', '30', 'Error'], 1,
    'Positions start at 0, so a[1] is the second item, 20.',
    ['The first position is 0.', 'Count from zero.']),
  po(s(1), 3, 'What does this code print?', ['var l = [1, 2];', 'l.add(3);', 'print(l);'],
    ['[1, 2]', '[1, 2, 3]', '[3]', 'Error'], 1,
    'add() puts 3 on the end of the list.',
    ['add goes on the end.', 'The list grows by one.']),
  po(s(1), 4, 'What does this code print?', ['var l = [1, 2, 3];', 'l.removeLast();', 'print(l);'],
    ['[2, 3]', '[1, 2]', '[1, 2, 3]', '[3]'], 1,
    'removeLast() takes the last item off, leaving [1, 2].',
    ['It removes from the end.', 'The 3 is gone.']),
  po(s(1), 5, 'What does this code print?', ['print([1, 2, 3].contains(2));'],
    ['2', 'true', 'false', 'Error'], 1,
    'contains() gives true when the item is in the list.',
    ['Is 2 in the list?', 'It gives true or false.']),
  fb(s(1), 6, 'Fill the blank so 4 is added to the end of the list.', ['var l = [1, 2, 3];', 'l.____(4);'],
    ['add', 'push', 'append', 'insert'], 0,
    'Dart lists use add() to put an item on the end.',
    ['It is not push.', 'A three letter word.']),
  fb(s(1), 7, 'Fill the blank so the code prints the last item, 30.', ['var l = [10, 20, 30];', 'print(l.____);'],
    ['last', 'end', 'final', 'tail'], 0,
    'list.last gives the last item.',
    ['It is a property with no brackets.', 'A four letter word.']),
  ty(s(1), 8, 'Type the method that adds an item to the end of a list.', ['var l = [1];', 'l.____(2);'],
    ['add'],
    'add() puts a new item on the end of the list.',
    ['Three letters.', 'Lowercase.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints [1, 2, 3].',
    ['var l = [1, 2];', 'l.add(3);', 'print(l);'],
    'Create the list, change it, then print it.',
    ['The list must exist first.', 'Print comes last.']),
  gr(s(1), 10, 'Tap every statement that is true for var l = [5, 6, 7];',
    [
      ['l.length == 3', true],
      ['l[0] == 5', true],
      ['l.first == 7', false],
      ['l.last == 7', true],
      ['l.contains(8)', false],
      ['l[2] == 7', true],
    ],
    'l.first is 5, not 7, and 8 is not in the list. The rest are true.',
    ['Remember positions start at 0.', 'Check each against the list.']),
];

module.exports = { lessons, puzzles };
