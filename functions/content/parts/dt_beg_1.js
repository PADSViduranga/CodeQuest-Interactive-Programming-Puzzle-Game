const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_beg_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Hello, World',
    explanation:
      'A Dart program starts in a function called main(). print() shows something on the screen and moves to a new line. Text goes inside quotes, numbers do not need quotes. Every statement ends with a semicolon. A comment starts with // and Dart ignores it. Dart is case sensitive, so print is not the same as Print.',
    example: ['// my first program', 'print("Hello, World!");', 'print(2 + 3);'],
    output: ['Hello, World!', '5'],
    tip: 'These lines all live inside void main() { ... }.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['print("Hi there");'],
    ['Hi there', '"Hi there"', 'print Hi there', 'Error'], 0,
    'The quotes tell Dart it is text. They are not printed.',
    ['The quotes are not part of the text.', 'print shows what is inside.']),
  po(s(1), 2, 'What does this code print?', ['print(2 + 3);'],
    ['2 + 3', '5', '23', 'Error'], 1,
    'Without quotes, Dart calculates 2 + 3 and prints 5.',
    ['No quotes means maths.', 'Add the numbers.']),
  po(s(1), 3, 'What does this code print?', ['print("2 + 3");'],
    ['5', '23', '2 + 3', 'Error'], 2,
    'Inside quotes it is just text, so it is printed exactly as written.',
    ['Quotes make it text.', 'Nothing is calculated.']),
  po(s(1), 4, 'What does this code print?', ['print("A");', 'print("B");'],
    ['AB', 'A then B on the next line', 'BA', 'Error'], 1,
    'Each print starts a new line, in order.',
    ['print moves to a new line.', 'Top to bottom.']),
  po(s(1), 5, 'What does this code print?', ['// print("Hidden");', 'print("Shown");'],
    ['Hidden', 'Hidden and Shown', 'Shown', 'Error'], 2,
    'Everything after // is a comment, so the first line does nothing.',
    ['// starts a comment.', 'Comments are ignored.']),
  fb(s(1), 6, 'Fill the blank so the code shows Hello.', ['____("Hello");'],
    ['print', 'console.log', 'echo', 'println'], 0,
    'Dart uses print.',
    ['It is a five letter word.', 'It is the same word as in Python.']),
  fb(s(1), 7, 'Fill the blank so the statement is complete.', ['print("Hello")____'],
    [';', '.', ':', ','], 0,
    'Every Dart statement ends with a semicolon.',
    ['It marks the end of the statement.', 'It is a semicolon.']),
  ty(s(1), 8, 'Type the missing word so the code shows Dart rocks.', ['____("Dart rocks");'],
    ['print'],
    'print() shows text on the screen.',
    ['It is a five letter word.', 'All lowercase.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints Start, Middle, End.',
    ['print("Start");', 'print("Middle");', 'print("End");'],
    'Dart runs the lines from top to bottom.',
    ['It reads from the top.', 'Start comes first.']),
  gr(s(1), 10, 'Tap every line that is a valid print statement.',
    [
      ['print("Hi");', true],
      ['print("Hi);', false],
      ['print(42);', true],
      ['Print("Hi");', false],
      ['print("a" + "b");', true],
      ['print "Hi";', false],
    ],
    'Dart is case sensitive, text needs a closing quote and print needs brackets.',
    ['Check the capital letters.', 'Check the quotes and brackets.']),
];

module.exports = { lessons, puzzles };
