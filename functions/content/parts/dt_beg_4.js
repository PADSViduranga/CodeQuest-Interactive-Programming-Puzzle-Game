const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_beg_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Strings',
    explanation:
      'A String is text in quotes. + joins strings and * repeats them. .length counts the letters (it has no brackets), word[0] gives the letter at a position starting from 0, and .toUpperCase() and .toLowerCase() change the case. String interpolation puts a value inside text: "Hi $name" or "Total ${a + b}".',
    example: ['String word = "Dart";', 'print(word.length);', 'print(word[0]);', 'print(word.toUpperCase());', 'print("Hi $word!");'],
    output: ['4', 'D', 'DART', 'Hi Dart!'],
    tip: 'Use $name for a variable and ${...} for a longer expression.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['print("Hello" + "World");'],
    ['Hello World', 'HelloWorld', 'Hello+World', 'Error'], 1,
    '+ joins strings with nothing between them.',
    ['No space is added.', 'Count the spaces inside the quotes.']),
  po(s(4), 2, 'What does this code print?', ['print("ha" * 3);'],
    ['hahaha', 'ha3', 'ha ha ha', 'Error'], 0,
    '* repeats the text, so "ha" three times is hahaha.',
    ['* repeats text.', 'No spaces are added.']),
  po(s(4), 3, 'What does this code print?', ['print("Dart".length);'],
    ['3', '4', '5', 'Error'], 1,
    'Dart has 4 letters.',
    ['length counts the letters.', 'D-a-r-t.']),
  po(s(4), 4, 'What does this code print?', ['var w = "code";', 'print(w[0]);'],
    ['c', 'o', 'code', 'd'], 0,
    'Positions start at 0, so w[0] is the first letter, c.',
    ['The first position is 0.', 'It is the first letter.']),
  po(s(4), 5, 'What does this code print?', ['String name = "Sam";', 'print("Hi $name!");'],
    ['Hi $name!', 'Hi Sam!', 'Hi name!', 'Error'], 1,
    'The $ puts the value of name into the text.',
    ['$ inserts a variable.', 'name holds Sam.']),
  fb(s(4), 6, 'Fill the blank so the code prints the last letter, t.', ['String w = "Script";', 'print(w[w.length ____ 1]);'],
    ['-', '+', '*', '/'], 0,
    'The last position is the length minus 1.',
    ['The length is 6.', 'The last position is 5.']),
  fb(s(4), 7, 'Fill the blank so the variable is put into the text.', ['String name = "Sam";', 'print("Hi ____name");'],
    ['$', '#', '@', '%'], 0,
    'The dollar sign inserts the value of a variable into a string.',
    ['It is also used for money.', 'One character.']),
  ty(s(4), 8, 'Type the method that makes the text uppercase.', ['print("dart".____());'],
    ['toUpperCase'],
    'toUpperCase() turns every letter into a capital.',
    ['It starts with to.', 'It is written in camelCase.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints Hello, Sam!',
    ['String name = "Sam";', 'String greeting = "Hello, " + name + "!";', 'print(greeting);'],
    'Make name first, build the greeting from it, then print.',
    ['name is used on line two.', 'Print comes last.']),
  gr(s(4), 10, 'Tap every line that prints the text cat.',
    [
      ['print("cat");', true],
      ['print("c" + "at");', true],
      ['print("CAT".toLowerCase());', true],
      ['print(cat);', false],
      ['print("ca" * 2);', false],
      ['print("cat"[0]);', false],
    ],
    'print(cat) has no quotes, "ca" * 2 gives caca and "cat"[0] gives c.',
    ['Check the quotes.', 'Work out what each line really prints.']),
];

module.exports = { lessons, puzzles };
