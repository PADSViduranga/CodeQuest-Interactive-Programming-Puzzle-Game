const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_adv_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Streams',
    explanation:
      'A Future gives one value later, a Stream gives many values over time. listen() runs a function for each event. Inside an async function, await for loops over a stream. A function marked async* returns a Stream and sends values with yield. A function marked sync* returns an Iterable and also uses yield. Streams can be changed with map() and where() just like lists.',
    example: ['Stream<int> count() async* {', '  yield 1;', '  yield 2;', '}', 'await for (var x in count()) {', '  print(x);', '}'],
    output: ['1', '2'],
    tip: 'async* gives a Stream, sync* gives an Iterable.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['Stream.fromIterable([1, 2, 3]).listen(print);'],
    ['[1, 2, 3]', '1 then 2 then 3 on separate lines', '3', 'Nothing'], 1,
    'listen calls print once for each event in the stream.',
    ['One call per event.', 'Each print starts a new line.']),
  po(s(4), 2, 'What does this code print?', ['Future<void> main() async {', '  await for (var x in Stream.fromIterable([1, 2])) {', '    print(x * 2);', '  }', '}'],
    ['1 2', '2 4', '4', '[2, 4]'], 1,
    'await for takes each event in turn and prints it doubled.',
    ['Each event is doubled.', '1 * 2 and 2 * 2.']),
  po(s(4), 3, 'What does this code print?', ['Stream<int> count() async* {', '  yield 1;', '  yield 2;', '}', 'Future<void> main() async {', '  await for (var x in count()) {', '    print(x);', '  }', '}'],
    ['1 then 2', '2', '12', 'Error'], 0,
    'Each yield sends a value, and await for prints each one on its own line.',
    ['yield sends one event.', 'There are two yields.']),
  po(s(4), 4, 'What does this code print?', ['Iterable<int> g() sync* {', '  yield 1;', '  yield 2;', '}', 'print(g().toList());'],
    ['[1, 2]', '1 2', '(1, 2)', 'Error'], 0,
    'sync* makes an Iterable, and toList() collects the yielded values into [1, 2].',
    ['yield adds a value.', 'toList gives a list.']),
  po(s(4), 5, 'What does this code print?', ['Future<void> main() async {', '  print(await Stream.fromIterable([1, 2, 3]).map((x) => x * x).toList());', '}'],
    ['[1, 2, 3]', '[1, 4, 9]', '[2, 4, 6]', 'Error'], 1,
    'map squares each event, and toList gathers them into [1, 4, 9].',
    ['Square each number.', 'The stream turns into a list.']),
  fb(s(4), 6, 'Fill the blank so the function returns a Stream.', ['Stream<int> count() ____* {', '  yield 1;', '}'],
    ['async', 'sync', 'await', 'stream'], 0,
    'async* makes a function that returns a Stream.',
    ['The star goes after it.', 'The same word used for Futures.']),
  fb(s(4), 7, 'Fill the blank so the value is sent out of the stream.', ['Stream<int> count() async* {', '  ____ 1;', '}'],
    ['yield', 'return', 'send', 'emit'], 0,
    'yield sends a value out of an async* or sync* function.',
    ['It is not return.', 'Five letters.']),
  ty(s(4), 8, 'Type the keyword that sends a value out of a generator function.', ['Iterable<int> g() sync* {', '  ____ 1;', '}'],
    ['yield'],
    'yield sends one value out without ending the function.',
    ['Five letters.', 'It starts with y.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the stream prints 1 and 2.',
    ['Stream<int> count() async* {', '  yield 1;', '  yield 2;', '}', 'count().listen(print);'],
    'Define the stream function first, then listen to it.',
    ['The function must exist first.', 'listen is the last line.']),
  gr(s(4), 10, 'Tap every statement that is true.',
    [
      ['A Stream can deliver many values over time', true],
      ['A Future delivers many values', false],
      ['listen() receives each event', true],
      ['async* makes a function that returns a Stream', true],
      ['sync* makes a function that returns a Future', false],
      ['await for waits for each stream event', true],
    ],
    'A Future gives one value, and sync* returns an Iterable, not a Future.',
    ['Future is one value.', 'Check the star types.']),
];

module.exports = { lessons, puzzles };
