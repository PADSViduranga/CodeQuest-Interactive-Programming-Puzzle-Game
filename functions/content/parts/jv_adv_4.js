const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_adv_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Exceptions',
    explanation:
      'When something goes wrong Java throws an exception and the program stops. try and catch handle it, and finally always runs. throw new IllegalArgumentException("message") raises one on purpose and e.getMessage() reads the text. Common ones are ArithmeticException (divide by zero), NumberFormatException (a bad number text) and ArrayIndexOutOfBoundsException (a position that does not exist).',
    example: ['try {', '  System.out.println(10 / 0);', '} catch (ArithmeticException e) {', '  System.out.println("oops");', '} finally {', '  System.out.println("done");', '}'],
    output: ['oops', 'done'],
    tip: 'Catch the specific exception you expect.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['try {', '  System.out.println(10 / 0);', '} catch (ArithmeticException e) {', '  System.out.println("oops");', '}'],
    ['0', 'oops', 'A crash', 'Nothing'], 1,
    'Dividing an int by zero throws ArithmeticException, which catch handles.',
    ['10 / 0 is an error.', 'The catch block runs.']),
  po(s(4), 2, 'What does this code print?', ['try {', '  Integer.parseInt("abc");', '} catch (NumberFormatException e) {', '  System.out.println("bad");', '}'],
    ['abc', 'bad', 'A crash', 'Nothing'], 1,
    '"abc" is not a number, so parseInt throws and catch runs.',
    ['parseInt needs digits.', 'The catch block runs.']),
  po(s(4), 3, 'What do these lines print?', ['try {', '  System.out.println("a");', '} finally {', '  System.out.println("done");', '}'],
    ['a', 'done', 'a then done', 'A crash'], 2,
    'There is no error, and finally runs after the try part.',
    ['finally always runs.', 'try runs first.']),
  po(s(4), 4, 'What does this code print?', ['int[] a = {1, 2};', 'try {', '  System.out.println(a[5]);', '} catch (ArrayIndexOutOfBoundsException e) {', '  System.out.println("none");', '}'],
    ['2', 'none', 'A crash', 'Nothing'], 1,
    'There is no position 5, so the exception is thrown and caught.',
    ['The array only has 2 items.', 'The catch block runs.']),
  po(s(4), 5, 'What does this code print?', ['try {', '  throw new IllegalArgumentException("boom");', '} catch (Exception e) {', '  System.out.println(e.getMessage());', '}'],
    ['Exception', 'boom', 'e', 'Nothing'], 1,
    'getMessage() returns the text given when the exception was created.',
    ['The text was "boom".', 'getMessage reads it.']),
  fb(s(4), 6, 'Fill the blank to catch the exception.', ['try {', '  System.out.println(1 / 0);', '} ____ (ArithmeticException e) {', '  System.out.println("no");', '}'],
    ['catch', 'except', 'rescue', 'handle'], 0,
    'Java uses catch to handle an exception.',
    ['Python uses except, Java does not.', 'Five letters.']),
  fb(s(4), 7, 'Fill the blank to raise an exception on purpose.', ['if (age < 0) {', '  ____ new IllegalArgumentException("bad age");', '}'],
    ['throw', 'raise', 'throws', 'error'], 0,
    'throw raises an exception on purpose.',
    ['Python uses raise, Java does not.', 'Five letters.']),
  ty(s(4), 8, 'Type the keyword for code that always runs.', ['try {', '  run();', '} ____ {', '  System.out.println("cleanup");', '}'],
    ['finally'],
    'finally runs whether or not there was an exception.',
    ['It runs at the very end.', 'Seven letters.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints oops.',
    ['try {', '  System.out.println(1 / 0);', '} catch (ArithmeticException e) {', '  System.out.println("oops");', '}'],
    'try comes first, then catch.',
    ['try starts the block.', 'catch comes after it.']),
  gr(s(4), 10, 'Tap every expression that throws an exception when it runs.',
    [
      ['10 / 0', true],
      ['Integer.parseInt("abc")', true],
      ['(new int[2])[5]', true],
      ['10 / 2', false],
      ['Integer.parseInt("42")', false],
      ['"abc".length()', false],
    ],
    'Dividing by zero, a bad number text and a missing position all throw exceptions.',
    ['Look for something impossible.', '"42" is a valid number.']),
];

module.exports = { lessons, puzzles };
