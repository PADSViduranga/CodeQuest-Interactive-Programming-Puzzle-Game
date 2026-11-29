const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_int_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Tuples and Sets',
    explanation:
      'A tuple is like a list that cannot change, written with round brackets: (1, 2). A tuple with one item needs a comma: (5,). You can unpack a tuple into variables: a, b = (4, 9). A set keeps only unique values, written with curly brackets: {1, 2, 3}. add() puts a value in a set and set(my_list) removes duplicates from a list.',
    example: ['point = (3, 4)', 'x, y = point', 'print(x + y)', 'print(len(set([1, 1, 2])))'],
    output: ['7', '2'],
    tip: 'Use a tuple for values that should never change, and a set when duplicates do not matter.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['t = (1, 2, 3)', 'print(t[0])'],
    ['0', '1', '3', 'Error'], 1,
    'Tuples use positions just like lists, and the first one is 0.',
    ['Position 0 is the first item.', 'Same idea as a list.']),
  po(s(6), 2, 'What happens when this code runs?', ['t = (1, 2)', 't[0] = 5'],
    ['t becomes (5, 2)', 'It prints 5', 'It causes an error because tuples cannot change', 'Nothing happens'], 2,
    'Tuples are fixed. Trying to change an item causes an error.',
    ['Tuples are not editable.', 'Lists can change, tuples cannot.']),
  po(s(6), 3, 'What does this code print?', ['print(len({1, 2, 2, 3}))'],
    ['4', '3', '2', 'Error'], 1,
    'A set keeps each value only once, so it has 1, 2 and 3.',
    ['Sets remove duplicates.', 'The second 2 does not count.']),
  po(s(6), 4, 'What does this code print?', ['a, b = (4, 9)', 'print(a + b)'],
    ['49', '13', '4', 'Error'], 1,
    'a gets 4 and b gets 9, and 4 + 9 is 13.',
    ['The values are unpacked in order.', 'Add the two numbers.']),
  po(s(6), 5, 'What does this code print?', ['s = {1, 2}', 's.add(2)', 's.add(3)', 'print(len(s))'],
    ['2', '3', '4', 'Error'], 1,
    'Adding 2 again changes nothing, and adding 3 makes the set {1, 2, 3}.',
    ['2 is already in the set.', 'Only 3 is new.']),
  fb(s(6), 6, 'Fill the blank so the code removes the duplicates and prints 2.', ['nums = [1, 1, 2, 2]', 'print(len(____(nums)))'],
    ['set', 'tuple', 'list', 'dict'], 0,
    'set() keeps only unique values.',
    ['You want unique values only.', 'Three letters.']),
  fb(s(6), 7, 'Fill the blank so the code adds 5 to the set.', ['ids = {1, 2}', 'ids.____(5)'],
    ['add', 'append', 'push', 'insert'], 0,
    'Sets use add(). append() is for lists.',
    ['Sets and lists use different methods.', 'Three letters.']),
  ty(s(6), 8, 'Type the function that makes a set from a list.', ['print(len(____([1, 1, 2])))'],
    ['set'],
    'set([1, 1, 2]) is {1, 2}, so the length is 2.',
    ['It is a three letter word.', 'It is also the name of the type.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the code prints 2.',
    ['nums = [3, 3, 5]', 'unique = set(nums)', 'print(len(unique))'],
    'Make the list, remove the duplicates with set, then count.',
    ['The list comes first.', 'Print comes last.']),
  gr(s(6), 10, 'Tap every value that is a tuple.',
    [
      ['(1, 2)', true],
      ['[1, 2]', false],
      ['{1, 2}', false],
      ['("a", "b", "c")', true],
      ['(5,)', true],
      ['{"a": 1}', false],
    ],
    'Tuples use round brackets. Square brackets are lists and curly brackets are sets or dictionaries.',
    ['Look at the brackets.', '(5,) is a tuple with one item.']),
];

module.exports = { lessons, puzzles };
