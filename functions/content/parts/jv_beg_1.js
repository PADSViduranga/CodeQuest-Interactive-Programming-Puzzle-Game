const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_beg_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Hello, World',
    explanation:
      'System.out.println() shows something on the screen and then moves to a new line. System.out.print() shows it without moving to a new line. Text goes inside double quotes, numbers do not need quotes. Every statement ends with a semicolon. A comment starts with // and Java ignores it. Java is case sensitive, so System is not the same as system.',
    example: ['// my first program', 'System.out.println("Hello, World!");', 'System.out.println(2 + 3);'],
    output: ['Hello, World!', '5'],
    tip: 'Do not forget the semicolon at the end of each statement.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['System.out.println("Hi there");'],
    ['Hi there', '"Hi there"', 'System.out.println Hi there', 'Error'], 0,
    'The quotes tell Java it is text. They are not printed.',
    ['The quotes are not part of the text.', 'println shows what is inside.']),
  po(s(1), 2, 'What does this code print?', ['System.out.println(2 + 3);'],
    ['2 + 3', '5', '23', 'Error'], 1,
    'Without quotes, Java calculates 2 + 3 and prints 5.',
    ['No quotes means maths.', 'Add the numbers.']),
  po(s(1), 3, 'What does this code print?', ['System.out.println("2 + 3");'],
    ['5', '23', '2 + 3', 'Error'], 2,
    'Inside quotes it is just text, so it is printed exactly as written.',
    ['Quotes make it text.', 'Nothing is calculated.']),
  po(s(1), 4, 'What does this code print?', ['System.out.print("A");', 'System.out.print("B");'],
    ['AB', 'A then B on a new line', 'BA', 'Error'], 0,
    'print does not move to a new line, so the letters stay together.',
    ['print is not println.', 'There is no new line.']),
  po(s(1), 5, 'What does this code print?', ['// System.out.println("Hidden");', 'System.out.println("Shown");'],
    ['Hidden', 'Hidden and Shown', 'Shown', 'Error'], 2,
    'Everything after // is a comment, so the first line does nothing.',
    ['// starts a comment.', 'Comments are ignored.']),
  fb(s(1), 6, 'Fill the blank so the code shows Hello.', ['____.out.println("Hello");'],
    ['System', 'system', 'Console', 'Print'], 0,
    'Java prints through System.out, and System starts with a capital S.',
    ['Java is case sensitive.', 'It starts with a capital letter.']),
  fb(s(1), 7, 'Fill the blank so the statement is complete.', ['System.out.println("Hello")____'],
    [';', '.', ':', ','], 0,
    'Every Java statement ends with a semicolon.',
    ['It marks the end of the statement.', 'It is a semicolon.']),
  ty(s(1), 8, 'Type the method that prints text and then moves to a new line.', ['System.out.____("Java rocks");'],
    ['println'],
    'println prints the text and then starts a new line.',
    ['ln means line.', 'Seven letters.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints Start, Middle, End.',
    ['System.out.println("Start");', 'System.out.println("Middle");', 'System.out.println("End");'],
    'Java runs the lines from top to bottom.',
    ['It reads from the top.', 'Start comes first.']),
  gr(s(1), 10, 'Tap every line that is a valid print statement.',
    [
      ['System.out.println("Hi");', true],
      ['System.out.println("Hi);', false],
      ['System.out.println(42);', true],
      ['system.out.println("Hi");', false],
      ['System.out.println("a" + "b");', true],
      ['System.out.println "Hi";', false],
    ],
    'Java is case sensitive, text needs a closing quote and println needs brackets.',
    ['Check the capital letters.', 'Check the quotes and brackets.']),
];

module.exports = { lessons, puzzles };
