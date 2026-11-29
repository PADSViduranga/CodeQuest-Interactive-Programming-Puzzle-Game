const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_adv_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Generics',
    explanation:
      'Generics let one class or function work with many types. A type parameter goes in angle brackets, and T is the usual name. List<int> is a list that only holds ints, and Dart refuses anything else at compile time. A generic class looks like class Box<T> { T value; Box(this.value); }. A generic function looks like T first<T>(List<T> items) => items[0];. Dart often works out T for you.',
    example: ['class Box<T> {', '  T value;', '  Box(this.value);', '}', 'print(Box<int>(5).value);', 'T first<T>(List<T> l) => l[0];', 'print(first(["a", "b"]));'],
    output: ['5', 'a'],
    tip: 'List<int> and List<String> are different types.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['class Box<T> {', '  T value;', '  Box(this.value);', '}', 'print(Box<int>(5).value);'],
    ['T', '5', 'int', 'Error'], 1,
    'T becomes int here, and the box holds 5.',
    ['T is replaced by int.', 'What did the box get?']),
  po(s(5), 2, 'What does this code print?', ['T first<T>(List<T> l) => l[0];', 'print(first(["a", "b"]));'],
    ['a', 'b', '["a", "b"]', 'Error'], 0,
    'The generic function returns the first item, "a". T is worked out as String.',
    ['l[0] is the first item.', 'Dart works out T.']),
  po(s(5), 3, 'What happens when this code is compiled?', ['List<int> l = [];', 'l.add("x");'],
    ['It works and adds x', 'An error because the list only holds int', 'It prints x', 'The list becomes a List<String>'], 1,
    'A List<int> only accepts ints, so adding a String is a compile error.',
    ['Check the type in the angle brackets.', 'Is "x" an int?']),
  po(s(5), 4, 'What does this code print?', ['class Box<T> {', '  T value;', '  Box(this.value);', '}', 'print(Box<String>("hi").value.length);'],
    ['1', '2', 'hi', 'Error'], 1,
    'T is String, so value is "hi" and its length is 2.',
    ['value is a String here.', 'Count the letters in hi.']),
  po(s(5), 5, 'What does this code print?', ['T last<T>(List<T> l) => l.last;', 'print(last([1, 2, 3]));'],
    ['1', '2', '3', 'Error'], 2,
    'The generic function returns the last item, which is 3.',
    ['last is the final item.', 'T is int here.']),
  fb(s(5), 6, 'Fill the blank so the class takes a type parameter.', ['class Box____ {', '  T value;', '  Box(this.value);', '}'],
    ['<T>', '(T)', '[T]', '{T}'], 0,
    'Type parameters go in angle brackets right after the class name.',
    ['They use angle brackets.', 'Less than and greater than signs.']),
  fb(s(5), 7, 'Fill the blank so the list only holds text.', ['List____ names = [];'],
    ['<String>', '(String)', '[String]', '{String}'], 0,
    'List<String> is a list that holds only Strings.',
    ['The type goes in angle brackets.', 'It holds text.']),
  ty(s(5), 8, 'Type the usual one letter name for a type parameter.', ['class Box<____> {', '  ____ value;', '}'],
    ['T'],
    'T stands for Type and is the usual name for a type parameter.',
    ['It is a capital letter.', 'The first letter of Type.'],
    'Type one capital letter'),
  dr(s(5), 9, 'Put the lines in order to build and use a generic Box.',
    ['class Box<T> {', '  T value;', '  Box(this.value);', '}', 'print(Box<int>(7).value);'],
    'Define the generic class, then use it with a real type.',
    ['The class must exist first.', 'The use is last.']),
  gr(s(5), 10, 'Tap every declaration that compiles.',
    [
      ['List<int> a = [1, 2];', true],
      ['List<int> b = ["x"];', false],
      ['Map<String, int> m = {"a": 1};', true],
      ['Map<String, int> n = {1: "a"};', false],
      ['Set<String> s = {"a"};', true],
      ['List<String> t = [1, 2];', false],
    ],
    'The values must match the declared types, so the lines with the wrong item types fail.',
    ['Check each value against its type.', 'Keys and values both count.']),
];

module.exports = { lessons, puzzles };
