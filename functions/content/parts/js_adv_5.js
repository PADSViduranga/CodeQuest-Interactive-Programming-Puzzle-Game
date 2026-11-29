const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_adv_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Modules and JSON',
    explanation:
      'A module is a file that shares code with other files. export makes something available and import brings it in: import { add } from "./math.js". JSON is a text format for data. JSON.stringify(obj) turns an object into JSON text and JSON.parse(text) turns JSON text back into an object. JSON keys always use double quotes.',
    example: ['const text = JSON.stringify({ a: 1 });', 'console.log(text);', 'console.log(JSON.parse(text).a);'],
    output: ['{"a":1}', '1'],
    tip: 'The result of JSON.stringify is a string, not an object.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['console.log(JSON.stringify({ a: 1 }));'],
    ['{ a: 1 }', '{"a":1}', 'a:1', 'Error'], 1,
    'stringify gives JSON text with double quotes around the key.',
    ['JSON uses double quotes.', 'The result is text.']),
  po(s(5), 2, 'What does this code print?', ['console.log(JSON.parse(\'{"x":5}\').x);'],
    ['x', '5', '{"x":5}', 'Error'], 1,
    'parse turns the text into an object, and .x reads the value 5.',
    ['parse gives an object back.', 'Read the key x.']),
  po(s(5), 3, 'What does this code print?', ['console.log(JSON.stringify([1, 2, 3]));'],
    ['[1,2,3]', '[ 1, 2, 3 ]', '"1,2,3"', 'Error'], 0,
    'JSON text for an array has no spaces after the commas.',
    ['stringify gives compact text.', 'It looks like the array.']),
  po(s(5), 4, 'What does this code print?', ['console.log(typeof JSON.stringify({}));'],
    ['object', 'string', 'undefined', 'Error'], 1,
    'stringify always gives a string.',
    ['The result is text.', 'typeof tells the kind of value.']),
  po(s(5), 5, 'What does this code print?', ['const o = JSON.parse(\'{"a":[1,2]}\');', 'console.log(o.a.length);'],
    ['1', '2', '3', 'Error'], 1,
    'o.a is the array [1, 2], which has 2 items.',
    ['o.a is an array.', 'Count its items.']),
  fb(s(5), 6, 'Fill the blank to turn an object into text.', ['const text = JSON.____({ a: 1 });'],
    ['stringify', 'parse', 'toText', 'encode'], 0,
    'JSON.stringify makes JSON text from a value.',
    ['It makes a string.', 'It starts with the letters str.']),
  fb(s(5), 7, 'Fill the blank to bring a function in from another file.', ['____ { add } from "./math.js";'],
    ['import', 'include', 'require', 'using'], 0,
    'Modules use import to bring in code.',
    ['It is the opposite of export.', 'Six letters.']),
  ty(s(5), 8, 'Type the keyword that makes a function available to other files.', ['____ function add(a, b) {', '  return a + b;', '}'],
    ['export'],
    'export shares the function with other files.',
    ['It is the opposite of import.', 'Six letters.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints 5.',
    ['const text = \'{"x":5}\';', 'const obj = JSON.parse(text);', 'console.log(obj.x);'],
    'Make the text, parse it, then read the value.',
    ['The text comes first.', 'You can only read x after parsing.']),
  gr(s(5), 10, 'Tap every line that is correct.',
    [
      ['export const pi = 3.14;', true],
      ['import { pi } from "./m.js";', true],
      ['JSON.parse(\'{"a":1}\')', true],
      ['include { pi } from "./m.js";', false],
      ['JSON.parse({ a: 1 })', false],
      ['export = pi;', false],
    ],
    'JavaScript uses import and export, and JSON.parse needs a string of JSON text.',
    ['include is from other languages.', 'parse needs text, not an object.']),
];

module.exports = { lessons, puzzles };
