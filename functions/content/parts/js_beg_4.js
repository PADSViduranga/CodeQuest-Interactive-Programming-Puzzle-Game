const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_beg_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Strings',
    explanation:
      'Text in quotes is a string. + joins strings and .repeat(3) repeats them. .length counts the letters. Each letter has a position starting at 0, so word[0] is the first letter, and the last one is word[word.length - 1] because JavaScript has no negative positions. Methods like .toUpperCase() and .toLowerCase() change the case.',
    example: ['let word = "Script";', 'console.log(word + "!");', 'console.log(word.length);', 'console.log(word[0]);', 'console.log(word.toUpperCase());'],
    output: ['Script!', '6', 'S', 'SCRIPT'],
    tip: 'Counting positions starts at 0, not 1.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['console.log("Hello" + "World");'],
    ['Hello World', 'HelloWorld', 'Hello+World', 'Error'], 1,
    '+ joins strings with nothing between them.',
    ['No space is added.', 'Count the spaces inside the quotes.']),
  po(s(4), 2, 'What does this code print?', ['console.log("ha".repeat(3));'],
    ['hahaha', 'ha3', 'ha ha ha', 'Error'], 0,
    '.repeat(3) repeats the text three times.',
    ['repeat copies the text.', 'No spaces are added.']),
  po(s(4), 3, 'What does this code print?', ['console.log("Script".length);'],
    ['5', '6', '7', 'Error'], 1,
    'Script has 6 letters.',
    ['length counts the letters.', 'S-c-r-i-p-t.']),
  po(s(4), 4, 'What does this code print?', ['let w = "code";', 'console.log(w[0]);'],
    ['c', 'o', 'code', 'd'], 0,
    'Positions start at 0, so w[0] is the first letter, c.',
    ['The first position is 0.', 'It is the first letter.']),
  po(s(4), 5, 'What does this code print?', ['console.log("script".toUpperCase());'],
    ['script', 'Script', 'SCRIPT', 'Error'], 2,
    '.toUpperCase() turns every letter into a capital.',
    ['upper means capital letters.', 'All letters change.']),
  fb(s(4), 6, 'Fill the blank so the code prints the last letter, t.', ['let w = "Script";', 'console.log(w[____]);'],
    ['w.length - 1', '-1', '6', 'w.length'], 0,
    'The last position is the length minus 1. JavaScript does not allow -1.',
    ['The length is 6.', 'The last position is one less than the length.']),
  fb(s(4), 7, 'Fill the blank so the code prints Hi Sam.', ['let first = "Hi ";', 'let name = "Sam";', 'console.log(first ____ name);'],
    ['+', '-', '*', '/'], 0,
    '+ joins two strings together.',
    ['You are joining text.', 'It is the plus sign.']),
  ty(s(4), 8, 'Type the property that counts the letters in text.', ['let text = "game";', 'console.log(text.____);'],
    ['length'],
    'text.length gives 4 here.',
    ['It tells you how long it is.', 'Six letters.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints Hello, Sam!',
    ['let name = "Sam";', 'let greeting = "Hello, " + name + "!";', 'console.log(greeting);'],
    'Make name first, build the greeting from it, then print.',
    ['name is used on line two.', 'Print comes last.']),
  gr(s(4), 10, 'Tap every line that prints the text cat.',
    [
      ['console.log("cat");', true],
      ['console.log("c" + "at");', true],
      ['console.log("CAT".toLowerCase());', true],
      ['console.log(cat);', false],
      ['console.log("ca".repeat(2));', false],
      ['console.log("cat"[0]);', false],
    ],
    'console.log(cat) has no quotes, "ca".repeat(2) gives caca and "cat"[0] gives c.',
    ['Check the quotes.', 'Work out what each line really prints.']),
];

module.exports = { lessons, puzzles };
