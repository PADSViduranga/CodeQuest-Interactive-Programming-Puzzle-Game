const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_int_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Pointers and References',
    explanation:
      'A pointer stores the memory address of another variable. &x gives the address of x, int* p = &x; makes a pointer to it and *p reads or changes the value it points to. A reference is another name for the same variable: int& r = x; Using a reference as a parameter, like void inc(int& n), lets the function change the original. A normal parameter only gets a copy.',
    example: ['int x = 5;', 'int* p = &x;', '*p = 9;', 'cout << x << endl;'],
    output: ['9'],
    tip: '* means "the value at" and & means "the address of".',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['int x = 5;', 'int* p = &x;', 'cout << *p << endl;'],
    ['5', 'x', 'an address', 'Error'], 0,
    '*p reads the value that p points to, which is 5.',
    ['The star reads the value.', 'p points to x.']),
  po(s(4), 2, 'What does this code print?', ['int x = 5;', 'int* p = &x;', '*p = 9;', 'cout << x << endl;'],
    ['5', '9', 'an address', 'Error'], 1,
    'Changing *p changes x, because p points to x.',
    ['p points to x.', 'Writing through the pointer changes x.']),
  po(s(4), 3, 'What does this code print?', ['int x = 1;', 'int& r = x;', 'r = 7;', 'cout << x << endl;'],
    ['1', '7', '8', 'Error'], 1,
    'r is another name for x, so changing r changes x.',
    ['A reference is the same variable.', 'Both names share one value.']),
  po(s(4), 4, 'What does this code print?', ['void inc(int& n) {', '  n = n + 1;', '}', 'int a = 1;', 'inc(a);', 'cout << a << endl;'],
    ['1', '2', '3', 'Error'], 1,
    'n is a reference to a, so the function changes the original.',
    ['The & makes it a reference.', 'The original is changed.']),
  po(s(4), 5, 'What does this code print?', ['void inc(int n) {', '  n = n + 1;', '}', 'int a = 1;', 'inc(a);', 'cout << a << endl;'],
    ['1', '2', '3', 'Error'], 0,
    'n is only a copy of a, so the original does not change.',
    ['There is no & here.', 'The function works on a copy.']),
  fb(s(4), 6, 'Fill the blank to read the value the pointer points to.', ['int x = 5;', 'int* p = &x;', 'cout << ____p << endl;'],
    ['*', '&', '#', '@'], 0,
    'The star in front of a pointer reads the value it points to.',
    ['It is also the multiply symbol.', 'One character.']),
  fb(s(4), 7, 'Fill the blank to get the address of x.', ['int x = 5;', 'int* p = ____x;'],
    ['&', '*', '#', '@'], 0,
    '& gives the address of a variable.',
    ['It means address of.', 'One character.']),
  ty(s(4), 8, 'Type the symbol that makes a parameter a reference.', ['void inc(int____ n) {', '  n = n + 1;', '}'],
    ['&'],
    'The & after the type makes n a reference to the original variable.',
    ['It is the ampersand.', 'One character.'],
    'Type the symbol'),
  dr(s(4), 9, 'Put the lines in order so the code prints 9.',
    ['int x = 5;', 'int* p = &x;', '*p = 9;', 'cout << x << endl;'],
    'Create x, point at it, change it through the pointer, then print.',
    ['x must exist before the pointer.', 'Print comes last.']),
  gr(s(4), 10, 'Tap every true statement.',
    [
      ['& gives the address of a variable', true],
      ['*p reads the value a pointer points to', true],
      ['A reference is another name for a variable', true],
      ['A pointer cannot point to anything', false],
      ['Passing by value changes the original', false],
      ['Passing by reference can change the original', true],
    ],
    'Pointers can point to variables, and only passing by reference changes the original.',
    ['A pointer holds an address.', 'By value means a copy.']),
];

module.exports = { lessons, puzzles };
