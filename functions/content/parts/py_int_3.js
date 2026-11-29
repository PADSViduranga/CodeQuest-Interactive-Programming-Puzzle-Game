const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_int_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Functions',
    explanation:
      'A function is a named block of code you can reuse. Start with def, give it a name and parameters in brackets, end the line with a colon and indent the body. return sends a value back to the caller. A function without return gives back None.',
    example: ['def add(a, b):', '    return a + b', 'print(add(2, 3))'],
    output: ['5'],
    tip: 'Defining a function does nothing until you call it.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['def add(a, b):', '    return a + b', 'print(add(2, 3))'],
    ['23', '5', 'a + b', 'Error'], 1,
    'add(2, 3) returns 2 + 3, which is 5.',
    ['a is 2 and b is 3.', 'return sends back the sum.']),
  po(s(3), 2, 'What does this code print?', ['def hi():', '    print("Hi")', 'hi()', 'hi()'],
    ['Hi, once', 'Hi twice, on two lines', 'Nothing', 'Error'], 1,
    'The function is called two times, so it prints Hi two times.',
    ['Each call runs the body.', 'It is called twice.']),
  po(s(3), 3, 'What does this code print?', ['def double(n):', '    return n * 2', 'print(double(double(2)))'],
    ['4', '8', '6', 'Error'], 1,
    'double(2) is 4 and double(4) is 8.',
    ['Work from the inside out.', 'The inner call comes first.']),
  po(s(3), 4, 'What does this code print?', ['def greet(name):', '    return "Hi " + name', 'print(greet("Sam"))'],
    ['Hi name', 'Hi Sam', 'HiSam', 'Error'], 1,
    'name holds "Sam", so the function returns Hi Sam.',
    ['name is the parameter.', 'The argument is "Sam".']),
  po(s(3), 5, 'What do the two lines of output look like?', ['def show(n):', '    print(n)', 'r = show(4)', 'print(r)'],
    ['4 then 4', '4 then None', 'None only', 'Error'], 1,
    'show prints 4 but has no return, so r is None.',
    ['Does show return anything?', 'No return means None.']),
  fb(s(3), 6, 'Fill the blank to define a function.', ['____ square(n):', '    return n * n'],
    ['def', 'function', 'fun', 'define'], 0,
    'Python uses def to define a function.',
    ['It is a three letter keyword.', 'Short for define.']),
  fb(s(3), 7, 'Fill the blank so the function gives back a value.', ['def triple(n):', '    ____ n * 3'],
    ['return', 'send', 'give', 'output'], 0,
    'return sends the result back to the caller.',
    ['It is a keyword.', 'Six letters.']),
  ty(s(3), 8, 'Type the keyword that starts a function.', ['____ hello():', '    print("Hi")'],
    ['def'],
    'Every function definition starts with def.',
    ['Three letters.', 'Short for define.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order so the code prints 10.',
    ['def double(n):', '    return n * 2', 'print(double(5))'],
    'Define the function first, then call it.',
    ['A function must exist before you call it.', 'The call comes last.']),
  gr(s(3), 10, 'Tap every correct function definition line.',
    [
      ['def f(x):', true],
      ['def f(x)', false],
      ['function f(x):', false],
      ['def f():', true],
      ['def f x:', false],
      ['def f(a, b):', true],
    ],
    'A definition needs def, brackets and a colon.',
    ['Look for the colon.', 'Python uses def, not function.']),
];

module.exports = { lessons, puzzles };
