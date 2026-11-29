const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_adv_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Functions Deeper',
    explanation:
      'Parameters can have default values: def hi(name="friend"). You can pass arguments by name: sub(b=1, a=5). A parameter written with a star, like *nums, collects any number of arguments into a tuple. A lambda is a tiny one line function: lambda n: n * 2.',
    example: ['def power(base, exp=2):', '    return base ** exp', 'print(power(3))', 'print(power(2, 3))', 'double = lambda n: n * 2', 'print(double(4))'],
    output: ['9', '8', '8'],
    tip: 'Parameters with a default value must come after the ones without.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['def hi(name="friend"):', '    return "Hi " + name', 'print(hi())'],
    ['Hi', 'Hi friend', 'Hi name', 'Error'], 1,
    'No argument was given, so the default "friend" is used.',
    ['Look at the default value.', 'The call has no argument.']),
  po(s(2), 2, 'What does this code print?', ['def power(base, exp=2):', '    return base ** exp', 'print(power(3))'],
    ['6', '9', '27', 'Error'], 1,
    'exp defaults to 2, so 3 ** 2 = 9.',
    ['exp was not given.', '3 squared.']),
  po(s(2), 3, 'What does this code print?', ['def sub(a, b):', '    return a - b', 'print(sub(b=1, a=5))'],
    ['-4', '4', '6', 'Error'], 1,
    'The names decide which value goes where: a is 5 and b is 1, so 5 - 1 = 4.',
    ['Names beat the order.', 'a is 5.']),
  po(s(2), 4, 'What does this code print?', ['def total(*nums):', '    return sum(nums)', 'print(total(1, 2, 3))'],
    ['3', '6', '(1, 2, 3)', 'Error'], 1,
    '*nums collects 1, 2, 3 into a tuple and sum adds them.',
    ['sum adds all the numbers.', 'The star accepts any number of values.']),
  po(s(2), 5, 'What does this code print?', ['double = lambda n: n * 2', 'print(double(4))'],
    ['4', '8', 'lambda', 'Error'], 1,
    'The lambda doubles whatever it is given, so 4 becomes 8.',
    ['It works like a short function.', 'Double 4.']),
  fb(s(2), 6, 'Fill the blank to give b a default value of 10.', ['def add(a, b____10):', '    return a + b'],
    ['=', '==', ':', '->'], 0,
    'A default value is written with a single =.',
    ['You are setting a value.', 'One symbol.']),
  fb(s(2), 7, 'Fill the blank to make a one line function.', ['square = ____ n: n * n'],
    ['lambda', 'def', 'fn', 'func'], 0,
    'lambda creates a small function in one line.',
    ['It is a Greek letter name.', 'Six letters.']),
  ty(s(2), 8, 'Type the symbol that collects many arguments into one tuple.', ['def f(____nums):', '    return len(nums)'],
    ['*'],
    'A single star before the name collects extra arguments.',
    ['It is the multiply symbol.', 'Just one character.'],
    'Type the symbol'),
  dr(s(2), 9, 'Put the lines in order so the code prints 12.',
    ['def times(a, b=3):', '    return a * b', 'print(times(4))'],
    'Define the function, then call it. b uses its default of 3.',
    ['Define before calling.', '4 * 3.']),
  gr(s(2), 10, 'For def f(a, b=2): return a * b, tap every call that returns 8.',
    [
      ['f(4)', true],
      ['f(2, 4)', true],
      ['f(a=8, b=1)', true],
      ['f(b=4, a=2)', true],
      ['f(2)', false],
      ['f(8)', false],
    ],
    'f(2) gives 4 and f(8) gives 16. The others all multiply to 8.',
    ['Remember b is 2 when not given.', 'Work out each call.']),
];

module.exports = { lessons, puzzles };
