const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_int_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Functions',
    explanation:
      'A function is a named block of code. It has a return type, a name and parameters, and it hands back a value with return. void means it returns nothing. An arrow function uses => for a single expression: int sq(int n) => n * n;. Named parameters go inside curly braces and can have defaults, like void hi({String name = "you"}).',
    example: ['int add(int a, int b) {', '  return a + b;', '}', 'int sq(int n) => n * n;', 'print(add(2, 3));', 'print(sq(4));'],
    output: ['5', '16'],
    tip: 'Calling a function by name with brackets runs it.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['int add(int a, int b) {', '  return a + b;', '}', 'print(add(2, 3));'],
    ['23', '5', 'add', 'Error'], 1,
    'add(2, 3) returns 2 + 3, which is 5.',
    ['return gives the value back.', 'Add the two numbers.']),
  po(s(3), 2, 'What does this code print?', ['void greet() {', '  print("Hi");', '}', 'greet();', 'greet();'],
    ['Hi', 'Hi twice on separate lines', 'Nothing', 'Error'], 1,
    'The function runs each time it is called, and it is called twice.',
    ['Count the calls.', 'Each call runs the body.']),
  po(s(3), 3, 'What does this code print?', ['int sq(int n) => n * n;', 'print(sq(4));'],
    ['8', '16', '44', 'Error'], 1,
    'The arrow function returns n * n, so sq(4) is 16.',
    ['=> returns the expression.', '4 times 4.']),
  po(s(3), 4, 'What does this code print?', ['void hi({String name = "you"}) {', '  print("Hi $name");', '}', 'hi();'],
    ['Hi name', 'Hi you', 'Hi', 'Error'], 1,
    'No name was given, so the default "you" is used.',
    ['Look at the default value.', 'Nothing was passed in.']),
  po(s(3), 5, 'What does this code print?', ['void hi({String name = "you"}) {', '  print("Hi $name");', '}', 'hi(name: "Sam");'],
    ['Hi you', 'Hi Sam', 'Hi name', 'Error'], 1,
    'The named argument name: "Sam" replaces the default.',
    ['A named argument overrides the default.', 'Use the name given in the call.']),
  fb(s(3), 6, 'Fill the blank so the function says it gives back a whole number.', ['____ add(int a, int b) {', '  return a + b;', '}'],
    ['int', 'void', 'String', 'bool'], 0,
    'It returns a + b, which is an int, so the return type is int.',
    ['What kind of value is returned?', 'Three letters.']),
  fb(s(3), 7, 'Fill the blank to make an arrow function.', ['int twice(int n) ____ n * 2;'],
    ['=>', '->', '=', ':'], 0,
    '=> is the arrow that returns a single expression.',
    ['It looks like an arrow.', 'An equals sign and a greater than sign.']),
  ty(s(3), 8, 'Type the keyword that sends a value back from a function.', ['int five() {', '  ____ 5;', '}'],
    ['return'],
    'return hands a value back to the caller.',
    ['It starts with r.', 'Six letters.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order to define and use a function that prints 6.',
    ['int triple(int n) {', '  return n * 3;', '}', 'print(triple(2));'],
    'Define the function first, then call it.',
    ['The function must exist before it is called.', 'The call is last.']),
  gr(s(3), 10, 'Tap every valid function definition.',
    [
      ['int add(int a, int b) { return a + b; }', true],
      ['void hello() { print("Hi"); }', true],
      ['int sq(int n) => n * n;', true],
      ['int bad(int n) => ;', false],
      ['void 5hi() { }', false],
      ['String name() { return "Sam"; }', true],
    ],
    'An arrow needs an expression after it, and a function name cannot start with a digit.',
    ['Does the arrow have an expression?', 'Check the function names.']),
];

module.exports = { lessons, puzzles };
