const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_adv_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Iterators and Generators',
    explanation:
      'iter() turns a list into an iterator and next() gives the next value each time. A generator is a function that uses yield instead of return. It pauses at each yield and gives values one at a time instead of building a whole list. A generator expression looks like a comprehension but uses round brackets: (n * 2 for n in range(3)).',
    example: ['def up():', '    for i in range(3):', '        yield i', 'print(list(up()))', 'print(sum(n for n in range(4)))'],
    output: ['[0, 1, 2]', '6'],
    tip: 'Generators save memory because they make values only when needed.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['it = iter([1, 2, 3])', 'print(next(it))', 'print(next(it))'],
    ['1 then 1', '1 then 2', '2 then 3', 'Error'], 1,
    'Each next() gives the next value, so 1 and then 2.',
    ['next moves forward.', 'It does not start over.']),
  po(s(6), 2, 'What does this code print?', ['def gen():', '    yield 1', '    yield 2', 'print(list(gen()))'],
    ['[1, 2]', '[2]', 'gen', 'Error'], 0,
    'list() collects every value the generator gives.',
    ['Both yields give a value.', 'list gathers them.']),
  po(s(6), 3, 'What does this code print?', ['def count():', '    n = 0', '    while n < 3:', '        yield n', '        n = n + 1', 'print(sum(count()))'],
    ['3', '6', '2', 'Error'], 0,
    'It gives 0, 1, 2 and the sum is 3.',
    ['n starts at 0.', 'It stops before 3.']),
  po(s(6), 4, 'What do these lines print?', ['g = (n * 2 for n in range(3))', 'print(next(g))', 'print(next(g))'],
    ['0 then 2', '2 then 4', '0 then 1', 'Error'], 0,
    'The generator gives 0 * 2 = 0 first, then 1 * 2 = 2.',
    ['range(3) starts at 0.', 'Each value is doubled.']),
  po(s(6), 5, 'What does this code print?', ['print(sum(n for n in range(4)))'],
    ['4', '6', '10', 'Error'], 1,
    '0 + 1 + 2 + 3 = 6.',
    ['range(4) is 0 to 3.', 'Add them all.']),
  fb(s(6), 6, 'Fill the blank so the function becomes a generator.', ['def nums():', '    ____ 1', '    yield 2'],
    ['yield', 'return', 'print', 'give'], 0,
    'yield gives a value and pauses the function.',
    ['The next line uses it too.', 'Five letters.']),
  fb(s(6), 7, 'Fill the blank to get the next value.', ['it = iter([5, 6])', 'print(____(it))'],
    ['next', 'step', 'get', 'pop'], 0,
    'next() gives the next value from an iterator.',
    ['It moves to the next item.', 'Four letters.']),
  ty(s(6), 8, 'Type the keyword that turns a function into a generator.', ['def f():', '    ____ 1'],
    ['yield'],
    'A function with yield is a generator.',
    ['It pauses the function.', 'Five letters.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the code prints [0, 1, 2].',
    ['def up():', '    for i in range(3):', '        yield i', 'print(list(up()))'],
    'Define the generator first, then collect its values.',
    ['Define before using.', 'print is last.']),
  gr(s(6), 10, 'Tap every true statement.',
    [
      ['A generator makes values one at a time', true],
      ['yield pauses a function and gives a value', true],
      ['next() gets the next value', true],
      ['A generator stores all its values in memory at once', false],
      ['You can use a generator in a for loop', true],
      ['yield and return are the same thing', false],
    ],
    'A generator makes values only when asked, and yield pauses while return ends the function.',
    ['Think about saving memory.', 'yield can give many values.']),
];

module.exports = { lessons, puzzles };
