const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_adv_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Classes',
    explanation:
      'A class is a blueprint for objects. The constructor runs when you create an object with new and sets up its data using this. Functions inside a class are called methods. A class can inherit from another with extends and replace a method by writing it again.',
    example: ['class Dog {', '  constructor(name) {', '    this.name = name;', '  }', '  bark() {', '    return this.name + " says woof";', '  }', '}', 'console.log(new Dog("Rex").bark());'],
    output: ['Rex says woof'],
    tip: 'Each object made with new keeps its own copy of the data.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['class Dog {', '  constructor(name) {', '    this.name = name;', '  }', '}', 'const d = new Dog("Rex");', 'console.log(d.name);'],
    ['name', 'Rex', 'Dog', 'Error'], 1,
    'The constructor stores "Rex" as the name of the object.',
    ['this.name holds the value.', 'The argument was "Rex".']),
  po(s(4), 2, 'What does this code print?', ['class Counter {', '  constructor() {', '    this.n = 0;', '  }', '  add() {', '    this.n = this.n + 1;', '  }', '}', 'const c = new Counter();', 'c.add();', 'c.add();', 'console.log(c.n);'],
    ['0', '1', '2', 'Error'], 2,
    'n starts at 0 and add() was called twice.',
    ['Start at 0.', 'Two calls to add.']),
  po(s(4), 3, 'What does this code print?', ['class A {', '  hi() {', '    return "hi";', '  }', '}', 'console.log(new A().hi());'],
    ['A', 'hi', 'this', 'Error'], 1,
    'new A() makes an object and hi() returns the text hi.',
    ['new creates an object.', 'The method returns a string.']),
  po(s(4), 4, 'What does this code print?', ['class Animal {', '  speak() {', '    return "...";', '  }', '}', 'class Dog extends Animal {', '  speak() {', '    return "Woof";', '  }', '}', 'console.log(new Dog().speak());'],
    ['...', 'Woof', 'Animal', 'Error'], 1,
    'Dog replaces the speak method it inherited from Animal.',
    ['The child class wins.', 'Dog defines its own speak.']),
  po(s(4), 5, 'What does this code print?', ['class P {', '  constructor() {', '    this.x = 1;', '  }', '}', 'const p = new P();', 'p.x = 10;', 'console.log(p.x);'],
    ['1', '10', '11', 'Error'], 1,
    'An object property can be changed after it is made.',
    ['The property was reassigned.', 'The last value wins.']),
  fb(s(4), 6, 'Fill the blank with the special method that runs when an object is created.', ['class Cat {', '  ____(name) {', '    this.name = name;', '  }', '}'],
    ['constructor', 'init', '__init__', 'create'], 0,
    'JavaScript uses a method called constructor.',
    ['It has the same name as what it does.', 'Eleven letters.']),
  fb(s(4), 7, 'Fill the blank so Dog inherits from Animal.', ['class Dog ____ Animal {', '}'],
    ['extends', 'inherits', 'from', 'is'], 0,
    'extends makes one class inherit from another.',
    ['It is a keyword.', 'Seven letters.']),
  ty(s(4), 8, 'Type the keyword that creates an object from a class.', ['const d = ____ Dog("Rex");'],
    ['new'],
    'new creates an object from a class.',
    ['Three letters.', 'It means create a new one.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints Rex.',
    ['class Dog {', '  constructor(name) {', '    this.name = name;', '  }', '}', 'console.log(new Dog("Rex").name);'],
    'Define the class first, then make an object and print its name.',
    ['The class comes first.', 'Print comes last.']),
  gr(s(4), 10, 'Tap every true statement.',
    [
      ['A class is a blueprint for objects', true],
      ['this refers to the current object', true],
      ['constructor runs when new is used', true],
      ['A class can only make one object', false],
      ['extends lets a class inherit from another', true],
      ['Methods are defined with the def keyword', false],
    ],
    'A class can make many objects and methods do not need any keyword in front of them.',
    ['Think about many dogs from one Dog class.', 'def belongs to another language.']),
];

module.exports = { lessons, puzzles };
