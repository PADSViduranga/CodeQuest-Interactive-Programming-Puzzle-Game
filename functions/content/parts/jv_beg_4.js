const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_beg_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Strings',
    explanation:
      'A String is text in double quotes. + joins strings together. Strings have methods: .length() counts the letters, .charAt(0) gives the letter at a position (starting at 0), .toUpperCase() and .toLowerCase() change the case. Never compare strings with ==. Use a.equals(b) instead.',
    example: ['String word = "Java";', 'System.out.println(word.length());', 'System.out.println(word.charAt(0));', 'System.out.println(word.toUpperCase());'],
    output: ['4', 'J', 'JAVA'],
    tip: 'length() on a String needs brackets, unlike length on an array.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['System.out.println("Hello" + "World");'],
    ['Hello World', 'HelloWorld', 'Hello+World', 'Error'], 1,
    '+ joins strings with nothing between them.',
    ['No space is added.', 'Count the spaces inside the quotes.']),
  po(s(4), 2, 'What does this code print?', ['System.out.println("Java".length());'],
    ['3', '4', '5', 'Error'], 1,
    'Java has 4 letters.',
    ['length() counts the letters.', 'J-a-v-a.']),
  po(s(4), 3, 'What does this code print?', ['String w = "code";', 'System.out.println(w.charAt(0));'],
    ['c', 'o', 'code', 'd'], 0,
    'Positions start at 0, so charAt(0) is the first letter, c.',
    ['The first position is 0.', 'It is the first letter.']),
  po(s(4), 4, 'What does this code print?', ['System.out.println("java".toUpperCase());'],
    ['java', 'Java', 'JAVA', 'Error'], 2,
    'toUpperCase() turns every letter into a capital.',
    ['upper means capital letters.', 'All of the letters change.']),
  po(s(4), 5, 'What does this code print?', ['String a = "hi";', 'String b = "hi";', 'System.out.println(a.equals(b));'],
    ['true', 'false', 'hi', 'Error'], 0,
    'equals compares the text of two strings, and both are hi.',
    ['equals compares the letters.', 'Both strings hold the same text.']),
  fb(s(4), 6, 'Fill the blank so the code prints the last letter, n.', ['String w = "Python";', 'System.out.println(w.charAt(w.____() - 1));'],
    ['length', 'size', 'count', 'len'], 0,
    'The last position is the length minus 1.',
    ['The length is 6.', 'Strings use length().']),
  fb(s(4), 7, 'Fill the blank so the code prints Hi Sam.', ['String first = "Hi ";', 'String name = "Sam";', 'System.out.println(first ____ name);'],
    ['+', '-', '*', '&'], 0,
    '+ joins two strings together.',
    ['You are joining text.', 'It is the plus sign.']),
  ty(s(4), 8, 'Type the method that counts the letters in the text.', ['String text = "game";', 'System.out.println(text.____());'],
    ['length'],
    'text.length() gives 4 here.',
    ['It tells you how long it is.', 'Six letters.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints Hello, Sam!',
    ['String name = "Sam";', 'String greeting = "Hello, " + name + "!";', 'System.out.println(greeting);'],
    'Make name first, build the greeting from it, then print.',
    ['name is used on line two.', 'Print comes last.']),
  gr(s(4), 10, 'Tap every line that prints the text cat.',
    [
      ['System.out.println("cat");', true],
      ['System.out.println("c" + "at");', true],
      ['System.out.println("CAT".toLowerCase());', true],
      ['System.out.println(cat);', false],
      ['System.out.println("ca" + "ca");', false],
      ['System.out.println("cat".charAt(0));', false],
    ],
    'println(cat) has no quotes, "ca" + "ca" gives caca and charAt(0) gives c.',
    ['Check the quotes.', 'Work out what each line really prints.']),
];

module.exports = { lessons, puzzles };
