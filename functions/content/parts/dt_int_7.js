const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_int_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Data Wrangler',
    explanation:
      'The boss mixes lists, maps, functions, list methods, string methods, sets and null safety. Break each expression into small steps: work out the innermost part first, then each method in turn, and always check whether the result is a list, a single value or null.',
    example: ['var nums = [1, 2, 3, 4];', 'var big = nums.where((x) => x > 2).map((x) => x * 10).toList();', 'print(big);'],
    output: ['[30, 40]'],
    tip: 'Read method chains from left to right, one step at a time.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['var m = {"a": 1};', 'm["b"] = 2;', 'print(m.keys.toList());'],
    ['[1, 2]', '[a, b]', '{a: 1, b: 2}', 'Error'], 1,
    'keys gives the keys, and the map now has a and b.',
    ['keys are the left side of each pair.', 'A new key was added.']),
  po(s(7), 2, 'What does this code print?', ['print([1, 2, 3, 4].where((x) => x > 2).map((x) => x * 10).toList());'],
    ['[30, 40]', '[10, 20]', '[3, 4]', '[10, 20, 30, 40]'], 0,
    'where keeps 3 and 4, then map multiplies each by 10.',
    ['Filter first, then change.', 'Which numbers are above 2?']),
  po(s(7), 3, 'What does this code print?', ['int f(int n) => n <= 1 ? 1 : n * f(n - 1);', 'print(f(4));'],
    ['4', '10', '24', '1'], 2,
    'f(4) is 4 * 3 * 2 * 1, which is 24.',
    ['The function calls itself.', 'Multiply 4 * 3 * 2 * 1.']),
  po(s(7), 4, 'What does this code print?', ['print("a-b-c".split("-").length);'],
    ['1', '3', '5', 'Error'], 1,
    'split gives [a, b, c], which has 3 items.',
    ['Split first, then count.', 'There are two dashes.']),
  po(s(7), 5, 'What does this code print?', ['String? n;', 'print(n?.length ?? 0);'],
    ['null', '0', '1', 'Error'], 1,
    'n?.length is null, so ?? gives the fallback 0.',
    ['?. gives null here.', '?? replaces null with 0.']),
  fb(s(7), 6, 'Fill the blank so the code adds up the list.', ['var total = [1, 2, 3].____((a, b) => a + b);', 'print(total);'],
    ['reduce', 'map', 'where', 'sort'], 0,
    'reduce() combines all the items into one value, here 6.',
    ['You want one value.', 'It starts with r.']),
  fb(s(7), 7, 'Fill the blank so the code prints true.', ['var m = {"a": 1};', 'print(m.____("a"));'],
    ['containsKey', 'contains', 'hasKey', 'has'], 0,
    'containsKey() checks whether a key is in the map.',
    ['It checks the key.', 'It ends with Key.']),
  ty(s(7), 8, 'Type the keyword that gives a value back from a function.', ['int one() {', '  ____ 1;', '}'],
    ['return'],
    'return hands the value back to the caller.',
    ['Six letters.', 'It starts with r.'],
    'Type the missing word'),
  dr(s(7), 9, 'Put the lines in order so the function adds up a list.',
    ['int total(List<int> nums) {', '  int sum = 0;', '  for (var n in nums) sum += n;', '  return sum;', '}'],
    'Open the function, set up sum, loop to add, return it, then close the function.',
    ['The signature comes first.', 'return comes before the closing brace.']),
  gr(s(7), 10, 'Tap every statement that is correct Dart.',
    [
      ['var l = [1, 2, 3];', true],
      ['var m = {"a": 1};', true],
      ['String? n;', true],
      ['String n = null;', false],
      ['int sq(int n) => n * n;', true],
      ['l.push(4);', false],
    ],
    'String cannot be null without a ? and lists use add(), not push().',
    ['Check the null rules.', 'Lists have add().']),
];

module.exports = { lessons, puzzles };
