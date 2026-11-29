const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_int_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'String Methods',
    explanation:
      'Strings come with handy methods. .trim() removes spaces from both ends, .split(",") cuts text into an array, array.join("-") glues an array into text, .replaceAll("a", "o") swaps parts, .toUpperCase() and .toLowerCase() change the case and .startsWith("sc") checks the start. A template literal puts values inside text using backticks: `Hi ${name}`.',
    example: ['console.log("  hi  ".trim());', 'console.log("a,b".split(","));', 'let name = "Sam";', 'console.log(`Hi ${name}!`);'],
    output: ['hi', "[ 'a', 'b' ]", 'Hi Sam!'],
    tip: 'String methods return a new string. The original text does not change.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['console.log("  hi  ".trim());'],
    ['hi, with no extra spaces', 'hi, with the spaces kept', 'HI', 'Error'], 0,
    'trim() removes the spaces at both ends.',
    ['trim means cut the edges.', 'Only the ends are trimmed.']),
  po(s(5), 2, 'What does this code print?', ['console.log("a,b,c".split(","));'],
    ["[ 'a', 'b', 'c' ]", 'a b c', "[ 'a,b,c' ]", 'Error'], 0,
    'split(",") cuts the text at every comma and gives an array.',
    ['The result is an array.', 'It cuts at each comma.']),
  po(s(5), 3, 'What does this code print?', ['console.log(["x", "y", "z"].join("-"));'],
    ['x y z', 'x-y-z', '-xyz', 'Error'], 1,
    'join glues the items together with the given text between them.',
    ['The dash goes between the items.', 'No dash at the start or end.']),
  po(s(5), 4, 'What does this code print?', ['console.log("banana".replaceAll("a", "o"));'],
    ['bonono', 'bonana', 'banono', 'Error'], 0,
    'replaceAll swaps every a for an o.',
    ['It replaces all of them.', 'Count the a letters.']),
  po(s(5), 5, 'What does this code print?', ['let name = "Sam";', 'console.log(`Hi ${name}!`);'],
    ['Hi ${name}!', 'Hi Sam!', 'Hi name!', 'Error'], 1,
    'Backticks let ${name} be replaced by its value.',
    ['The backticks matter.', 'The ${} gets the value.']),
  fb(s(5), 6, 'Fill the blank so the code prints true.', ['console.log("script".____("scr"));'],
    ['startsWith', 'toUpperCase', 'split', 'join'], 0,
    'startsWith checks if the text begins with the given part.',
    ['You are checking the beginning.', 'It is one word in camelCase.']),
  fb(s(5), 7, 'Fill the blank to turn the text into an array of words.', ['let words = "a b c".____(" ");'],
    ['split', 'join', 'trim', 'repeat'], 0,
    'split cuts the text at every space and gives an array.',
    ['You want an array back.', 'Five letters.']),
  ty(s(5), 8, 'Type the method that makes the text lowercase.', ['console.log("HELLO".____());'],
    ['toLowerCase'],
    'toLowerCase() turns every letter into a small letter.',
    ['The opposite of toUpperCase.', 'It starts with to.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints HI SAM.',
    ['let name = "sam";', 'let text = "hi " + name;', 'console.log(text.toUpperCase());'],
    'Make name, build the text, then print it in capitals.',
    ['name is used in line two.', 'Print comes last.']),
  gr(s(5), 10, 'Tap every line that prints Hi.',
    [
      ['console.log("Hi".trim());', true],
      ['console.log(" Hi ".trim());', true],
      ['console.log("hi".replace("h", "H"));', true],
      ['console.log("HI".toLowerCase());', false],
      ['console.log("Hi".toUpperCase());', false],
      ['console.log("H" + "i");', true],
    ],
    '"HI".toLowerCase() gives hi and "Hi".toUpperCase() gives HI.',
    ['Check the case of the result.', 'Work out each line.']),
];

module.exports = { lessons, puzzles };
