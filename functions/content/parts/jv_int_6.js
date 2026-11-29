const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_int_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Classes and Objects',
    explanation:
      'A class is a blueprint and an object is something made from it with new. A class has fields (its data), a constructor (it has the same name as the class and sets up the fields) and methods (its actions). this means the object itself, so this.name = name stores the value in the field.',
    example: ['class Dog {', '  String name;', '  Dog(String name) {', '    this.name = name;', '  }', '}', 'Dog d = new Dog("Rex");', 'System.out.println(d.name);'],
    output: ['Rex'],
    tip: 'Each object keeps its own copy of the fields.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['class Dog {', '  String name;', '  Dog(String name) {', '    this.name = name;', '  }', '}', 'Dog d = new Dog("Rex");', 'System.out.println(d.name);'],
    ['name', 'Rex', 'Dog', 'Error'], 1,
    'The constructor stores "Rex" in the name field of the object.',
    ['this.name holds the value.', 'The argument was "Rex".']),
  po(s(6), 2, 'What does this code print?', ['class Counter {', '  int n = 0;', '  void add() {', '    n = n + 1;', '  }', '}', 'Counter c = new Counter();', 'c.add();', 'c.add();', 'System.out.println(c.n);'],
    ['0', '1', '2', 'Error'], 2,
    'n starts at 0 and add() was called twice.',
    ['Start at 0.', 'Two calls to add.']),
  po(s(6), 3, 'What does this code print?', ['class A {', '  String hi() {', '    return "hi";', '  }', '}', 'System.out.println(new A().hi());'],
    ['A', 'hi', 'this', 'Error'], 1,
    'new A() makes an object and hi() returns the text hi.',
    ['new creates an object.', 'The method returns a String.']),
  po(s(6), 4, 'What does this code print?', ['class Dog {', '  String name;', '  Dog(String name) {', '    this.name = name;', '  }', '}', 'Dog a = new Dog("A");', 'Dog b = new Dog("B");', 'System.out.println(a.name + b.name);'],
    ['AB', 'A B', 'Dog', 'Error'], 0,
    'Each object keeps its own name. A and B are joined without a space.',
    ['Two separate objects.', '+ joins the text.']),
  po(s(6), 5, 'What does this code print?', ['class P {', '  int x = 1;', '}', 'P p = new P();', 'p.x = 10;', 'System.out.println(p.x);'],
    ['1', '10', '11', 'Error'], 1,
    'A field can be changed after the object is made.',
    ['The field was reassigned.', 'The last value wins.']),
  fb(s(6), 6, 'Fill the blank to create an object.', ['Dog d = ____ Dog("Rex");'],
    ['new', 'make', 'create', 'init'], 0,
    'new creates an object from a class.',
    ['Three letters.', 'It means create a new one.']),
  fb(s(6), 7, 'Fill the blank so the field is set.', ['class Cat {', '  String name;', '  Cat(String name) {', '    ____.name = name;', '  }', '}'],
    ['this', 'self', 'cat', 'me'], 0,
    'this refers to the object that is being created.',
    ['It refers to the object itself.', 'Four letters.']),
  ty(s(6), 8, 'Type the keyword that starts a class.', ['____ Dog {', '  String sound = "woof";', '}'],
    ['class'],
    'class starts a class definition.',
    ['It is the word for a blueprint.', 'Five letters.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the code prints Rex.',
    ['class Dog {', '  String name;', '  Dog(String name) {', '    this.name = name;', '  }', '}', 'System.out.println(new Dog("Rex").name);'],
    'Define the class first, then make an object and print its name.',
    ['The class comes first.', 'Print comes last.']),
  gr(s(6), 10, 'Tap every true statement.',
    [
      ['A class is a blueprint for objects', true],
      ['this refers to the current object', true],
      ['A constructor has the same name as its class', true],
      ['A class can only make one object', false],
      ['new creates an object', true],
      ['Methods are defined with the def keyword', false],
    ],
    'A class can make many objects and Java methods are not defined with def.',
    ['Think about many dogs from one Dog class.', 'def belongs to another language.']),
];

module.exports = { lessons, puzzles };
