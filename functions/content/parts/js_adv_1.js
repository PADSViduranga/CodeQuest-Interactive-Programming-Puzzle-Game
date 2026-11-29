const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_adv_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Scope and Closures',
    explanation:
      'Scope decides where a variable can be seen. let and const are visible only inside the block (the curly brackets) where they are made, while var leaks out of blocks. A variable made inside a function cannot be used outside it. A closure is an inner function that remembers the variables of the function it was created in, even after that outer function has finished.',
    example: ['function makeCounter() {', '  let n = 0;', '  return () => ++n;', '}', 'const c = makeCounter();', 'c();', 'console.log(c());'],
    output: ['2'],
    tip: 'Each call to makeCounter creates a brand new n.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['let x = 1;', '{', '  let x = 2;', '}', 'console.log(x);'],
    ['1', '2', 'undefined', 'Error'], 0,
    'The inner let x only exists inside the curly brackets, so the outer x is still 1.',
    ['let is block scoped.', 'The second x lives only inside the block.']),
  po(s(1), 2, 'What happens when this code runs?', ['function f() {', '  let secret = 7;', '}', 'f();', 'console.log(secret);'],
    ['It prints 7', 'It prints undefined', 'An error (secret is not defined)', 'It prints null'], 2,
    'secret only exists inside the function, so using it outside is a ReferenceError.',
    ['Variables stay inside their function.', 'Outside, the name does not exist.']),
  po(s(1), 3, 'What does this code print?', ['function makeCounter() {', '  let n = 0;', '  return function () {', '    n = n + 1;', '    return n;', '  };', '}', 'const c = makeCounter();', 'c();', 'console.log(c());'],
    ['1', '2', '0', 'Error'], 1,
    'The inner function remembers n, so the first call makes it 1 and the second makes it 2.',
    ['The closure keeps n alive.', 'c is called twice.']),
  po(s(1), 4, 'What does this code print?', ['function makeAdder(x) {', '  return y => x + y;', '}', 'const add5 = makeAdder(5);', 'console.log(add5(3));'],
    ['3', '5', '8', 'Error'], 2,
    'add5 remembers x = 5, so add5(3) is 5 + 3 = 8.',
    ['The inner function remembers x.', '5 + 3.']),
  po(s(1), 5, 'What does this code print?', ['for (var i = 0; i < 3; i++) {', '}', 'console.log(i);'],
    ['2', '3', 'undefined', 'Error'], 1,
    'var is not block scoped, so i is still there after the loop and it ended at 3.',
    ['var leaks out of the loop.', 'The loop stops when i reaches 3.']),
  fb(s(1), 6, 'Fill the blank so x is only visible inside the block.', ['{', '  ____ x = 1;', '}'],
    ['let', 'var', 'global', 'static'], 0,
    'let is block scoped. var would leak out of the block.',
    ['Pick the block scoped keyword.', 'Three letters.']),
  fb(s(1), 7, 'Fill the blank so each call returns the next number.', ['function counter() {', '  let n = 0;', '  return () => ____ n;', '}'],
    ['++', '--', '**', '=='], 0,
    '++n adds one to n and gives back the new value.',
    ['It should count up.', 'Two plus signs.']),
  ty(s(1), 8, 'Type the keyword that makes a variable visible only inside its block and lets you change it.', ['____ x = 1;'],
    ['let'],
    'let is block scoped and can be reassigned.',
    ['const cannot be reassigned.', 'Three letters.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints 8.',
    ['function makeAdder(x) {', '  return y => x + y;', '}', 'const add5 = makeAdder(5);', 'console.log(add5(3));'],
    'Define makeAdder, create add5, then call it.',
    ['The function comes first.', 'Print comes last.']),
  gr(s(1), 10, 'Tap every true statement.',
    [
      ['let and const are block scoped', true],
      ['A closure remembers variables from where it was created', true],
      ['var is block scoped', false],
      ['A variable declared inside a function is visible outside it', false],
      ['An inner function can use variables of its outer function', true],
      ['const variables can be reassigned', false],
    ],
    'var is not block scoped, function variables stay inside the function and const cannot be reassigned.',
    ['Think about where each variable can be seen.', 'const means constant.']),
];

module.exports = { lessons, puzzles };
