const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_adv_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Futures and Async',
    explanation:
      'A Future is a value that will arrive later. A function marked async returns a Future, and await waits for the result without freezing the program. Code that is not awaited keeps running. then() runs a function when the Future completes. Errors in an awaited Future can be caught with try and catch. Synchronous code runs first, then microtasks (such as then on a ready Future), then the event queue.',
    example: ['Future<String> getName() async => "Sam";', 'Future<void> main() async {', '  var n = await getName();', '  print(n);', '}'],
    output: ['Sam'],
    tip: 'print(someFuture) shows the Future itself, not the value inside it.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['Future<String> get() async => "hi";', 'Future<void> main() async {', '  var r = await get();', '  print(r);', '}'],
    ['hi', 'Instance of Future', 'null', 'Error'], 0,
    'await waits for the Future and gives the value "hi".',
    ['await unwraps the Future.', 'What does get return?']),
  po(s(3), 2, 'What does this code print?', ['print("A");', 'Future(() => print("B"));', 'print("C");'],
    ['A B C', 'A C B', 'B A C', 'C B A'], 1,
    'The Future callback is scheduled for later, so the normal code A and C runs first.',
    ['Scheduled code runs later.', 'Normal lines run first.']),
  po(s(3), 3, 'What does this code print?', ['Future<int> f() async => 5;', 'print(f());'],
    ['5', "Instance of 'Future<int>'", 'null', 'Error'], 1,
    'Without await, print shows the Future object, not the 5 inside it.',
    ['Is there an await?', 'A Future is a box for a value.']),
  po(s(3), 4, 'What does this code print?', ['Future.value(2).then((v) => print(v * 2));', 'print("x");'],
    ['4 then x', 'x then 4', 'x only', '4 only'], 1,
    'The then callback runs after the current code, so x is printed first.',
    ['then runs after the current code.', 'Plain lines go first.']),
  po(s(3), 5, 'What does this code print?', ['Future<void> f() async {', '  throw "oops";', '}', 'Future<void> main() async {', '  try {', '    await f();', '  } catch (e) {', '    print("caught $e");', '  }', '}'],
    ['oops', 'caught oops', 'caught e', 'Error'], 1,
    'await rethrows the error, so catch runs and prints caught oops.',
    ['await lets try catch the error.', 'e holds the thrown value.']),
  fb(s(3), 6, 'Fill the blank so the function returns a Future.', ['Future<int> f() ____ => 1;'],
    ['async', 'await', 'future', 'then'], 0,
    'The async keyword makes a function return a Future.',
    ['It goes before the body.', 'Five letters.']),
  fb(s(3), 7, 'Fill the blank so the code waits for the result.', ['Future<void> main() async {', '  var v = ____ f();', '  print(v);', '}'],
    ['await', 'async', 'wait', 'then'], 0,
    'await waits for the Future to finish and gives its value.',
    ['It pauses this function only.', 'Five letters.']),
  ty(s(3), 8, 'Type the keyword that waits for a Future inside an async function.', ['var v = ____ getData();'],
    ['await'],
    'await waits for the Future and gives the value inside it.',
    ['Five letters.', 'It starts with a.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order so the program prints 7.',
    ['Future<int> get() async => 7;', 'Future<void> main() async {', '  var v = await get();', '  print(v);', '}'],
    'Define get first, then main, then await and print inside it.',
    ['get must exist first.', 'Print comes after await.']),
  gr(s(3), 10, 'Tap every statement that is true.',
    [
      ['await can be used inside an async function', true],
      ['An async function returns a Future', true],
      ['await freezes the whole program', false],
      ['A Future may complete later', true],
      ['Future(() => 1) runs before the next line', false],
      ['then() runs when the Future completes', true],
    ],
    'await only pauses its own function, and a scheduled Future runs after the current code.',
    ['await does not freeze everything.', 'Scheduled code runs later.']),
];

module.exports = { lessons, puzzles };
