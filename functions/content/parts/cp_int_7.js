const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_int_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Data Wrangler',
    explanation:
      'Time to use everything from this level: arrays, vectors, functions, pointers and references, loops and classes. Take it one line at a time and write down the value of each variable.',
    example: ['int x = 5;', 'int* p = &x;', '*p = *p + 1;', 'cout << x << endl;'],
    output: ['6'],
    tip: 'Break a hard question into small steps and work each one out.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['vector<int> v = {3, 1};', 'v.push_back(2);', 'cout << v.size() << endl;'],
    ['2', '3', '6', 'Error'], 1,
    'The vector had 2 items and push_back added a third.',
    ['push_back adds one item.', 'Count after adding.']),
  po(s(7), 2, 'What does this code print?', ['class A {', 'public:', '  int v;', '  A(int x) {', '    v = x;', '  }', '  int dbl() {', '    return v * 2;', '  }', '};', 'A a(4);', 'cout << a.dbl() << endl;'],
    ['4', '8', 'A', 'Error'], 1,
    'The object stores 4 and dbl returns it doubled.',
    ['v is 4.', 'Double it.']),
  po(s(7), 3, 'What does this code print?', ['int x = 5;', 'int* p = &x;', '*p = *p + 1;', 'cout << x << endl;'],
    ['5', '6', 'an address', 'Error'], 1,
    '*p is x, so adding 1 through the pointer makes x equal 6.',
    ['p points to x.', 'The change goes through the pointer.']),
  po(s(7), 4, 'What does this code print?', ['void inc(int& n) {', '  n = n + 1;', '}', 'int a = 1;', 'inc(a);', 'inc(a);', 'cout << a << endl;'],
    ['1', '2', '3', 'Error'], 2,
    'Each call changes the original a, so it goes 1, 2, 3.',
    ['n is a reference.', 'inc is called twice.']),
  po(s(7), 5, 'What does this code print?', ['int total = 0;', 'vector<int> v = {1, 2, 3};', 'for (int n : v) {', '  total = total + n;', '}', 'cout << total << endl;'],
    ['3', '6', '123', 'Error'], 1,
    '1 + 2 + 3 = 6.',
    ['n is each item in turn.', 'Add them up.']),
  fb(s(7), 6, 'Fill the blank so the function gives back the bigger number.', ['int bigger(int a, int b) {', '  if (a > b) {', '    ____ a;', '  }', '  return b;', '}'],
    ['return', 'print', 'break', 'continue'], 0,
    'return sends a back when it is bigger. Otherwise the last line returns b.',
    ['The function must give a value back.', 'Six letters.']),
  fb(s(7), 7, 'Fill the blank so the function changes the original variable.', ['void inc(int____ n) {', '  n = n + 1;', '}'],
    ['&', '*', '#', '@'], 0,
    'The & after the type makes n a reference to the original.',
    ['It is the ampersand.', 'One character.']),
  ty(s(7), 8, 'Type what the code prints.', ['int a[2] = {2, 3};', 'cout << a[0] * a[1] << endl;'],
    ['6'],
    '2 * 3 = 6.',
    ['Read both items.', 'Multiply them.'],
    'Type the answer'),
  dr(s(7), 9, 'Put the lines in order so the code prints 9.',
    ['int square(int n) {', '  return n * n;', '}', 'cout << square(3) << endl;'],
    'Define the function first, then call it.',
    ['A function must exist before you call it.', 'The call comes last.']),
  gr(s(7), 10, 'Tap every line that is correct C++.',
    [
      ['vector<int> v = {1, 2, 3};', true],
      ['int* p = &x;', true],
      ['void inc(int& n) {', true],
      ['vector<int> v = [1, 2, 3];', false],
      ['int p* = &x;', false],
      ['void inc(int& n {', false],
    ],
    'Vectors use curly brackets, the star goes after the type, and the function header needs a closing bracket.',
    ['Check the brackets.', 'The star belongs after the type.']),
];

module.exports = { lessons, puzzles };
