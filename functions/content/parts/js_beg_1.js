const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_beg_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Hello, World',
    explanation:
      'console.log() shows something on the screen. Text goes inside quotes, numbers do not need quotes. Lines usually end with a semicolon. A comment starts with // and JavaScript ignores it. JavaScript is case sensitive, so console is not the same as Console.',
    example: ['// my first program', 'console.log("Hello, World!");', 'console.log(2 + 3);'],
    output: ['Hello, World!', '5'],
    tip: 'JavaScript runs your lines from top to bottom.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['console.log("Hi there");'],
    ['Hi there', '"Hi there"', 'console.log Hi there', 'Error'], 0,
    'The quotes tell JavaScript it is text. They are not printed.',
    ['The quotes are not part of the text.', 'console.log shows what is inside.']),
  po(s(1), 2, 'What does this code print?', ['console.log(2 + 3);'],
    ['2 + 3', '5', '23', 'Error'], 1,
    'Without quotes, JavaScript calculates 2 + 3 and prints 5.',
    ['No quotes means maths.', 'Add the numbers.']),
  po(s(1), 3, 'What does this code print?', ['console.log("2 + 3");'],
    ['5', '23', '2 + 3', 'Error'], 2,
    'Inside quotes it is just text, so it is printed exactly as written.',
    ['Quotes make it text.', 'Nothing is calculated.']),
  po(s(1), 4, 'What does this code print?', ['console.log("A");', 'console.log("B");'],
    ['AB', 'A then B on the next line', 'B then A', 'Error'], 1,
    'Each console.log prints on a new line, in order.',
    ['Each call starts a new line.', 'Top to bottom.']),
  po(s(1), 5, 'What does this code print?', ['// console.log("Hidden");', 'console.log("Shown");'],
    ['Hidden', 'Hidden and Shown', 'Shown', 'Error'], 2,
    'Everything after // is a comment, so the first line does nothing.',
    ['// starts a comment.', 'Comments are ignored.']),
  fb(s(1), 6, 'Fill the blank so the code shows Hello.', ['____.log("Hello");'],
    ['console', 'print', 'echo', 'document'], 0,
    'console.log is how JavaScript prints.',
    ['It is the name of the console object.', 'Seven letters.']),
  fb(s(1), 7, 'Fill the blank so the code is complete.', ['console.log("Hello"____;'],
    [')', ']', '}', ';'], 0,
    'The bracket opened after log must be closed with ).',
    ['Every opening bracket needs a closing one.', 'It is a round bracket.']),
  ty(s(1), 8, 'Type the missing word so the code shows JS rocks.', ['console.____("JS rocks");'],
    ['log'],
    'console.log() shows text on the screen.',
    ['It is a three letter word.', 'It is the name of the method.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints Start, Middle, End.',
    ['console.log("Start");', 'console.log("Middle");', 'console.log("End");'],
    'JavaScript runs the lines from top to bottom.',
    ['It reads from the top.', 'Start comes first.']),
  gr(s(1), 10, 'Tap every line that is a valid console.log statement.',
    [
      ['console.log("Hi");', true],
      ['console.log("Hi);', false],
      ['console.log(42);', true],
      ['Console.log("Hi");', false],
      ['console.log("a" + "b");', true],
      ['console.log "Hi";', false],
    ],
    'JavaScript is case sensitive, text needs a closing quote and log needs brackets.',
    ['Check the capital letters.', 'Check the quotes and brackets.']),
];

module.exports = { lessons, puzzles };
