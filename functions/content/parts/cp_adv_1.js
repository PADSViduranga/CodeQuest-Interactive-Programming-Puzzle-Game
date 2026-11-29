const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_adv_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Inheritance and Virtual',
    explanation:
      'A class can inherit from another: class Dog : public Animal. The child gets the functions of the parent, and the parent constructor runs first. When a pointer or reference to the parent points to a child object, a normal function runs the parent version, but a virtual function runs the child version. Write override after the child function so the compiler checks that it really replaces a virtual one.',
    example: ['class Animal {', 'public:', '  virtual string speak() { return "..."; }', '};', 'class Dog : public Animal {', 'public:', '  string speak() override { return "Woof"; }', '};', 'Dog d;', 'Animal* a = &d;', 'cout << a->speak() << endl;'],
    output: ['Woof'],
    tip: 'Without virtual, the pointer type decides which function runs.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['class Animal {', 'public:', '  string speak() { return "..."; }', '};', 'class Dog : public Animal {', '};', 'Dog d;', 'cout << d.speak() << endl;'],
    ['...', 'Woof', 'Dog', 'Error'], 0,
    'Dog inherits speak() from Animal and does not replace it.',
    ['Dog has no speak of its own.', 'It uses the inherited one.']),
  po(s(1), 2, 'What does this code print?', ['class Animal {', 'public:', '  virtual string speak() { return "..."; }', '};', 'class Dog : public Animal {', 'public:', '  string speak() override { return "Woof"; }', '};', 'Dog d;', 'Animal* a = &d;', 'cout << a->speak() << endl;'],
    ['...', 'Woof', 'Animal', 'Error'], 1,
    'speak is virtual, so the Dog version runs even through an Animal pointer.',
    ['virtual picks the real object type.', 'The object is a Dog.']),
  po(s(1), 3, 'What does this code print?', ['class Animal {', 'public:', '  string speak() { return "..."; }', '};', 'class Dog : public Animal {', 'public:', '  string speak() { return "Woof"; }', '};', 'Dog d;', 'Animal* a = &d;', 'cout << a->speak() << endl;'],
    ['...', 'Woof', 'Dog', 'Error'], 0,
    'speak is not virtual, so the pointer type (Animal) decides and the Animal version runs.',
    ['There is no virtual here.', 'The pointer is an Animal pointer.']),
  po(s(1), 4, 'What does this code print?', ['struct A {', '  A() { cout << "A"; }', '};', 'struct B : A {', '  B() { cout << "B"; }', '};', 'B b;'],
    ['BA', 'AB', 'A', 'B'], 1,
    'The parent constructor runs first, then the child constructor.',
    ['The parent is built first.', 'A comes before B.']),
  po(s(1), 5, 'What does this code print?', ['class Animal {', 'public:', '  virtual string speak() { return "..."; }', '};', 'class Dog : public Animal {', 'public:', '  string speak() override { return "Woof"; }', '};', 'Dog d;', 'Animal& a = d;', 'cout << a.speak() << endl;'],
    ['...', 'Woof', 'Animal', 'Error'], 1,
    'A reference works like a pointer, and virtual picks the Dog version.',
    ['virtual works with references too.', 'The object is a Dog.']),
  fb(s(1), 6, 'Fill the blank so Dog inherits publicly from Animal.', ['class Dog : ____ Animal {', '};'],
    ['public', 'extends', 'inherits', 'base'], 0,
    'C++ uses a colon and public to inherit.',
    ['There is no extends in C++.', 'Six letters.']),
  fb(s(1), 7, 'Fill the blank so child classes can replace speak.', ['class Animal {', 'public:', '  ____ string speak() { return "..."; }', '};'],
    ['virtual', 'override', 'abstract', 'dynamic'], 0,
    'virtual lets a child class replace the function.',
    ['The child uses override.', 'Seven letters.']),
  ty(s(1), 8, 'Type the keyword added after a function to say it replaces a virtual one.', ['string speak() ____ {', '  return "Woof";', '}'],
    ['override'],
    'override makes the compiler check that a virtual function is really replaced.',
    ['It is the opposite of virtual.', 'Eight letters.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints Woof.',
    ['class Animal {', 'public:', '  virtual string speak() { return "..."; }', '};', 'class Dog : public Animal {', 'public:', '  string speak() override { return "Woof"; }', '};', 'Dog d;', 'cout << d.speak() << endl;'],
    'Define the parent, then the child, then use it.',
    ['The parent comes before the child.', 'Print comes last.']),
  gr(s(1), 10, 'Tap every true statement.',
    [
      ['virtual lets a derived class replace a function', true],
      ['override checks that you really replace a virtual function', true],
      ['A base pointer can point to a derived object', true],
      ['Without virtual, a base pointer always calls the derived version', false],
      ['The base constructor runs after the derived one', false],
      ['class Dog : public Animal makes Dog inherit from Animal', true],
    ],
    'Without virtual the base version runs, and the base constructor runs first.',
    ['The pointer type decides without virtual.', 'The parent is built first.']),
];

module.exports = { lessons, puzzles };
