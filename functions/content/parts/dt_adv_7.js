const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_adv_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Dart Master',
    explanation:
      'The boss mixes classes and getters, inheritance and super, Futures and the order code runs in, generics and null-aware operators. Normal code runs first, then microtasks, then the event queue. Go slowly, track each object and say out loud which method is really called.',
    example: ['print(1);', 'Future(() => print(2));', 'Future.microtask(() => print(3));', 'print(4);'],
    output: ['1', '4', '3', '2'],
    tip: 'Order is: normal code, microtasks, then the event queue.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['class Rect {', '  int w;', '  int h;', '  Rect(this.w, this.h);', '  int get area => w * h;', '}', 'print(Rect(3, 4).area);'],
    ['7', '12', 'area', 'Error'], 1,
    'The getter multiplies w by h, which is 3 * 4 = 12.',
    ['A getter has no brackets.', 'Multiply the sides.']),
  po(s(7), 2, 'What does this code print?', ['print(1);', 'Future(() => print(2));', 'Future.microtask(() => print(3));', 'print(4);'],
    ['1 2 3 4', '1 4 3 2', '1 4 2 3', '4 3 2 1'], 1,
    'Normal code runs first (1 and 4), then the microtask (3), then the event queue (2).',
    ['Normal code first.', 'Microtasks come before the event queue.']),
  po(s(7), 3, 'What does this code print?', ['T last<T>(List<T> l) => l.last;', 'print(last([1, 2, 3]));'],
    ['1', '2', '3', 'Error'], 2,
    'The generic function returns the last item, 3.',
    ['last is the final item.', 'T is int here.']),
  po(s(7), 4, 'What does this code print?', ['class A {', '  String hi() => "A";', '}', 'class B extends A {', '  @override', '  String hi() => super.hi() + "B";', '}', 'print(B().hi());'],
    ['A', 'B', 'AB', 'BA'], 2,
    'super.hi() gives "A", and "B" is added after it, giving AB.',
    ['super.hi() runs first.', 'Then B is added to the end.']),
  po(s(7), 5, 'What does this code print?', ['Map<String, int> m = {};', 'print(m["a"] ?? -1);'],
    ['null', '-1', '0', 'Error'], 1,
    'The key is missing so m["a"] is null, and ?? gives the fallback -1.',
    ['A missing key gives null.', '?? replaces null.']),
  fb(s(7), 6, 'Fill the blank so the function can use await.', ['Future<void> main() ____ {', '  await Future.delayed(Duration(seconds: 1));', '}'],
    ['async', 'sync', 'await', 'future'], 0,
    'A function that uses await must be marked async.',
    ['It goes before the body.', 'Five letters.']),
  fb(s(7), 7, 'Fill the blank so the code waits for the data.', ['Future<void> main() async {', '  var v = ____ getData();', '  print(v);', '}'],
    ['await', 'async', 'then', 'wait'], 0,
    'await waits for the Future and gives the value inside it.',
    ['Five letters.', 'It starts with a.']),
  ty(s(7), 8, 'Type the keyword that makes one class a child of another.', ['class Dog ____ Animal {', '}'],
    ['extends'],
    'extends makes Dog a child of Animal.',
    ['Seven letters.', 'It starts with ext.'],
    'Type the missing word'),
  dr(s(7), 9, 'Put the lines in order so Dog overrides speak and the code prints Woof.',
    ['class Animal {', '  void speak() => print("...");', '}', 'class Dog extends Animal {', '  @override', '  void speak() => print("Woof");', '}', 'Dog().speak();'],
    'Define Animal, then Dog with its override, then make the call.',
    ['The parent comes first.', 'The call is last.']),
  gr(s(7), 10, 'Tap every statement that is correct Dart.',
    [
      ['List<int> x = ["a"];', false],
      ['Future<int> f() async => 1;', true],
      ['int f() async => 1;', false],
      ['mixin M {}', true],
      ['extension E on int {}', true],
      ['class Dog extends {}', false],
    ],
    'An async function must return a Future, a list of ints cannot hold text and extends needs a class name.',
    ['What does async have to return?', 'Check the types and names.']),
];

module.exports = { lessons, puzzles };
