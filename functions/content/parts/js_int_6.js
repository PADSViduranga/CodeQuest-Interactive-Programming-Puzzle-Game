const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_int_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Destructuring and Spread',
    explanation:
      'Destructuring pulls values out of arrays and objects: const [a, b] = [4, 9] and const { name } = person. The spread operator ... copies items into a new array or object: [...arr, 4] and { ...obj, x: 1 }. A Set keeps only unique values and new Set(list).size counts them.',
    example: ['const [a, b] = [4, 9];', 'const { name } = { name: "Sam", xp: 5 };', 'console.log(a + b, name);', 'console.log([...[1, 2], 3]);'],
    output: ['13 Sam', '[ 1, 2, 3 ]'],
    tip: 'Spread makes a copy, so the original array or object does not change.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['const [a, b] = [4, 9];', 'console.log(a + b);'],
    ['49', '13', '4', 'Error'], 1,
    'a gets 4 and b gets 9, and 4 + 9 is 13.',
    ['The values are unpacked in order.', 'Add the two numbers.']),
  po(s(6), 2, 'What does this code print?', ['const { name } = { name: "Sam", xp: 5 };', 'console.log(name);'],
    ['name', 'Sam', '5', 'Error'], 1,
    'Destructuring takes the value of the key name and stores it in a variable called name.',
    ['The variable has the same name as the key.', 'The value is Sam.']),
  po(s(6), 3, 'What does this code print?', ['console.log([...[1, 2], 3]);'],
    ['[ [ 1, 2 ], 3 ]', '[ 1, 2, 3 ]', '[ 3, 1, 2 ]', 'Error'], 1,
    'The three dots spread the items out, so the new array is flat.',
    ['Spread removes the inner brackets.', 'The items keep their order.']),
  po(s(6), 4, 'What does this code print?', ['console.log({ ...{ a: 1 }, b: 2 });'],
    ['{ a: 1 }', '{ b: 2 }', '{ a: 1, b: 2 }', 'Error'], 2,
    'The spread copies the keys of the first object and then b is added.',
    ['Spread copies the keys.', 'b is a new key.']),
  po(s(6), 5, 'What does this code print?', ['console.log(new Set([1, 2, 2, 3]).size);'],
    ['4', '3', '2', 'Error'], 1,
    'A Set keeps each value only once, so it has 1, 2 and 3.',
    ['Sets remove duplicates.', 'The second 2 does not count.']),
  fb(s(6), 6, 'Fill the blank to copy the array and add 4 at the end.', ['let a = [1, 2, 3];', 'let b = [____a, 4];'],
    ['...', '..', '**', '&'], 0,
    'The spread operator is three dots.',
    ['It is made of dots.', 'Three of them.']),
  fb(s(6), 7, 'Fill the blank to take x out of the object.', ['const point = { x: 3, y: 4 };', 'const { ____ } = point;', 'console.log(x);'],
    ['x', 'point', '0', '"x"'], 0,
    'The name inside the curly brackets must match the key.',
    ['It matches the key.', 'One letter.']),
  ty(s(6), 8, 'Type the constructor that makes a set.', ['console.log(new ____([1, 1, 2]).size);'],
    ['Set'],
    'new Set(list) keeps only unique values.',
    ['It starts with a capital letter.', 'Three letters.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the code prints 2.',
    ['let nums = [3, 3, 5];', 'let unique = new Set(nums);', 'console.log(unique.size);'],
    'Make the array, remove duplicates with a Set, then count.',
    ['The array comes first.', 'Print comes last.']),
  gr(s(6), 10, 'Tap every line that is correct JavaScript.',
    [
      ['const [a, b] = [1, 2];', true],
      ['const { x } = { x: 1 };', true],
      ['let c = [...[1], 2];', true],
      ['const [a, b] = ;', false],
      ['let d = {...};', false],
      ['new Set[1, 2];', false],
    ],
    'The last three are missing a value or use the wrong brackets.',
    ['Look for something missing.', 'Set needs round brackets.']),
];

module.exports = { lessons, puzzles };
