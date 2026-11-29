const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_beg_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Strings',
    explanation:
      'A string is text. + joins two string variables (you cannot add two plain quoted texts together). .length() counts the letters, s[0] gives the letter at a position (starting at 0) and .substr(start, count) takes a piece of the text. You can add to a string: s = s + "!".',
    example: ['string word = "Code";', 'cout << word.length() << endl;', 'cout << word[0] << endl;', 'cout << word.substr(1, 2) << endl;'],
    output: ['4', 'C', 'od'],
    tip: 'Counting positions starts at 0, not 1.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['string a = "Hello";', 'string b = "World";', 'cout << a + b << endl;'],
    ['Hello World', 'HelloWorld', 'Hello+World', 'Error'], 1,
    '+ joins the two strings with nothing between them.',
    ['No space is added.', 'Count the spaces inside the quotes.']),
  po(s(4), 2, 'What does this code print?', ['string s = "Code";', 'cout << s.length() << endl;'],
    ['3', '4', '5', 'Error'], 1,
    'Code has 4 letters.',
    ['length() counts the letters.', 'C-o-d-e.']),
  po(s(4), 3, 'What does this code print?', ['string w = "code";', 'cout << w[0] << endl;'],
    ['c', 'o', 'code', 'd'], 0,
    'Positions start at 0, so w[0] is the first letter, c.',
    ['The first position is 0.', 'It is the first letter.']),
  po(s(4), 4, 'What does this code print?', ['string w = "hello";', 'cout << w.substr(1, 3) << endl;'],
    ['hel', 'ell', 'ello', 'Error'], 1,
    'substr(1, 3) starts at position 1 and takes 3 letters: ell.',
    ['The first number is the start position.', 'The second number is how many letters.']),
  po(s(4), 5, 'What does this code print?', ['string a = "hi";', 'a = a + "!";', 'cout << a << endl;'],
    ['hi', 'hi!', '!hi', 'Error'], 1,
    'The ! is joined on the end and stored back in a.',
    ['The right side is worked out first.', 'The ! goes at the end.']),
  fb(s(4), 6, 'Fill the blank so the code prints the last letter, n.', ['string w = "Python";', 'cout << w[w.____() - 1] << endl;'],
    ['length', 'len', 'count', 'size_of'], 0,
    'The last position is the length minus 1.',
    ['The length is 6.', 'Six letters.']),
  fb(s(4), 7, 'Fill the blank so the code prints Hi Sam.', ['string first = "Hi ";', 'string name = "Sam";', 'cout << first ____ name << endl;'],
    ['+', '-', '*', '&'], 0,
    '+ joins two strings together.',
    ['You are joining text.', 'It is the plus sign.']),
  ty(s(4), 8, 'Type the method that counts the letters in the text.', ['string text = "game";', 'cout << text.____() << endl;'],
    ['length', 'size'],
    'text.length() gives 4 here.',
    ['It tells you how long it is.', 'Six letters.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints Hello, Sam!',
    ['string name = "Sam";', 'string greeting = "Hello, " + name + "!";', 'cout << greeting << endl;'],
    'Make name first, build the greeting from it, then print.',
    ['name is used on line two.', 'Print comes last.']),
  gr(s(4), 10, 'Tap every line that prints the text cat.',
    [
      ['cout << "cat";', true],
      ['cout << "c" << "at";', true],
      ['cout << string("ca") + "t";', true],
      ['cout << cat;', false],
      ['cout << "ca" << "ca";', false],
      ['cout << "cat"[0];', false],
    ],
    'cout << cat has no quotes, "ca" << "ca" gives caca and "cat"[0] gives c.',
    ['Check the quotes.', 'Work out what each line really prints.']),
];

module.exports = { lessons, puzzles };
