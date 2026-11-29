const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_adv_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Mixins and Extensions',
    explanation:
      'A mixin is a bundle of methods that any class can add with the with keyword, and a class can use several mixins. If two mixins have the same method, the last one listed wins. An extension adds new methods or getters to an existing type without changing it: extension Shout on String { String shout() => toUpperCase() + "!"; }. An enum is a fixed set of named values, each with a name and an index that starts at 0.',
    example: ['mixin Swim {', '  void swim() => print("swim");', '}', 'class Duck with Swim {}', 'Duck().swim();', 'extension Shout on String {', '  String shout() => toUpperCase() + "!";', '}', 'print("hi".shout());'],
    output: ['swim', 'HI!'],
    tip: 'Inside an extension, this is the value the method is called on.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['mixin Swim {', '  void swim() => print("swim");', '}', 'class Duck with Swim {}', 'Duck().swim();'],
    ['swim', 'Duck', 'Nothing', 'Error'], 0,
    'The mixin adds swim() to Duck, so the call prints swim.',
    ['with adds the mixin methods.', 'Duck has swim now.']),
  po(s(6), 2, 'What does this code print?', ['extension Shout on String {', '  String shout() => toUpperCase() + "!";', '}', 'print("hi".shout());'],
    ['hi!', 'HI!', 'HI', 'Error'], 1,
    'The extension adds shout() to String, which uppercases the text and adds a !.',
    ['The extension adds a method to String.', 'toUpperCase then add the !.']),
  po(s(6), 3, 'What does this code print?', ['extension Big on int {', '  bool get isBig => this > 100;', '}', 'print(150.isBig);'],
    ['150', 'true', 'false', 'Error'], 1,
    'this is 150, and 150 > 100 is true.',
    ['this is the number itself.', 'Is 150 above 100?']),
  po(s(6), 4, 'What does this code print?', ['mixin A {', '  String hi() => "A";', '}', 'mixin B {', '  String hi() => "B";', '}', 'class C with A, B {}', 'print(C().hi());'],
    ['A', 'B', 'AB', 'Error'], 1,
    'When mixins clash, the last one listed wins, so B is used.',
    ['Order matters.', 'The last mixin wins.']),
  po(s(6), 5, 'What does this code print?', ['enum Color { red, green, blue }', 'print(Color.green.index);'],
    ['0', '1', '2', 'green'], 1,
    'Enum indexes start at 0, so red is 0 and green is 1.',
    ['Start counting at 0.', 'green is the second value.']),
  fb(s(6), 6, 'Fill the blank so Duck uses the Swim mixin.', ['class Duck ____ Swim {}'],
    ['with', 'extends', 'on', 'mixin'], 0,
    'The with keyword adds a mixin to a class.',
    ['It is not extends.', 'A four letter word.']),
  fb(s(6), 7, 'Fill the blank so the extension applies to String.', ['extension Shout ____ String {', '  String shout() => toUpperCase();', '}'],
    ['on', 'with', 'for', 'extends'], 0,
    'An extension uses on to say which type it adds to.',
    ['A two letter word.', 'It says which type.']),
  ty(s(6), 8, 'Type the keyword that declares a bundle of reusable methods a class can add with with.', ['____ Swim {', '  void swim() => print("swim");', '}'],
    ['mixin'],
    'The mixin keyword declares a mixin.',
    ['Five letters.', 'Lowercase.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order to add a method to String and use it.',
    ['extension Shout on String {', '  String shout() => toUpperCase() + "!";', '}', 'print("go".shout());'],
    'Define the extension first, then call the new method.',
    ['The extension must exist first.', 'The call is last.']),
  gr(s(6), 10, 'Tap every statement that is true.',
    [
      ['A class can use more than one mixin', true],
      ['A mixin is added with the with keyword', true],
      ['An extension changes the original class source code', false],
      ['An extension adds methods to an existing type', true],
      ['An enum value has an index that starts at 0', true],
      ['with is used to inherit from one parent only', false],
    ],
    'An extension does not edit the original type, and with can add several mixins.',
    ['Extensions leave the original alone.', 'A class can have many mixins.']),
];

module.exports = { lessons, puzzles };
