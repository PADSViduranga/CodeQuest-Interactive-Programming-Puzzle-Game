const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_adv_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Promises',
    explanation:
      'A promise stands for a value that will arrive later. It ends either resolved (success) or rejected (failure). .then() runs when it succeeds, .catch() runs when it fails and .finally() runs either way. Each .then() returns a new promise so you can chain them. Code inside .then() runs after the normal lines below it have finished.',
    example: ['Promise.resolve(2)', '  .then(n => n * 2)', '  .then(n => console.log(n));', 'console.log("first");'],
    output: ['first', '4'],
    tip: 'Normal lines run first, then the promise callbacks run.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['Promise.resolve(5).then(n => console.log(n * 2));'],
    ['5', '10', 'Promise', 'Error'], 1,
    'The promise holds 5 and .then prints 5 * 2.',
    ['n is the value inside the promise.', 'Double it.']),
  po(s(2), 2, 'What do these lines print, in order?', ['Promise.resolve("a").then(v => console.log(v));', 'console.log("b");'],
    ['a then b', 'b then a', 'a only', 'Error'], 1,
    'The normal line runs first. The .then callback runs afterwards.',
    ['Callbacks wait until the normal code is done.', 'b is printed by a normal line.']),
  po(s(2), 3, 'What does this code print?', ['Promise.reject("oops").catch(e => console.log(e));'],
    ['oops', 'An error', 'Nothing', 'undefined'], 0,
    '.catch receives the rejection value, which is "oops".',
    ['The promise is rejected.', 'e is the rejection value.']),
  po(s(2), 4, 'What does this code print?', ['Promise.resolve(1)', '  .then(n => n + 1)', '  .then(n => console.log(n));'],
    ['1', '2', '3', 'undefined'], 1,
    'The first .then returns 2 and the second .then receives that 2.',
    ['Each then passes its result on.', '1 + 1.']),
  po(s(2), 5, 'What does this code print?', ['Promise.resolve("x").finally(() => console.log("done"));'],
    ['x', 'done', 'Nothing', 'Error'], 1,
    '.finally runs after the promise settles, whether it succeeded or failed.',
    ['finally always runs.', 'It does not receive the value.']),
  fb(s(2), 6, 'Fill the blank to run code when the promise succeeds.', ['Promise.resolve(1).____(n => console.log(n));'],
    ['then', 'catch', 'when', 'on'], 0,
    '.then runs when the promise is resolved.',
    ['It is the success handler.', 'Four letters.']),
  fb(s(2), 7, 'Fill the blank to handle a rejected promise.', ['Promise.reject("bad").____(e => console.log(e));'],
    ['catch', 'then', 'finally', 'error'], 0,
    '.catch handles a rejected promise.',
    ['It is the error handler.', 'Five letters.']),
  ty(s(2), 8, 'Type the method that runs whether the promise succeeds or fails.', ['Promise.resolve(1).____(() => console.log("end"));'],
    ['finally'],
    '.finally always runs once the promise has settled.',
    ['It runs at the very end.', 'Seven letters.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 4.',
    ['Promise.resolve(2)', '  .then(n => n * 2)', '  .then(n => console.log(n));'],
    'Start with the promise, double the value, then print it.',
    ['The promise starts the chain.', 'Print is the last step.']),
  gr(s(2), 10, 'Tap every true statement.',
    [
      ['A promise can be resolved or rejected', true],
      ['.then runs when a promise is resolved', true],
      ['.catch handles errors', true],
      ['A promise always blocks the program until it finishes', false],
      ['.then returns a new promise', true],
      ['.finally only runs on success', false],
    ],
    'Promises do not block the program and .finally runs on both success and failure.',
    ['Promises work in the background.', 'finally runs either way.']),
];

module.exports = { lessons, puzzles };
