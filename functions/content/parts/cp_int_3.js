const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_int_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Functions',
    explanation:
      'A function is a named block of code you can reuse. Its header shows the return type, the name and the parameters: int add(int a, int b). return sends a value back. If it gives nothing back, the type is void. A parameter can have a default value: int mul(int a, int b = 2). Defining a function does nothing until you call it.',
    example: ['int add(int a, int b) {', '  return a + b;', '}', 'cout << add(2, 3) << endl;'],
    output: ['5'],
    tip: 'A function must be defined before the line that calls it.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['int add(int a, int b) {', '  return a + b;', '}', 'cout << add(2, 3) << endl;'],
    ['23', '5', 'a + b', 'Error'], 1,
    'add(2, 3) returns 2 + 3, which is 5.',
    ['a is 2 and b is 3.', 'return sends back the sum.']),
  po(s(3), 2, 'What does this code print?', ['void hi() {', '  cout << "Hi" << endl;', '}', 'hi();', 'hi();'],
    ['Hi, once', 'Hi twice, on two lines', 'Nothing', 'Error'], 1,
    'The function is called two times, so it prints Hi two times.',
    ['Each call runs the body.', 'It is called twice.']),
  po(s(3), 3, 'What does this code print?', ['int dbl(int n) {', '  return n * 2;', '}', 'cout << dbl(dbl(2)) << endl;'],
    ['4', '8', '6', 'Error'], 1,
    'dbl(2) is 4 and dbl(4) is 8.',
    ['Work from the inside out.', 'The inner call comes first.']),
  po(s(3), 4, 'What does this code print?', ['string greet(string name) {', '  return "Hi " + name;', '}', 'cout << greet("Sam") << endl;'],
    ['Hi name', 'Hi Sam', 'HiSam', 'Error'], 1,
    'name holds "Sam", so the function returns Hi Sam.',
    ['name is the parameter.', 'The argument is "Sam".']),
  po(s(3), 5, 'What does this code print?', ['int mul(int a, int b = 2) {', '  return a * b;', '}', 'cout << mul(5) << endl;'],
    ['5', '7', '10', 'Error'], 2,
    'b was not given, so it uses the default 2, and 5 * 2 is 10.',
    ['Look at the default value.', 'The call has only one argument.']),
  fb(s(3), 6, 'Fill the blank for a function that returns nothing.', ['____ hello() {', '  cout << "Hi" << endl;', '}'],
    ['void', 'null', 'none', 'empty'], 0,
    'void means the function gives nothing back.',
    ['It means empty.', 'Four letters.']),
  fb(s(3), 7, 'Fill the blank so the function gives back a value.', ['int triple(int n) {', '  ____ n * 3;', '}'],
    ['return', 'send', 'give', 'output'], 0,
    'return sends the result back to the caller.',
    ['It is a keyword.', 'Six letters.']),
  ty(s(3), 8, 'Type the return type of a function that returns a whole number.', ['____ five() {', '  return 5;', '}'],
    ['int'],
    'int is the type for whole numbers.',
    ['Three letters.', 'The same as the variable type.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order so the code prints 10.',
    ['int dbl(int n) {', '  return n * 2;', '}', 'cout << dbl(5) << endl;'],
    'Define the function first, then call it.',
    ['A function must exist before you call it.', 'The call comes last.']),
  gr(s(3), 10, 'Tap every correct function header.',
    [
      ['int add(int a, int b)', true],
      ['void hi()', true],
      ['string name()', true],
      ['add(int a, int b)', false],
      ['int add(a, b)', false],
      ['int add(int a; int b)', false],
    ],
    'A header needs a return type, every parameter needs a type, and parameters are separated by commas.',
    ['Look for a missing type.', 'Parameters use commas.']),
];

module.exports = { lessons, puzzles };
