const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_adv_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Classes and Constructors',
    explanation:
      'A class is a blueprint for objects. Fields hold data and methods hold behaviour. A constructor builds an object, and Dart has a shortcut: Dog(this.name) sets the field name straight from the argument. A named constructor such as Point.origin() gives another way to build one. A getter looks like a field but runs code: int get area => w * h. Override toString() to control what print shows.',
    example: ['class Dog {', '  String name;', '  Dog(this.name);', '  void bark() => print("$name says woof");', '}', 'Dog("Rex").bark();'],
    output: ['Rex says woof'],
    tip: 'Calling a constructor needs no new keyword in Dart.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['class Dog {', '  String name;', '  Dog(this.name);', '  void bark() => print("$name says woof");', '}', 'Dog("Rex").bark();'],
    ['name says woof', 'Rex says woof', 'woof', 'Error'], 1,
    'The constructor stores "Rex" in name, and bark prints it inside the text.',
    ['this.name sets the field.', '$name inserts the value.']),
  po(s(1), 2, 'What does this code print?', ['class Counter {', '  int n = 0;', '  void inc() { n++; }', '}', 'var c = Counter();', 'c.inc();', 'c.inc();', 'print(c.n);'],
    ['0', '1', '2', 'Error'], 2,
    'inc() ran twice on the same object, so n went from 0 to 2.',
    ['The object keeps its state.', 'Count the inc() calls.']),
  po(s(1), 3, 'What does this code print?', ['class P {', '  int x;', '  int y;', '  P(this.x, this.y);', '  P.origin() : x = 0, y = 0;', '}', 'print(P.origin().x);'],
    ['0', 'x', 'null', 'Error'], 0,
    'The named constructor origin() sets both x and y to 0.',
    ['Which constructor is called?', 'origin sets x to 0.']),
  po(s(1), 4, 'What does this code print?', ['class Box {', '  int w;', '  int h;', '  Box(this.w, this.h);', '  int get area => w * h;', '}', 'print(Box(2, 3).area);'],
    ['5', '6', 'area', 'Error'], 1,
    'The getter runs w * h, which is 2 * 3 = 6. It is used without brackets.',
    ['A getter has no brackets when used.', 'Multiply w and h.']),
  po(s(1), 5, 'What does this code print?', ['class A {', '  @override', '  String toString() => "A!";', '}', 'print(A());'],
    ['A!', 'Instance of A', 'A', 'Error'], 0,
    'print uses toString(), and this class overrides it to return "A!".',
    ['print calls toString.', 'Look at what it returns.']),
  fb(s(1), 6, 'Fill the blank so the constructor stores the argument in the field.', ['class Dog {', '  String name;', '  Dog(____.name);', '}'],
    ['this', 'self', 'it', 'me'], 0,
    'this.name is the shortcut that sets the field from the argument.',
    ['Dart refers to the object as this.', 'Four letters.']),
  fb(s(1), 7, 'Fill the blank to make the getter.', ['int get area ____ w * h;'],
    ['=>', '->', '=', ':'], 0,
    'The arrow returns the expression, so area is w * h.',
    ['It is the arrow symbol.', 'The same arrow used in short functions.']),
  ty(s(1), 8, 'Type the keyword that starts a class definition.', ['____ Dog {', '  String name = "Rex";', '}'],
    ['class'],
    'The class keyword defines a new class.',
    ['Five letters.', 'Lowercase.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order to build a class and use it.',
    ['class Dog {', '  String name;', '  Dog(this.name);', '}', 'print(Dog("Rex").name);'],
    'Define the class with its field and constructor first, then use it.',
    ['The class must exist first.', 'The print is last.']),
  gr(s(1), 10, 'Tap every line that compiles, given class Dog { String name; Dog(this.name); }',
    [
      ['var d = Dog("Rex");', true],
      ['print(Dog("Rex").name);', true],
      ['var d = Dog();', false],
      ['print(Dog("Rex").age);', false],
      ['Dog d = Dog("Rex");', true],
      ['Dog.name = "Rex";', false],
    ],
    'The constructor needs a name, there is no age field and name belongs to an object, not the class.',
    ['Does the constructor need an argument?', 'Does the field exist?']),
];

module.exports = { lessons, puzzles };
