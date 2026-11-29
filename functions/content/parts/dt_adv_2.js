const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_adv_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Inheritance',
    explanation:
      'A class can extend another class and get all of its fields and methods. The child can replace a method with @override, and super calls the parent version. A child constructor passes arguments up with : super(...). An abstract class cannot be created directly, it only describes what its children must provide. A child object is also an object of the parent type.',
    example: ['class Animal {', '  void speak() => print("...");', '}', 'class Cat extends Animal {', '  @override', '  void speak() => print("Meow");', '}', 'Cat().speak();'],
    output: ['Meow'],
    tip: 'Use super.method() when you want the parent behaviour plus your own.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['class Animal {', '  void speak() => print("...");', '}', 'class Cat extends Animal {', '  @override', '  void speak() => print("Meow");', '}', 'Cat().speak();'],
    ['...', 'Meow', '... then Meow', 'Error'], 1,
    'Cat replaces speak(), so its own version runs.',
    ['The child overrides the parent.', 'Which speak is in Cat?']),
  po(s(2), 2, 'What does this code print?', ['class Animal {', '  void speak() => print("...");', '}', 'class Cat extends Animal {', '  @override', '  void speak() => print("Meow");', '}', 'Animal a = Cat();', 'a.speak();'],
    ['...', 'Meow', 'Error', 'Nothing'], 1,
    'The object really is a Cat, so Cat\'s speak() runs even through an Animal variable.',
    ['Look at the real object.', 'The variable type does not choose the method.']),
  po(s(2), 3, 'What does this code print?', ['class Animal {', '  void speak() => print("...");', '}', 'class Cat extends Animal {', '  @override', '  void speak() {', '    super.speak();', '    print("Meow");', '  }', '}', 'Cat().speak();'],
    ['Meow', '... then Meow on the next line', 'Meow then ...', 'Error'], 1,
    'super.speak() runs the parent version first, then the Cat code prints Meow.',
    ['super calls the parent.', 'It runs first in the code.']),
  po(s(2), 4, 'What does this code print?', ['class A {', '  String n;', '  A(this.n);', '}', 'class B extends A {', '  B() : super("b");', '}', 'print(B().n);'],
    ['n', 'b', 'null', 'Error'], 1,
    'B() passes "b" up to the A constructor, which stores it in n.',
    [': super(...) sends the argument up.', 'What does B pass to A?']),
  po(s(2), 5, 'What does this code print?', ['abstract class Shape {', '  double area();', '}', 'class Sq extends Shape {', '  double s;', '  Sq(this.s);', '  @override', '  double area() => s * s;', '}', 'print(Sq(3).area());'],
    ['9', '9.0', '6.0', 'Error'], 1,
    '3.0 * 3.0 is 9.0. A double prints with a decimal point.',
    ['The type is double.', 'A double shows .0.']),
  fb(s(2), 6, 'Fill the blank so Cat inherits from Animal.', ['class Cat ____ Animal {', '}'],
    ['extends', 'inherits', 'with', 'implements'], 0,
    'extends makes a class a child of another class.',
    ['The keyword for a child class.', 'It begins with ext.']),
  fb(s(2), 7, 'Fill the blank so Shape cannot be created directly.', ['____ class Shape {', '  double area();', '}'],
    ['abstract', 'static', 'final', 'private'], 0,
    'An abstract class cannot be created, it only describes what children must do.',
    ['It describes without being complete.', 'Eight letters.']),
  ty(s(2), 8, 'Type the keyword used to call the parent version of a method.', ['@override', 'void speak() {', '  ____.speak();', '}'],
    ['super'],
    'super refers to the parent class.',
    ['Five letters.', 'The opposite of a child.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order to make Dog a child of Animal.',
    ['class Animal {', '  void speak() => print("...");', '}', 'class Dog extends Animal {', '}'],
    'Define the parent first, then the child that extends it.',
    ['The parent must exist first.', 'extends is on the child line.']),
  gr(s(2), 10, 'Tap every expression that is true, given class Cat extends Animal.',
    [
      ['Cat() is Animal', true],
      ['Cat() is Cat', true],
      ['Animal() is Cat', false],
      ['Cat() is Object', true],
      ['Cat() is String', false],
      ['Animal() is Animal', true],
    ],
    'A child is also its parent type, and everything is an Object. A plain Animal is not a Cat.',
    ['A child is also its parent type.', 'The parent is not the child.']),
];

module.exports = { lessons, puzzles };
