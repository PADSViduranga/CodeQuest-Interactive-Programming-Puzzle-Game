const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_adv_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Errors and Exceptions',
    explanation:
      'When something goes wrong Python raises an error and the program stops. try and except let you catch an error and carry on. else runs when there was no error and finally always runs. You can raise an error yourself with raise. Common ones are ZeroDivisionError, ValueError, KeyError and IndexError.',
    example: ['try:', '    print(10 / 0)', 'except ZeroDivisionError:', '    print("oops")', 'finally:', '    print("done")'],
    output: ['oops', 'done'],
    tip: 'Catch the specific error you expect, not every error.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['try:', '    print(10 / 0)', 'except ZeroDivisionError:', '    print("oops")'],
    ['0', 'oops', 'A crash', 'Nothing'], 1,
    'Dividing by zero raises ZeroDivisionError, which the except part catches.',
    ['10 / 0 is an error.', 'The except block runs.']),
  po(s(4), 2, 'What does this code print?', ['try:', '    int("abc")', 'except ValueError:', '    print("bad")', 'else:', '    print("ok")'],
    ['ok', 'bad', 'bad then ok', 'A crash'], 1,
    '"abc" is not a number, so ValueError is raised and else is skipped.',
    ['else only runs when there is no error.', 'int("abc") fails.']),
  po(s(4), 3, 'What does this code print?', ['try:', '    print("a")', 'finally:', '    print("done")'],
    ['a', 'done', 'a then done', 'A crash'], 2,
    'There is no error, and finally runs after the try part.',
    ['finally always runs.', 'The try part runs first.']),
  po(s(4), 4, 'What does this code print?', ['nums = [1, 2]', 'try:', '    print(nums[5])', 'except IndexError:', '    print("none")'],
    ['2', 'none', 'A crash', 'Nothing'], 1,
    'There is no position 5, so IndexError is raised and caught.',
    ['The list only has 2 items.', 'The except block runs.']),
  po(s(4), 5, 'What does this code print?', ['try:', '    print("fine")', 'except:', '    print("bad")', 'else:', '    print("else")'],
    ['fine', 'fine then else', 'bad', 'fine then bad'], 1,
    'No error happened, so the try part runs and then else runs.',
    ['else runs after a clean try.', 'except is skipped.']),
  fb(s(4), 6, 'Fill the blank to catch division by zero.', ['try:', '    print(1 / 0)', '____ ZeroDivisionError:', '    print("no")'],
    ['except', 'catch', 'error', 'handle'], 0,
    'Python uses except to catch an error.',
    ['Other languages use catch.', 'Six letters.']),
  fb(s(4), 7, 'Fill the blank so the code raises an error on purpose.', ['if age < 0:', '    ____ ValueError("bad age")'],
    ['raise', 'throw', 'error', 'return'], 0,
    'raise creates an error on purpose.',
    ['Other languages use throw.', 'Five letters.']),
  ty(s(4), 8, 'Type the keyword for code that always runs.', ['try:', '    print("a")', '____:', '    print("always")'],
    ['finally'],
    'finally runs whether or not there was an error.',
    ['It runs at the very end.', 'Seven letters.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints oops.',
    ['try:', '    print(1 / 0)', 'except ZeroDivisionError:', '    print("oops")'],
    'try comes first, then except.',
    ['try starts the block.', 'except comes after it.']),
  gr(s(4), 10, 'Tap every line that causes an error when it runs on its own.',
    [
      ['print(1 / 0)', true],
      ['int("abc")', true],
      ['[1, 2][5]', true],
      ['{"a": 1}["b"]', true],
      ['int("42")', false],
      ['len("hello")', false],
    ],
    'Dividing by zero, a bad int, a missing position and a missing key all raise errors.',
    ['Look for something impossible.', 'int("42") is a valid number.']),
];

module.exports = { lessons, puzzles };
