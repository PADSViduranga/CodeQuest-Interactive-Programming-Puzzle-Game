const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_beg_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Hello, World',
    explanation:
      'In C++ you show things on the screen with cout and the << symbol. Text goes inside double quotes. endl moves to a new line. You can chain several items: cout << "Hi" << endl;. Every statement ends with a semicolon. A comment starts with // and is ignored. C++ is case sensitive, so cout is not the same as Cout.',
    example: ['// my first program', 'cout << "Hello, World!" << endl;', 'cout << 2 + 3 << endl;'],
    output: ['Hello, World!', '5'],
    tip: 'These examples assume #include <iostream> and using namespace std; at the top.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['cout << "Hi there" << endl;'],
    ['Hi there', '"Hi there"', 'cout Hi there', 'Error'], 0,
    'The quotes tell C++ it is text. They are not printed.',
    ['The quotes are not part of the text.', 'cout shows what comes after <<.']),
  po(s(1), 2, 'What does this code print?', ['cout << 2 + 3 << endl;'],
    ['2 + 3', '5', '23', 'Error'], 1,
    'Without quotes, C++ calculates 2 + 3 and prints 5.',
    ['No quotes means maths.', 'Add the numbers.']),
  po(s(1), 3, 'What does this code print?', ['cout << "2 + 3" << endl;'],
    ['5', '23', '2 + 3', 'Error'], 2,
    'Inside quotes it is just text, so it is printed exactly as written.',
    ['Quotes make it text.', 'Nothing is calculated.']),
  po(s(1), 4, 'What does this code print?', ['cout << "A";', 'cout << "B";'],
    ['AB', 'A then B on a new line', 'BA', 'Error'], 0,
    'Without endl there is no new line, so the letters stay together.',
    ['endl moves to a new line.', 'There is no endl here.']),
  po(s(1), 5, 'What does this code print?', ['// cout << "Hidden" << endl;', 'cout << "Shown" << endl;'],
    ['Hidden', 'Hidden and Shown', 'Shown', 'Error'], 2,
    'Everything after // is a comment, so the first line does nothing.',
    ['// starts a comment.', 'Comments are ignored.']),
  fb(s(1), 6, 'Fill the blank so the code shows Hello.', ['____ << "Hello" << endl;'],
    ['cout', 'print', 'cin', 'echo'], 0,
    'cout is the C++ way to print.',
    ['It is short for console output.', 'Four letters.']),
  fb(s(1), 7, 'Fill the blank so the code shows Hello.', ['cout ____ "Hello" << endl;'],
    ['<<', '>>', '<', '='], 0,
    'Output uses << pointing towards cout.',
    ['The arrows point at cout.', 'Two less-than signs.']),
  ty(s(1), 8, 'Type the word that moves the output to a new line.', ['cout << "Hi" << ____;'],
    ['endl'],
    'endl ends the line.',
    ['It stands for end line.', 'Four letters.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints Start, Middle, End.',
    ['cout << "Start" << endl;', 'cout << "Middle" << endl;', 'cout << "End" << endl;'],
    'C++ runs the lines from top to bottom.',
    ['It reads from the top.', 'Start comes first.']),
  gr(s(1), 10, 'Tap every line that is a valid print statement.',
    [
      ['cout << "Hi";', true],
      ['cout << "Hi;', false],
      ['cout << 42;', true],
      ['Cout << "Hi";', false],
      ['cout << "a" << "b";', true],
      ['cout "Hi";', false],
    ],
    'C++ is case sensitive, text needs a closing quote and cout needs <<.',
    ['Check the capital letters.', 'Check the quotes and the arrows.']),
];

module.exports = { lessons, puzzles };
