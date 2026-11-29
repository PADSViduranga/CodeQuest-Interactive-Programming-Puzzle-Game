const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_int_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Methods',
    explanation:
      'A method is a named block of code you can reuse. Its header shows the return type, the name and the parameters: static int add(int a, int b). return sends a value back. If the method gives nothing back, its return type is void. Defining a method does nothing until you call it.',
    example: ['static int add(int a, int b) {', '  return a + b;', '}', 'System.out.println(add(2, 3));'],
    output: ['5'],
    tip: 'The return type must match the value you return.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['static int add(int a, int b) {', '  return a + b;', '}', 'System.out.println(add(2, 3));'],
    ['23', '5', 'a + b', 'Error'], 1,
    'add(2, 3) returns 2 + 3, which is 5.',
    ['a is 2 and b is 3.', 'return sends back the sum.']),
  po(s(3), 2, 'What does this code print?', ['static void hi() {', '  System.out.println("Hi");', '}', 'hi();', 'hi();'],
    ['Hi, once', 'Hi twice, on two lines', 'Nothing', 'Error'], 1,
    'The method is called two times, so it prints Hi two times.',
    ['Each call runs the body.', 'It is called twice.']),
  po(s(3), 3, 'What does this code print?', ['static int dbl(int n) {', '  return n * 2;', '}', 'System.out.println(dbl(dbl(2)));'],
    ['4', '8', '6', 'Error'], 1,
    'dbl(2) is 4 and dbl(4) is 8.',
    ['Work from the inside out.', 'The inner call comes first.']),
  po(s(3), 4, 'What does this code print?', ['static String greet(String name) {', '  return "Hi " + name;', '}', 'System.out.println(greet("Sam"));'],
    ['Hi name', 'Hi Sam', 'HiSam', 'Error'], 1,
    'name holds "Sam", so the method returns Hi Sam.',
    ['name is the parameter.', 'The argument is "Sam".']),
  po(s(3), 5, 'What does this code print?', ['static int sq(int n) {', '  return n * n;', '}', 'int r = sq(4);', 'System.out.println(r + 1);'],
    ['16', '17', '5', 'Error'], 1,
    'sq(4) is 16 and then 1 is added.',
    ['Work out sq(4) first.', '16 + 1.']),
  fb(s(3), 6, 'Fill the blank for a method that returns nothing.', ['static ____ hello() {', '  System.out.println("Hi");', '}'],
    ['void', 'null', 'none', 'empty'], 0,
    'void means the method gives nothing back.',
    ['It means empty.', 'Four letters.']),
  fb(s(3), 7, 'Fill the blank so the method gives back a value.', ['static int triple(int n) {', '  ____ n * 3;', '}'],
    ['return', 'send', 'give', 'output'], 0,
    'return sends the result back to the caller.',
    ['It is a keyword.', 'Six letters.']),
  ty(s(3), 8, 'Type the return type of a method that returns a whole number.', ['static ____ five() {', '  return 5;', '}'],
    ['int'],
    'int is the type for whole numbers.',
    ['Three letters.', 'The same as the variable type.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order so the code prints 10.',
    ['static int dbl(int n) {', '  return n * 2;', '}', 'System.out.println(dbl(5));'],
    'Define the method first, then call it.',
    ['A method must exist before you call it.', 'The call comes last.']),
  gr(s(3), 10, 'Tap every correct method header.',
    [
      ['static int add(int a, int b)', true],
      ['static void hi()', true],
      ['static String name()', true],
      ['static add(int a, int b)', false],
      ['int static add()', false],
      ['static void hi(a)', false],
    ],
    'A header needs a return type, and every parameter needs a type.',
    ['Look for a missing type.', 'static comes first.']),
];

module.exports = { lessons, puzzles };
