const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_int_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Dictionaries',
    explanation:
      'A dictionary stores pairs of key and value in curly brackets. Read a value with d["key"], change or add one with d["key"] = value, and check a key with in. d.get("key") returns None instead of an error when the key is missing, and d.get("key", 0) lets you pick a default.',
    example: ['player = {"name": "Sam", "xp": 50}', 'player["xp"] = 60', 'print(player["name"])', 'print(player.get("level", 1))'],
    output: ['Sam', '1'],
    tip: 'Looking up a key that does not exist with [] causes a KeyError.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['d = {"a": 1, "b": 2}', 'print(d["b"])'],
    ['1', '2', '"b"', 'Error'], 1,
    'd["b"] looks up the key b and gives its value, 2.',
    ['Use the key to find the value.', 'b is paired with 2.']),
  po(s(2), 2, 'What does this code print?', ['d = {"hp": 10}', 'd["hp"] = 15', 'print(d["hp"])'],
    ['10', '15', '25', 'Error'], 1,
    'Assigning to an existing key replaces its value.',
    ['The second line changes the value.', 'The old value is replaced.']),
  po(s(2), 3, 'What does this code print?', ['d = {"x": 1}', 'd["y"] = 2', 'print(len(d))'],
    ['1', '2', '3', 'Error'], 1,
    'A new key was added, so the dictionary has 2 pairs.',
    ['Assigning to a new key adds it.', 'Count the pairs.']),
  po(s(2), 4, 'What does this code print?', ['print("a" in {"a": 1, "b": 2})'],
    ['True', 'False', '1', 'Error'], 0,
    'in checks the keys, and a is a key.',
    ['in looks at the keys.', 'Is a one of the keys?']),
  po(s(2), 5, 'What happens when this code runs?', ['d = {"a": 1}', 'print(d["z"])'],
    ['It prints None', 'It prints 0', 'It causes an error (KeyError)', 'It prints z'], 2,
    'Looking up a missing key with [] causes a KeyError.',
    ['The key z does not exist.', 'Only .get() is safe for missing keys.']),
  fb(s(2), 6, 'Fill the blank to read the value stored under "name".', ['player = {"name": "Sam", "xp": 50}', 'print(player[____])'],
    ['"name"', 'name', '0', '"Sam"'], 0,
    'Keys are looked up by their text, so you need "name" with quotes.',
    ['The key is a string.', 'It needs quotes.']),
  fb(s(2), 7, 'Fill the blank so the dictionary gets a new key.', ['stats = {}', 'stats["level"] ____ 3'],
    ['=', '==', '+', '->'], 0,
    'A single = stores a value under the key.',
    ['You are storing a value.', 'One symbol.']),
  ty(s(2), 8, 'Type the function that counts the items in the dictionary.', ['d = {"a": 1, "b": 2}', 'print(____(d))'],
    ['len'],
    'len(d) gives the number of pairs, 2.',
    ['It is short for length.', 'Three letters.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 5.',
    ['d = {"hp": 3}', 'd["hp"] = d["hp"] + 2', 'print(d["hp"])'],
    'Create the dictionary, change the value, then print it.',
    ['The dictionary comes first.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every line that gives the value 1 for d = {"a": 1, "b": 2}.',
    [
      ['d["a"]', true],
      ['d.get("a")', true],
      ['d[1]', false],
      ['d["b"]', false],
      ['d[a]', false],
      ['d.get("a", 0)', true],
    ],
    'd[1] and d[a] look up keys that do not exist, and d["b"] is 2.',
    ['The key is "a".', 'Keys need quotes.']),
];

module.exports = { lessons, puzzles };
