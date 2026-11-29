const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_adv_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Async and Await',
    explanation:
      'async and await make promise code look like normal code. A function marked async always returns a promise. Inside it, await pauses that function until a promise is ready and gives you its value. Other code keeps running while it waits. Use try and catch to handle a rejected promise.',
    example: ['async function f() {', '  const v = await Promise.resolve(3);', '  console.log(v * 2);', '}', 'f();'],
    output: ['6'],
    tip: 'await only works inside an async function.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['async function f() {', '  return 5;', '}', 'f().then(n => console.log(n));'],
    ['5', 'Promise', 'undefined', 'Error'], 0,
    'An async function returns a promise that resolves to 5, and .then prints it.',
    ['The returned promise holds 5.', '.then receives the value.']),
  po(s(3), 2, 'What does this code print?', ['async function f() {', '  const v = await Promise.resolve(3);', '  console.log(v * 2);', '}', 'f();'],
    ['3', '6', 'Promise', 'Error'], 1,
    'await gives the value 3 and then it is doubled.',
    ['await unwraps the promise.', '3 * 2.']),
  po(s(3), 3, 'In what order are the letters printed?', ['async function f() {', '  console.log("a");', '  await null;', '  console.log("b");', '}', 'f();', 'console.log("c");'],
    ['a b c', 'a c b', 'c a b', 'b a c'], 1,
    'f runs until the await and pauses. Then c prints, and b prints after the pause.',
    ['await pauses only the async function.', 'The rest of the program keeps going.']),
  po(s(3), 4, 'What does this code print?', ['async function f() {', '  try {', '    await Promise.reject("bad");', '  } catch (e) {', '    console.log(e);', '  }', '}', 'f();'],
    ['bad', 'An error', 'Nothing', 'undefined'], 0,
    'A rejected awaited promise throws, and the catch block receives the value.',
    ['await turns a rejection into an error.', 'catch gets "bad".']),
  po(s(3), 5, 'What does this code print?', ['async function f() {', '  return 1;', '}', 'console.log(f() instanceof Promise);'],
    ['true', 'false', '1', 'Error'], 0,
    'An async function always returns a promise, even if it returns a plain value.',
    ['The result is not the number 1.', 'It is wrapped in a promise.']),
  fb(s(3), 6, 'Fill the blank to make the function async.', ['____ function load() {', '  return 1;', '}'],
    ['async', 'await', 'promise', 'defer'], 0,
    'The async keyword goes in front of the function.',
    ['It is the word in async and await.', 'Five letters.']),
  fb(s(3), 7, 'Fill the blank to wait for the promise.', ['async function f() {', '  const v = ____ Promise.resolve(7);', '  console.log(v);', '}'],
    ['await', 'wait', 'then', 'pause'], 0,
    'await waits for the promise and gives you its value.',
    ['It is the partner of async.', 'Five letters.']),
  ty(s(3), 8, 'Type the keyword that waits for a promise inside an async function.', ['const v = ____ somePromise;'],
    ['await'],
    'await pauses the async function until the promise is ready.',
    ['It is the partner of async.', 'Five letters.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order so the code prints 6.',
    ['async function f() {', '  const v = await Promise.resolve(3);', '  console.log(v * 2);', '}', 'f();'],
    'Define the async function first, then call it.',
    ['The function must exist first.', 'The call comes last.']),
  gr(s(3), 10, 'Tap every true statement.',
    [
      ['async functions always return a promise', true],
      ['await pauses the async function until the promise settles', true],
      ['try and catch can catch a rejected awaited promise', true],
      ['await works anywhere in normal functions', false],
      ['An async function returns its value directly', false],
      ['await stops the whole program for everyone', false],
    ],
    'await only works inside async functions, the result is a promise and the rest of the program keeps running.',
    ['Think about where await is allowed.', 'Only the async function waits.']),
];

module.exports = { lessons, puzzles };
