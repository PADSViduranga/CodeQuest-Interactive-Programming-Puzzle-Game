const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_adv_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: JavaScript Master',
    explanation:
      'The final boss uses everything from this level: closures, promises, async and await, classes, JSON and error handling. Read slowly, trace each variable and take the questions one step at a time.',
    example: ['class A {', '  constructor(v) {', '    this.v = v;', '  }', '}', 'console.log([1, 2, 3].map(n => new A(n).v));'],
    output: ['[ 1, 2, 3 ]'],
    tip: 'Break each question into small steps and work out the inside parts first.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['console.log([1, 2, 3].map(n => n * 2).filter(n => n > 2));'],
    ['[ 4, 6 ]', '[ 2, 4, 6 ]', '[ 3 ]', 'Error'], 0,
    'map gives 2, 4, 6 and filter keeps the ones above 2.',
    ['Do the map first.', 'Then keep only the big ones.']),
  po(s(7), 2, 'What does this code print?', ['class A {', '  constructor(v) {', '    this.v = v;', '  }', '  dbl() {', '    return this.v * 2;', '  }', '}', 'console.log(new A(4).dbl());'],
    ['4', '8', 'A', 'Error'], 1,
    'The object stores 4 and dbl returns it doubled.',
    ['this.v is 4.', 'Double it.']),
  po(s(7), 3, 'What does this code print?', ['try {', '  JSON.parse("{");', '} catch (e) {', '  console.log("bad json");', '}'],
    ['bad json', 'Nothing', 'An error crash', '{'], 0,
    'The text is not valid JSON, so catch runs.',
    ['"{" is not valid JSON.', 'The catch block runs.']),
  po(s(7), 4, 'What does this code print?', ['function makeAdder(x) {', '  return y => x + y;', '}', 'console.log(makeAdder(2)(3));'],
    ['2', '3', '5', 'Error'], 2,
    'makeAdder(2) returns a function that remembers x = 2, and calling it with 3 gives 5.',
    ['Two calls in a row.', 'The closure remembers x.']),
  po(s(7), 5, 'What do these lines print, in order?', ['Promise.resolve("a").then(v => console.log(v));', 'console.log("b");'],
    ['a then b', 'b then a', 'a only', 'Error'], 1,
    'The normal line runs first and the .then callback runs afterwards.',
    ['Callbacks wait for the normal code.', 'b is printed by a normal line.']),
  fb(s(7), 6, 'Fill the blank to wait for the promise.', ['async function f() {', '  const v = ____ Promise.resolve(2);', '  console.log(v);', '}'],
    ['await', 'async', 'then', 'wait'], 0,
    'await waits for the promise and gives its value.',
    ['It is used inside async functions.', 'Five letters.']),
  fb(s(7), 7, 'Fill the blank so class B inherits from A.', ['class B ____ A {', '}'],
    ['extends', 'inherits', 'from', 'is'], 0,
    'extends makes one class inherit from another.',
    ['It is a keyword.', 'Seven letters.']),
  ty(s(7), 8, 'Type what the code prints.', ['console.log(JSON.parse(\'{"a":2,"b":3}\').a * 3);'],
    ['6'],
    'a is 2 and 2 * 3 = 6.',
    ['Read the value of a.', 'Multiply it by 3.'],
    'Type the answer'),
  dr(s(7), 9, 'Put the lines in order so the code prints 6.',
    ['async function f() {', '  const v = await Promise.resolve(3);', '  console.log(v * 2);', '}', 'f();'],
    'Define the async function first, then call it.',
    ['The function must exist first.', 'The call comes last.']),
  gr(s(7), 10, 'Tap every line that is correct JavaScript.',
    [
      ['const f = async () => 1;', true],
      ['class Dog extends Animal {}', true],
      ['try { run(); } catch (e) {}', true],
      ['class Dog extends {}', false],
      ['function async f() {}', false],
      ['try { run(); }', false],
    ],
    'extends needs a class name, async goes before function and try needs a catch or a finally.',
    ['Look for something missing.', 'try cannot stand alone.']),
];

module.exports = { lessons, puzzles };
