const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_int_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'ArrayList',
    explanation:
      'An ArrayList is a list that can grow and shrink. Import it with import java.util.ArrayList; and create one with ArrayList<Integer> list = new ArrayList<>(); The type goes in angle brackets (use Integer for int). add() puts an item at the end, get(i) reads position i, size() counts the items, remove(i) removes position i and contains() checks for a value. Printing a list shows it like [1, 2, 3].',
    example: ['ArrayList<Integer> list = new ArrayList<>();', 'list.add(5);', 'list.add(7);', 'System.out.println(list.get(1));', 'System.out.println(list);'],
    output: ['7', '[5, 7]'],
    tip: 'Arrays use length and [i]. ArrayLists use size() and get(i).',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['ArrayList<Integer> l = new ArrayList<>();', 'l.add(5);', 'l.add(7);', 'System.out.println(l.get(1));'],
    ['5', '7', '12', 'Error'], 1,
    'get(1) reads the second item, 7.',
    ['Positions start at 0.', 'The second item was added last.']),
  po(s(2), 2, 'What does this code print?', ['ArrayList<Integer> l = new ArrayList<>();', 'l.add(1);', 'l.add(2);', 'l.add(3);', 'System.out.println(l);'],
    ['[1, 2, 3]', '1 2 3', '[3, 2, 1]', 'Error'], 0,
    'Printing a list shows its items in square brackets.',
    ['add puts items at the end.', 'The order stays the same.']),
  po(s(2), 3, 'What does this code print?', ['ArrayList<String> l = new ArrayList<>();', 'l.add("a");', 'l.add("b");', 'System.out.println(l.size());'],
    ['1', '2', '3', 'Error'], 1,
    'Two items were added, so the size is 2.',
    ['size counts the items.', 'There are two add lines.']),
  po(s(2), 4, 'What does this code print?', ['ArrayList<Integer> l = new ArrayList<>();', 'l.add(4);', 'l.add(5);', 'l.add(6);', 'l.remove(0);', 'System.out.println(l);'],
    ['[5, 6]', '[4, 5]', '[4, 6]', 'Error'], 0,
    'remove(0) removes the item at position 0, which is 4.',
    ['The number is a position.', 'Position 0 is the first item.']),
  po(s(2), 5, 'What does this code print?', ['ArrayList<Integer> l = new ArrayList<>();', 'l.add(5);', 'l.add(6);', 'System.out.println(l.contains(5));'],
    ['true', 'false', '5', 'Error'], 0,
    'contains checks if the value is in the list, and 5 is there.',
    ['contains looks for a value.', 'The list holds 5 and 6.']),
  fb(s(2), 6, 'Fill the blank to add Sam to the list.', ['ArrayList<String> names = new ArrayList<>();', 'names.____("Sam");'],
    ['add', 'push', 'append', 'put'], 0,
    'add() puts a new item at the end of the list.',
    ['It is the Java list method.', 'Three letters.']),
  fb(s(2), 7, 'Fill the blank to count the items.', ['ArrayList<String> names = new ArrayList<>();', 'names.add("Sam");', 'System.out.println(names.____());'],
    ['size', 'length', 'count', 'len'], 0,
    'An ArrayList uses size() to count its items.',
    ['It is not length.', 'Four letters.']),
  ty(s(2), 8, 'Type the method that reads the item at a position.', ['System.out.println(list.____(0));'],
    ['get'],
    'get(0) reads the first item.',
    ['Three letters.', 'It is the opposite of set.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints [1, 2].',
    ['ArrayList<Integer> l = new ArrayList<>();', 'l.add(1);', 'l.add(2);', 'System.out.println(l);'],
    'Create the list, add the items, then print it.',
    ['The list must exist first.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every true statement.',
    [
      ['An ArrayList can grow', true],
      ['get(0) returns the first item', true],
      ['size() returns the number of items', true],
      ['An ArrayList has a fixed size like an array', false],
      ['You read an item with list[0]', false],
      ['add() puts an item at the end', true],
    ],
    'An ArrayList can grow and you read items with get(), not square brackets.',
    ['Think about what ArrayList adds to an array.', 'Square brackets are for arrays.']),
];

module.exports = { lessons, puzzles };
