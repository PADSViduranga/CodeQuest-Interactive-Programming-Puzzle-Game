const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_beg_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Strings',
    explanation:
      'Text in quotes is called a string. + joins strings together and * repeats them. len() counts the letters. Each letter has a position starting at 0, so word[0] is the first letter and word[-1] is the last. Methods like .upper() and .lower() change the case.',
    example: ['word = "Python"', 'print(word + "!")', 'print(len(word))', 'print(word[0])', 'print(word.upper())'],
    output: ['Python!', '6', 'P', 'PYTHON'],
    tip: 'Counting positions starts at 0, not 1.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['print("Hello" + "World")'],
    ['Hello World', 'HelloWorld', 'Hello+World', 'Error'], 1,
    '+ joins strings with nothing between them.',
    ['No space is added.', 'Count the spaces inside the quotes.']),
  po(s(4), 2, 'What does this code print?', ['print("ha" * 3)'],
    ['hahaha', 'ha3', 'ha ha ha', 'Error'], 0,
    '* repeats the string, so "ha" three times is hahaha.',
    ['* repeats text.', 'No spaces are added.']),
  po(s(4), 3, 'What does this code print?', ['print(len("Python"))'],
    ['5', '6', '7', 'Error'], 1,
    'Python has 6 letters.',
    ['len counts the letters.', 'P-y-t-h-o-n.']),
  po(s(4), 4, 'What does this code print?', ['word = "code"', 'print(word[0])'],
    ['c', 'o', 'code', 'd'], 0,
    'Positions start at 0, so word[0] is the first letter, c.',
    ['The first position is 0.', 'It is the first letter.']),
  po(s(4), 5, 'What does this code print?', ['print("python".upper())'],
    ['python', 'Python', 'PYTHON', 'Error'], 2,
    '.upper() turns every letter into a capital.',
    ['upper means capital letters.', 'All of the letters change.']),
  fb(s(4), 6, 'Fill the blank so the code prints the last letter, n.', ['word = "Python"', 'print(word[____])'],
    ['-1', '6', '0', '1'], 0,
    'Position -1 means the last letter. word[6] would be an error because the last position is 5.',
    ['Negative numbers count from the end.', 'The last letter is -1.']),
  fb(s(4), 7, 'Fill the blank so the code prints Hi Sam.', ['first = "Hi "', 'name = "Sam"', 'print(first ____ name)'],
    ['+', '-', '*', '/'], 0,
    '+ joins two strings together.',
    ['You are joining text.', 'It is the plus sign.']),
  ty(s(4), 8, 'Type the function that counts the letters in text.', ['text = "game"', 'print(____(text))'],
    ['len'],
    'len(text) gives 4 here.',
    ['It is short for length.', 'Three letters, all lowercase.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints Hello, Sam!',
    ['name = "Sam"', 'greeting = "Hello, " + name + "!"', 'print(greeting)'],
    'Make name first, build the greeting from it, then print.',
    ['name is used on line two.', 'Print comes last.']),
  gr(s(4), 10, 'Tap every line that prints the text cat.',
    [
      ['print("cat")', true],
      ['print("c" + "at")', true],
      ['print("CAT".lower())', true],
      ['print(cat)', false],
      ['print("ca" * 2)', false],
      ['print("cat"[0])', false],
    ],
    'print(cat) has no quotes, "ca" * 2 gives caca and "cat"[0] gives c.',
    ['Check the quotes.', 'Work out what each line really prints.']),
];

module.exports = { lessons, puzzles };
