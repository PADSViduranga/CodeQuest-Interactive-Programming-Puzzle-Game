const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_adv_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Python Master',
    explanation:
      'The final boss uses everything from this level: comprehensions, functions, classes, errors, modules and generators. Read slowly, trace each variable and take the questions one step at a time.',
    example: ['class A:', '    def __init__(self, v):', '        self.v = v', 'print(sum(A(n).v for n in range(4)))'],
    output: ['6'],
    tip: 'Break each question into small steps and work out the inside parts first.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['print([n for n in range(5) if n > 2])'],
    ['[3, 4]', '[2, 3, 4]', '[0, 1, 2]', 'Error'], 0,
    'Only 3 and 4 are bigger than 2.',
    ['range(5) is 0 to 4.', 'Keep only n > 2.']),
  po(s(7), 2, 'What does this code print?', ['class A:', '    def __init__(self, v):', '        self.v = v', '    def dbl(self):', '        return self.v * 2', 'print(A(4).dbl())'],
    ['4', '8', 'A', 'Error'], 1,
    'The object stores 4 and dbl returns it doubled.',
    ['self.v is 4.', 'Double it.']),
  po(s(7), 3, 'What does this code print?', ['try:', '    print({"a": 1}["b"])', 'except KeyError:', '    print("missing")'],
    ['1', 'missing', 'A crash', 'None'], 1,
    'The key b does not exist, so KeyError is caught.',
    ['Is b a key?', 'The except part runs.']),
  po(s(7), 4, 'What does this code print?', ['f = lambda a, b=1: a + b', 'print(f(2))'],
    ['2', '3', '1', 'Error'], 1,
    'b uses its default 1, so 2 + 1 = 3.',
    ['b was not given.', 'Add the default.']),
  po(s(7), 5, 'What does this code print?', ['def g():', '    yield 1', '    yield 2', '    yield 3', 'print(sum(g()))'],
    ['3', '6', '123', 'Error'], 1,
    'The generator gives 1, 2 and 3 and sum adds them.',
    ['sum adds every value.', '1 + 2 + 3.']),
  fb(s(7), 6, 'Fill the blank so the function takes any number of arguments.', ['def show(____items):', '    return len(items)'],
    ['*', '&', '#', '@'], 0,
    'A star collects extra arguments into a tuple.',
    ['It is the multiply symbol.', 'One character.']),
  fb(s(7), 7, 'Fill the blank to run code even if an error happens.', ['try:', '    risky()', '____:', '    print("cleanup")'],
    ['finally', 'always', 'end', 'done'], 0,
    'finally runs no matter what.',
    ['It always runs.', 'Seven letters.']),
  ty(s(7), 8, 'Type what the code prints.', ['print(len({n % 3 for n in range(9)}))'],
    ['3'],
    'n % 3 gives only 0, 1 and 2, and a set keeps each once, so the length is 3.',
    ['A set removes duplicates.', 'Remainders of 3 are 0, 1 and 2.'],
    'Type the answer'),
  dr(s(7), 9, 'Put the lines in order so the code prints 4.',
    ['class Box:', '    def __init__(self, n):', '        self.n = n', 'print(Box(4).n)'],
    'Define the class first, then make an object and print its value.',
    ['The class comes first.', 'Print last.']),
  gr(s(7), 10, 'Tap every line that is correct Python.',
    [
      ['[n * 2 for n in nums]', true],
      ['lambda n: n + 1', true],
      ['with open("a.txt") as f:', true],
      ['class Dog', false],
      ['try', false],
      ['def f(*args', false],
    ],
    'The last three are missing a colon or a closing bracket.',
    ['Look for missing colons.', 'Check the brackets.']),
];

module.exports = { lessons, puzzles };
