const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_adv_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Map and Set',
    explanation:
      'A map stores pairs of key and value and keeps the keys sorted: map<string, int> m; m["a"] = 1; Writing to an existing key replaces the value, size() counts the pairs and count("a") tells if a key exists (1 or 0). In a loop, each pair has p.first (the key) and p.second (the value). A set keeps only unique items in sorted order: insert() adds an item and size() counts them.',
    example: ['map<string, int> m;', 'm["a"] = 1;', 'm["a"] = 2;', 'cout << m["a"] << endl;', 'cout << m.size() << endl;'],
    output: ['2', '1'],
    tip: 'Using m[key] on a missing key creates it with a default value.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['map<string, int> m;', 'm["a"] = 1;', 'm["b"] = 2;', 'cout << m["b"] << endl;'],
    ['1', '2', 'b', 'Error'], 1,
    'm["b"] looks up the key b and gives its value, 2.',
    ['Use the key to find the value.', 'b is paired with 2.']),
  po(s(3), 2, 'What does this code print?', ['map<string, int> m;', 'm["hp"] = 10;', 'm["hp"] = 15;', 'cout << m["hp"] << endl;'],
    ['10', '15', '25', 'Error'], 1,
    'Writing to an existing key replaces its value.',
    ['The second line replaces the first.', 'The old value is gone.']),
  po(s(3), 3, 'What does this code print?', ['map<string, int> m;', 'm["x"] = 1;', 'm["y"] = 2;', 'm["x"] = 3;', 'cout << m.size() << endl;'],
    ['1', '2', '3', 'Error'], 1,
    'x was used twice, so the map has only two keys.',
    ['Count the different keys.', 'x was reused.']),
  po(s(3), 4, 'What does this code print?', ['map<string, int> m;', 'm["a"] = 1;', 'cout << m.count("a") << endl;'],
    ['0', '1', 'true', 'Error'], 1,
    'count gives 1 when the key exists and 0 when it does not.',
    ['The key a was added.', 'count is 1 or 0 for a map.']),
  po(s(3), 5, 'What does this code print?', ['set<int> s;', 's.insert(2);', 's.insert(2);', 's.insert(3);', 'cout << s.size() << endl;'],
    ['1', '2', '3', 'Error'], 1,
    'The second 2 is ignored, so the set holds 2 and 3.',
    ['Sets keep unique items.', 'Count the different values.']),
  fb(s(3), 6, 'Fill the blank to check how many times a key is in the map.', ['map<string, int> m;', 'm["a"] = 1;', 'cout << m.____("a") << endl;'],
    ['count', 'size', 'has', 'find_all'], 0,
    'count tells if a key exists.',
    ['It returns 1 or 0.', 'Five letters.']),
  fb(s(3), 7, 'Fill the blank to add a value to a set.', ['set<int> s;', 's.____(5);'],
    ['insert', 'push_back', 'add', 'append'], 0,
    'A set uses insert to add an item.',
    ['push_back is for vectors.', 'Six letters.']),
  ty(s(3), 8, 'Type the member that gives the key of a pair in a loop.', ['map<string, int> m = {{"a", 1}};', 'for (auto& p : m) {', '  cout << p.____ << endl;', '}'],
    ['first'],
    'p.first is the key and p.second is the value.',
    ['The key comes first.', 'Five letters.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order so the code prints 2.',
    ['map<string, int> m;', 'm["a"] = 1;', 'm["a"] = 2;', 'cout << m["a"] << endl;'],
    'Create the map, store the values, then read the result.',
    ['The map must exist first.', 'The last value wins.']),
  gr(s(3), 10, 'Tap every true statement.',
    [
      ['A map stores key and value pairs', true],
      ['A set keeps only unique items', true],
      ['A map keeps its keys sorted', true],
      ['A map can hold two values for the same key', false],
      ['A set keeps duplicates', false],
      ['p.first is the key of a map pair', true],
    ],
    'A key can only appear once in a map and a set removes duplicates.',
    ['Keys are unique.', 'Sets remove duplicates.']),
];

module.exports = { lessons, puzzles };
