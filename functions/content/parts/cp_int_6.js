const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_int_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Structs and Classes',
    explanation:
      'A struct groups related data: struct Point { int x; int y; }; and its members are public by default. A class can hold data and functions together and its members are private by default, so you write public: before the ones everyone can use. A constructor has the same name as the class and sets up the object. Both end with a semicolon after the closing bracket.',
    example: ['class Dog {', 'public:', '  string name;', '  Dog(string n) {', '    name = n;', '  }', '};', 'Dog d("Rex");', 'cout << d.name << endl;'],
    output: ['Rex'],
    tip: 'Do not forget the semicolon after the closing } of a class or struct.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['struct P {', '  int x;', '  int y;', '};', 'P p = {3, 4};', 'cout << p.x + p.y << endl;'],
    ['34', '7', '12', 'Error'], 1,
    'p.x is 3 and p.y is 4, and 3 + 4 is 7.',
    ['The braces set x then y.', 'Add the two numbers.']),
  po(s(6), 2, 'What does this code print?', ['class Dog {', 'public:', '  string name;', '  Dog(string n) {', '    name = n;', '  }', '};', 'Dog d("Rex");', 'cout << d.name << endl;'],
    ['name', 'Rex', 'Dog', 'Error'], 1,
    'The constructor stores "Rex" in the name member.',
    ['The constructor runs when d is made.', 'The argument was "Rex".']),
  po(s(6), 3, 'What does this code print?', ['class Counter {', 'public:', '  int n = 0;', '  void add() {', '    n = n + 1;', '  }', '};', 'Counter c;', 'c.add();', 'c.add();', 'cout << c.n << endl;'],
    ['0', '1', '2', 'Error'], 2,
    'n starts at 0 and add() was called twice.',
    ['Start at 0.', 'Two calls to add.']),
  po(s(6), 4, 'What does this code print?', ['class A {', 'public:', '  string hi() {', '    return "hi";', '  }', '};', 'A a;', 'cout << a.hi() << endl;'],
    ['A', 'hi', 'a', 'Error'], 1,
    'The method hi() returns the text hi.',
    ['a is an object of class A.', 'The method returns a string.']),
  po(s(6), 5, 'What does this code print?', ['class P {', 'private:', '  int x = 1;', 'public:', '  int get() {', '    return x;', '  }', '};', 'P p;', 'cout << p.get() << endl;'],
    ['0', '1', 'x', 'Error'], 1,
    'The public method get() can read the private member x.',
    ['private members are used through public methods.', 'x starts at 1.']),
  fb(s(6), 6, 'Fill the blank so the members can be used from outside the class.', ['class Dog {', '____:', '  string name;', '};'],
    ['public', 'private', 'open', 'global'], 0,
    'public: makes the members below it usable from outside.',
    ['The opposite of private.', 'Six letters.']),
  fb(s(6), 7, 'Fill the blank for a simple group of public data.', ['____ Point {', '  int x;', '  int y;', '};'],
    ['struct', 'record', 'type', 'group'], 0,
    'struct groups related data, with public members by default.',
    ['It is short for structure.', 'Six letters.']),
  ty(s(6), 8, 'Type the keyword that hides members from outside the class.', ['class A {', '____:', '  int secret;', '};'],
    ['private'],
    'private: hides the members below it from outside the class.',
    ['The opposite of public.', 'Seven letters.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the code prints Rex.',
    ['class Dog {', 'public:', '  string name;', '  Dog(string n) {', '    name = n;', '  }', '};', 'Dog d("Rex");', 'cout << d.name << endl;'],
    'Define the class first, then make an object and print its name.',
    ['The class comes first.', 'Print comes last.']),
  gr(s(6), 10, 'Tap every true statement.',
    [
      ['A class is a blueprint for objects', true],
      ['A struct groups related data', true],
      ['Members of a class are private by default', true],
      ['Members of a struct are private by default', false],
      ['A constructor has the same name as its class', true],
      ['A class can only make one object', false],
    ],
    'Struct members are public by default and a class can make many objects.',
    ['struct and class have different defaults.', 'Think about many dogs from one class.']),
];

module.exports = { lessons, puzzles };
