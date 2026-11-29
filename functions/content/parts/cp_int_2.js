const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_int_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Vectors',
    explanation:
      'A vector is an array that can grow and shrink. Add #include <vector> and write vector<int> v = {1, 2, 3}; push_back(x) adds an item at the end, pop_back() removes the last item, size() counts the items, v[i] reads position i, back() reads the last item and empty() tells you if it has no items (printed as 1 or 0).',
    example: ['vector<int> v = {1, 2};', 'v.push_back(3);', 'cout << v.size() << endl;', 'cout << v.back() << endl;'],
    output: ['3', '3'],
    tip: 'Arrays have a fixed size. Vectors can grow.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['vector<int> v = {5, 6, 7};', 'cout << v[1] << endl;'],
    ['5', '6', '7', 'Error'], 1,
    'Positions start at 0, so v[1] is the second item, 6.',
    ['The first item is position 0.', 'Count from 0.']),
  po(s(2), 2, 'What does this code print?', ['vector<int> v = {1, 2, 3};', 'v.push_back(4);', 'cout << v.size() << endl;'],
    ['3', '4', '5', 'Error'], 1,
    'push_back added a fourth item.',
    ['push_back adds one item.', 'Count after adding.']),
  po(s(2), 3, 'What does this code print?', ['vector<int> v = {1, 2, 3};', 'v.pop_back();', 'cout << v.size() << endl;'],
    ['2', '3', '1', 'Error'], 0,
    'pop_back removes the last item, so 2 items are left.',
    ['pop_back removes one item.', 'Count after removing.']),
  po(s(2), 4, 'What does this code print?', ['vector<int> v = {1, 2, 3};', 'cout << v.back() << endl;'],
    ['1', '2', '3', 'Error'], 2,
    'back() gives the last item, which is 3.',
    ['back means the end.', 'The last item.']),
  po(s(2), 5, 'What does this code print?', ['vector<int> v;', 'cout << v.empty() << endl;'],
    ['1', '0', 'true', 'Error'], 0,
    'The vector has no items, so empty() is true, which prints as 1.',
    ['A new vector has no items.', 'true prints as 1.']),
  fb(s(2), 6, 'Fill the blank to add 3 to the end of the vector.', ['vector<int> v = {1, 2};', 'v.____(3);'],
    ['push_back', 'add', 'append', 'push'], 0,
    'push_back adds an item at the end of a vector.',
    ['It has an underscore.', 'Think push and back.']),
  fb(s(2), 7, 'Fill the blank to count the items.', ['vector<int> v = {1, 2, 3};', 'cout << v.____() << endl;'],
    ['size', 'length', 'count', 'len'], 0,
    'A vector uses size() to count its items.',
    ['It is not length.', 'Four letters.']),
  ty(s(2), 8, 'Type the method that removes the last item.', ['vector<int> v = {1, 2, 3};', 'v.____();'],
    ['pop_back'],
    'pop_back removes the last item of the vector.',
    ['It is the opposite of push_back.', 'It has an underscore.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 3.',
    ['vector<int> v = {1, 2};', 'v.push_back(3);', 'cout << v.size() << endl;'],
    'Create the vector, add an item, then print its size.',
    ['The vector must exist first.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every true statement.',
    [
      ['A vector can grow', true],
      ['push_back adds an item at the end', true],
      ['size() returns the number of items', true],
      ['A vector has a fixed size like an array', false],
      ['v[0] reads the first item', true],
      ['pop_back adds an item', false],
    ],
    'A vector can grow and pop_back removes an item, it does not add one.',
    ['Think about what a vector adds to an array.', 'pop is the opposite of push.']),
];

module.exports = { lessons, puzzles };
