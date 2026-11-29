const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_adv_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Templates',
    explanation:
      'A template lets one function or class work with many types. Write template <typename T> before it and use T as the type. The compiler creates a version for each type you use, like bigger(3, 7) for int or bigger(2.5, 1.5) for double. You can also give the type yourself: bigger<int>(4, 9). A class can be a template too: Box<int> b(5).',
    example: ['template <typename T>', 'T bigger(T a, T b) {', '  if (a > b) { return a; }', '  return b;', '}', 'cout << bigger(3, 7) << endl;', 'cout << bigger(2.5, 1.5) << endl;'],
    output: ['7', '2.5'],
    tip: 'Both arguments must be the same type to deduce T.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['template <typename T>', 'T bigger(T a, T b) {', '  if (a > b) { return a; }', '  return b;', '}', 'cout << bigger(3, 7) << endl;'],
    ['3', '7', '10', 'Error'], 1,
    'T becomes int and the function returns the bigger number, 7.',
    ['T is int here.', '7 is bigger than 3.']),
  po(s(2), 2, 'What does this code print?', ['template <typename T>', 'T bigger(T a, T b) {', '  if (a > b) { return a; }', '  return b;', '}', 'cout << bigger(2.5, 1.5) << endl;'],
    ['2', '2.5', '1.5', 'Error'], 1,
    'T becomes double and the bigger number is 2.5.',
    ['T is double here.', '2.5 is bigger than 1.5.']),
  po(s(2), 3, 'What does this code print?', ['template <typename T>', 'T bigger(T a, T b) {', '  if (a > b) { return a; }', '  return b;', '}', 'cout << bigger<int>(4, 9) << endl;'],
    ['4', '9', '13', 'Error'], 1,
    'The type is given in angle brackets and the bigger number is 9.',
    ['<int> chooses the type.', '9 is bigger than 4.']),
  po(s(2), 4, 'What does this code print?', ['template <typename T>', 'T twice(T x) {', '  return x + x;', '}', 'cout << twice(string("ab")) << endl;'],
    ['ab', 'abab', 'ab2', 'Error'], 1,
    'T becomes string, and + joins the two strings.',
    ['T is string here.', 'x + x joins it with itself.']),
  po(s(2), 5, 'What does this code print?', ['template <typename T>', 'class Box {', 'public:', '  T v;', '  Box(T x) { v = x; }', '};', 'Box<int> b(5);', 'cout << b.v << endl;'],
    ['T', '5', 'Box', 'Error'], 1,
    'Box<int> is a Box where T is int, and it stores 5.',
    ['<int> sets T.', 'The constructor stores the value.']),
  fb(s(2), 6, 'Fill the blank to start a template.', ['____ <typename T>', 'T id(T x) { return x; }'],
    ['template', 'generic', 'typename', 'class'], 0,
    'A template starts with the word template.',
    ['It is a keyword.', 'Eight letters.']),
  fb(s(2), 7, 'Fill the blank with the word used for the type parameter.', ['template <____ T>', 'T id(T x) { return x; }'],
    ['typename', 'type', 'var', 'auto'], 0,
    'typename says that T stands for a type.',
    ['It is a long keyword.', 'Eight letters.']),
  ty(s(2), 8, 'Type the keyword that begins a template declaration.', ['____ <typename T>', 'T id(T x) { return x; }'],
    ['template'],
    'template starts a template.',
    ['Eight letters.', 'It is the blueprint idea.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 7.',
    ['template <typename T>', 'T bigger(T a, T b) {', '  if (a > b) { return a; }', '  return b;', '}', 'cout << bigger(3, 7) << endl;'],
    'Define the template first, then call it.',
    ['The template must exist first.', 'The call comes last.']),
  gr(s(2), 10, 'Tap every true statement.',
    [
      ['A template works with many types', true],
      ['T stands for a type', true],
      ['The compiler makes a version for each type you use', true],
      ['A template function works only with int', false],
      ['Templates are checked only at runtime', false],
      ['A class can be a template too', true],
    ],
    'Templates work with many types and the compiler builds the versions while compiling.',
    ['T can be any type.', 'Templates are a compile time feature.']),
];

module.exports = { lessons, puzzles };
