const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_adv_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Inheritance',
    explanation:
      'A class can inherit from another with extends. The child gets the methods of the parent and can override one by writing it again with the same name. super.method() calls the parent version and super(...) calls the parent constructor. When an object is created the parent constructor runs first. A variable of the parent type can hold a child object, and the child version of an overridden method is the one that runs.',
    example: ['class Animal {', '  String speak() {', '    return "...";', '  }', '}', 'class Dog extends Animal {', '  String speak() {', '    return "Woof";', '  }', '}'],
    output: [],
    tip: 'A class can extend only one other class.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['class Animal {', '  String speak() {', '    return "...";', '  }', '}', 'class Dog extends Animal {', '  String speak() {', '    return "Woof";', '  }', '}', 'System.out.println(new Dog().speak());'],
    ['...', 'Woof', 'Animal', 'Error'], 1,
    'Dog overrides speak, so its own version runs.',
    ['The child version wins.', 'Dog defines its own speak.']),
  po(s(2), 2, 'What does this code print?', ['class Animal {', '  String name() {', '    return "animal";', '  }', '}', 'class Dog extends Animal {', '}', 'System.out.println(new Dog().name());'],
    ['animal', 'Dog', 'Nothing', 'Error'], 0,
    'Dog inherits name() from Animal, so the call works.',
    ['Dog has no name method of its own.', 'It inherits from the parent.']),
  po(s(2), 3, 'What does this code print?', ['class A {', '  String hi() {', '    return "A";', '  }', '}', 'class B extends A {', '  String hi() {', '    return super.hi() + "B";', '  }', '}', 'System.out.println(new B().hi());'],
    ['A', 'B', 'AB', 'BA'], 2,
    'super.hi() gives A and then B is joined on the end.',
    ['super calls the parent version.', 'A then B.']),
  po(s(2), 4, 'What do these lines print, in order?', ['class A {', '  A() {', '    System.out.println("A");', '  }', '}', 'class B extends A {', '  B() {', '    System.out.println("B");', '  }', '}', 'new B();'],
    ['B then A', 'A then B', 'A only', 'B only'], 1,
    'The parent constructor runs first, then the child constructor.',
    ['The parent is built first.', 'A comes before B.']),
  po(s(2), 5, 'What does this code print?', ['class Animal {', '  String speak() {', '    return "...";', '  }', '}', 'class Dog extends Animal {', '  String speak() {', '    return "Woof";', '  }', '}', 'Animal a = new Dog();', 'System.out.println(a.speak());'],
    ['...', 'Woof', 'Animal', 'Error'], 1,
    'The object is really a Dog, so Dog\'s speak runs.',
    ['Look at what new creates.', 'The object is a Dog.']),
  fb(s(2), 6, 'Fill the blank so Dog inherits from Animal.', ['class Dog ____ Animal {', '}'],
    ['extends', 'implements', 'inherits', 'from'], 0,
    'extends makes a class inherit from another class.',
    ['implements is for interfaces.', 'Seven letters.']),
  fb(s(2), 7, 'Fill the blank to call the parent version of the method.', ['class B extends A {', '  String hi() {', '    return ____.hi() + "B";', '  }', '}'],
    ['super', 'this', 'parent', 'base'], 0,
    'super refers to the parent class.',
    ['It is a Java keyword.', 'Five letters.']),
  ty(s(2), 8, 'Type the keyword that calls the parent constructor.', ['class B extends A {', '  B() {', '    ____();', '  }', '}'],
    ['super'],
    'super() calls the constructor of the parent class.',
    ['It refers to the parent.', 'Five letters.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints Woof.',
    ['class Animal {', '  String speak() {', '    return "...";', '  }', '}', 'class Dog extends Animal {', '  String speak() {', '    return "Woof";', '  }', '}', 'System.out.println(new Dog().speak());'],
    'Define the parent, then the child, then use it.',
    ['The parent comes before the child.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every true statement.',
    [
      ['extends makes a class inherit from another', true],
      ['A child class can override a method', true],
      ['super refers to the parent class', true],
      ['A class can extend many classes at once', false],
      ['The parent constructor never runs', false],
      ['A child class inherits the public methods of its parent', true],
    ],
    'Java classes extend only one class, and the parent constructor runs first.',
    ['Java has single inheritance.', 'The parent is built first.']),
];

module.exports = { lessons, puzzles };
