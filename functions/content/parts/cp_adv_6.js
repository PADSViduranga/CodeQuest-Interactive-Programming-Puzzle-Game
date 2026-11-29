const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_adv_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Exceptions',
    explanation:
      'When something goes wrong you can throw an exception and the program jumps to a matching catch. throw 5; throws an int and throw runtime_error("boom"); throws an exception object. catch (int e) catches an int, catch (exception& e) catches exception objects and e.what() gives the message, and catch (...) catches anything. If nobody catches an exception, the program stops.',
    example: ['try {', '  throw runtime_error("boom");', '} catch (exception& e) {', '  cout << e.what() << endl;', '}'],
    output: ['boom'],
    tip: 'Catch exceptions by reference to avoid copying them.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['try {', '  throw 5;', '} catch (int e) {', '  cout << e << endl;', '}'],
    ['5', 'e', 'Nothing', 'Error'], 0,
    'An int is thrown, the int catch receives it and prints 5.',
    ['catch (int e) matches an int.', 'e holds the thrown value.']),
  po(s(6), 2, 'What does this code print?', ['try {', '  throw runtime_error("boom");', '} catch (exception& e) {', '  cout << e.what() << endl;', '}'],
    ['exception', 'boom', 'e', 'Nothing'], 1,
    'what() returns the message given when the exception was created.',
    ['The text was "boom".', 'what reads it.']),
  po(s(6), 3, 'What does this code print?', ['try {', '  cout << "a";', '} catch (...) {', '  cout << "b";', '}'],
    ['a', 'b', 'ab', 'Nothing'], 0,
    'Nothing is thrown, so the catch block is skipped.',
    ['catch only runs after a throw.', 'Nothing goes wrong here.']),
  po(s(6), 4, 'What does this code print?', ['try {', '  throw string("x");', '} catch (...) {', '  cout << "caught";', '}'],
    ['x', 'caught', 'Nothing', 'Error'], 1,
    'catch (...) catches any type of exception.',
    ['The three dots catch anything.', 'A string was thrown.']),
  po(s(6), 5, 'What do these lines print?', ['try {', '  throw 1;', '} catch (int) {', '  cout << "A";', '}', 'cout << "B";'],
    ['A', 'B', 'AB', 'Error'], 2,
    'The exception is caught, so the program carries on and prints B after A.',
    ['After the catch the program continues.', 'A first, then B.']),
  fb(s(6), 6, 'Fill the blank to raise an exception.', ['if (age < 0) {', '  ____ runtime_error("bad age");', '}'],
    ['throw', 'raise', 'throws', 'error'], 0,
    'throw raises an exception.',
    ['Python uses raise, C++ does not.', 'Five letters.']),
  fb(s(6), 7, 'Fill the blank to catch any exception.', ['try {', '  risky();', '} catch (____) {', '  cout << "oops";', '}'],
    ['...', '*', 'any', 'all'], 0,
    'Three dots catch every kind of exception.',
    ['They look like an ellipsis.', 'Three dots.']),
  ty(s(6), 8, 'Type the method that returns the message of an exception.', ['catch (exception& e) {', '  cout << e.____();', '}'],
    ['what'],
    'what() returns the message of the exception.',
    ['It is a question word.', 'Four letters.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the code prints boom.',
    ['try {', '  throw runtime_error("boom");', '} catch (exception& e) {', '  cout << e.what() << endl;', '}'],
    'try comes first, then catch.',
    ['try starts the block.', 'catch comes after it.']),
  gr(s(6), 10, 'Tap every true statement.',
    [
      ['throw raises an exception', true],
      ['catch handles an exception', true],
      ['catch (...) catches any exception', true],
      ['try can be used without catch', false],
      ['e.what() gives the message', true],
      ['An exception is ignored if nobody catches it', false],
    ],
    'try needs a catch, and an exception nobody catches stops the program.',
    ['try and catch go together.', 'An uncaught exception ends the program.']),
];

module.exports = { lessons, puzzles };
