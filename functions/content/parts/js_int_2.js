const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_int_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Objects',
    explanation:
      'An object stores pairs of key and value in curly brackets. Read a value with obj.key or obj["key"], and change or add one with obj.key = value. "key" in obj checks if a key exists and Object.keys(obj) gives a list of all the keys. Reading a key that does not exist gives undefined, not an error.',
    example: ['let player = { name: "Sam", xp: 50 };', 'player.xp = 60;', 'console.log(player.name);', 'console.log(Object.keys(player).length);'],
    output: ['Sam', '2'],
    tip: 'Use square brackets when the key is stored in a variable or has spaces.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['let d = { a: 1, b: 2 };', 'console.log(d.b);'],
    ['1', '2', 'b', 'Error'], 1,
    'd.b looks up the key b and gives its value, 2.',
    ['Use the key to find the value.', 'b is paired with 2.']),
  po(s(2), 2, 'What does this code print?', ['let d = { hp: 10 };', 'd.hp = 15;', 'console.log(d.hp);'],
    ['10', '15', '25', 'Error'], 1,
    'Assigning to an existing key replaces its value.',
    ['The second line changes the value.', 'The old value is replaced.']),
  po(s(2), 3, 'What does this code print?', ['let d = { x: 1 };', 'd.y = 2;', 'console.log(Object.keys(d).length);'],
    ['1', '2', '3', 'Error'], 1,
    'A new key was added, so the object has 2 keys.',
    ['Assigning to a new key adds it.', 'Count the keys.']),
  po(s(2), 4, 'What does this code print?', ['console.log("a" in { a: 1, b: 2 });'],
    ['true', 'false', '1', 'Error'], 0,
    'in checks the keys, and a is a key.',
    ['in looks at the keys.', 'Is a one of the keys?']),
  po(s(2), 5, 'What does this code print?', ['let d = { a: 1 };', 'console.log(d.z);'],
    ['undefined', '0', 'An error', 'null'], 0,
    'A missing key gives undefined in JavaScript. It does not cause an error.',
    ['The key z does not exist.', 'JavaScript has a special value for this.']),
  fb(s(2), 6, 'Fill the blank to read the value stored under name.', ['let player = { name: "Sam", xp: 50 };', 'console.log(player____);'],
    ['.name', '[name]', '.0', '("name")'], 0,
    'Use a dot and the key name to read a value.',
    ['Dot notation.', 'The key is name.']),
  fb(s(2), 7, 'Fill the blank so the object gets a new key.', ['let stats = {};', 'stats.level ____ 3;'],
    ['=', '===', '+', '=>'], 0,
    'A single = stores the value under the key.',
    ['You are storing a value.', 'One symbol.']),
  ty(s(2), 8, 'Type the Object method that lists the keys.', ['let d = { a: 1, b: 2 };', 'console.log(Object.____(d).length);'],
    ['keys'],
    'Object.keys(d) gives [ "a", "b" ], so the length is 2.',
    ['It lists the keys.', 'Four letters.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 5.',
    ['let d = { hp: 3 };', 'd.hp = d.hp + 2;', 'console.log(d.hp);'],
    'Create the object, change the value, then print it.',
    ['The object comes first.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every expression that gives 1 for d = { a: 1, b: 2 }.',
    [
      ['d.a', true],
      ['d["a"]', true],
      ['d[1]', false],
      ['d.b', false],
      ['d[a]', false],
      ['d["a"] + 0', true],
    ],
    'd[1] is undefined, d.b is 2 and d[a] looks for a variable called a.',
    ['The key is a.', 'Keys in square brackets need quotes.']),
];

module.exports = { lessons, puzzles };
