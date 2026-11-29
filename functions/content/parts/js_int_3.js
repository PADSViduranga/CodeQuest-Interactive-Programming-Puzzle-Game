const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_int_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Functions',
    explanation:
      'A function is a named block of code you can reuse. Write function name(parameters) { ... } and send a value back with return. An arrow function is a shorter way: const add = (a, b) => a + b. Parameters can have defaults: function greet(name = "friend"). A function without return gives back undefined.',
    example: ['function add(a, b) {', '  return a + b;', '}', 'const double = (n) => n * 2;', 'console.log(add(2, 3));', 'console.log(double(4));'],
    output: ['5', '8'],
    tip: 'Defining a function does nothing until you call it.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['function add(a, b) {', '  return a + b;', '}', 'console.log(add(2, 3));'],
    ['23', '5', 'a + b', 'Error'], 1,
    'add(2, 3) returns 2 + 3, which is 5.',
    ['a is 2 and b is 3.', 'return sends back the sum.']),
  po(s(3), 2, 'What does this code print?', ['function hi() {', '  console.log("Hi");', '}', 'hi();', 'hi();'],
    ['Hi, once', 'Hi twice, on two lines', 'Nothing', 'Error'], 1,
    'The function is called two times, so it prints Hi two times.',
    ['Each call runs the body.', 'It is called twice.']),
  po(s(3), 3, 'What does this code print?', ['const double = n => n * 2;', 'console.log(double(double(2)));'],
    ['4', '8', '6', 'Error'], 1,
    'double(2) is 4 and double(4) is 8.',
    ['Work from the inside out.', 'The inner call comes first.']),
  po(s(3), 4, 'What does this code print?', ['function greet(name = "friend") {', '  return "Hi " + name;', '}', 'console.log(greet());'],
    ['Hi', 'Hi friend', 'Hi name', 'Error'], 1,
    'No argument was given, so the default "friend" is used.',
    ['Look at the default value.', 'The call has no argument.']),
  po(s(3), 5, 'What do the two lines of output look like?', ['function show(n) {', '  console.log(n);', '}', 'let r = show(4);', 'console.log(r);'],
    ['4 then 4', '4 then undefined', 'undefined only', 'Error'], 1,
    'show prints 4 but has no return, so r is undefined.',
    ['Does show return anything?', 'No return means undefined.']),
  fb(s(3), 6, 'Fill the blank to define a function.', ['____ square(n) {', '  return n * n;', '}'],
    ['function', 'def', 'func', 'fun'], 0,
    'JavaScript uses the word function.',
    ['It is a full word.', 'Eight letters.']),
  fb(s(3), 7, 'Fill the blank so the function gives back a value.', ['function triple(n) {', '  ____ n * 3;', '}'],
    ['return', 'send', 'give', 'output'], 0,
    'return sends the result back to the caller.',
    ['It is a keyword.', 'Six letters.']),
  ty(s(3), 8, 'Type the keyword that starts a function.', ['____ hello() {', '  console.log("Hi");', '}'],
    ['function'],
    'Every function declaration starts with function.',
    ['Eight letters.', 'It names what you are making.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order so the code prints 10.',
    ['function double(n) {', '  return n * 2;', '}', 'console.log(double(5));'],
    'Define the function first, then call it.',
    ['A function must exist before you call it.', 'The call comes last.']),
  gr(s(3), 10, 'Tap every correct way to write a function.',
    [
      ['function f(x) { return x; }', true],
      ['const f = (x) => x;', true],
      ['const f = x => x * 2;', true],
      ['def f(x):', false],
      ['function f x { }', false],
      ['const f = (x) -> x;', false],
    ],
    'JavaScript uses function or the arrow =>. def and -> belong to other languages.',
    ['Arrow functions use =>.', 'Brackets go around the parameters.']),
];

module.exports = { lessons, puzzles };
