const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_int_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Maps',
    explanation:
      'A Map stores key and value pairs inside curly braces, like {"a": 1, "b": 2}. You read a value with map[key] and set one with map[key] = value. If a key is missing, map[key] gives null. length counts the pairs, containsKey() checks for a key, and keys and values give the keys and the values.',
    example: ['var ages = {"Sam": 15, "Ann": 16};', 'print(ages["Sam"]);', 'ages["Tom"] = 17;', 'print(ages.length);', 'print(ages["Zed"]);'],
    output: ['15', '3', 'null'],
    tip: 'A missing key gives null, not an error.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['var m = {"a": 1, "b": 2};', 'print(m["a"]);'],
    ['a', '1', '2', 'null'], 1,
    'The key "a" is paired with the value 1.',
    ['Look up the key.', 'The value is on the right of the colon.']),
  po(s(2), 2, 'What does this code print?', ['var m = {"a": 1, "b": 2};', 'print(m.length);'],
    ['1', '2', '4', 'Error'], 1,
    'length counts the key and value pairs, and there are 2.',
    ['Count the pairs.', 'Each pair counts once.']),
  po(s(2), 3, 'What does this code print?', ['var m = {"a": 1, "b": 2};', 'm["c"] = 3;', 'print(m.length);'],
    ['2', '3', '4', 'Error'], 1,
    'Setting a new key adds a pair, so there are now 3.',
    ['A new key adds a pair.', '2 + 1.']),
  po(s(2), 4, 'What does this code print?', ['var m = {"a": 1};', 'print(m["z"]);'],
    ['0', 'z', 'null', 'Error'], 2,
    'A key that is not in the map gives null.',
    ['Is z a key?', 'Missing keys give null.']),
  po(s(2), 5, 'What does this code print?', ['var m = {"a": 1, "b": 2};', 'print(m.containsKey("b"));'],
    ['true', 'false', '2', 'null'], 0,
    'containsKey() gives true because "b" is a key.',
    ['Is b a key?', 'It gives true or false.']),
  fb(s(2), 6, 'Fill the blank so Sam gets the value 16.', ['var ages = {"Sam": 15};', 'ages["Sam"] ____ 16;'],
    ['=', '==', ':', '=>'], 0,
    'A single = stores a new value for that key.',
    ['You are storing a value.', 'One character.']),
  fb(s(2), 7, 'Fill the blank so the code checks whether "Sam" is a key.', ['var ages = {"Sam": 15};', 'print(ages.____("Sam"));'],
    ['containsKey', 'hasKey', 'has', 'includes'], 0,
    'containsKey() checks for a key in a map.',
    ['It begins with contains.', 'It ends with Key.']),
  ty(s(2), 8, 'Type the property that gives how many pairs are in the map.', ['var m = {"a": 1, "b": 2};', 'print(m.____);'],
    ['length'],
    'length counts the pairs in a map.',
    ['Six letters.', 'The same word used for lists.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 2.',
    ['var stock = {"apples": 1};', 'stock["apples"] = 2;', 'print(stock["apples"]);'],
    'Create the map, change the value, then read it.',
    ['The map must exist first.', 'Read it last.']),
  gr(s(2), 10, 'Tap every statement that is true for var m = {"x": 1, "y": 2};',
    [
      ['m["x"] == 1', true],
      ['m.length == 2', true],
      ['m["z"] == 3', false],
      ['m.containsKey("y")', true],
      ['m["y"] == 1', false],
      ['m["q"] == null', true],
    ],
    'm["z"] is null and m["y"] is 2. The rest are true.',
    ['Look up each key.', 'A missing key is null.']),
];

module.exports = { lessons, puzzles };
