const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_adv_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Interfaces and Abstract',
    explanation:
      'An interface is a list of methods a class promises to have. A class follows it with implements and must write every method as public. An abstract class is a half-finished class: it can have normal methods and abstract methods with no body, and it can never be created with new. A variable of the interface type can hold any object that implements it, and the right version of the method runs.',
    example: ['interface Talk {', '  String say();', '}', 'class Cat implements Talk {', '  public String say() {', '    return "Meow";', '  }', '}'],
    output: [],
    tip: 'A class can implement many interfaces but extend only one class.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['interface Shape {', '  double area();', '}', 'class Sq implements Shape {', '  public double area() {', '    return 4.0;', '  }', '}', 'Shape s = new Sq();', 'System.out.println(s.area());'],
    ['4', '4.0', 'area', 'Error'], 1,
    'The Sq version of area returns the double 4.0.',
    ['It returns a double.', 'A double prints with a decimal.']),
  po(s(3), 2, 'What does this code print?', ['abstract class A {', '  abstract String name();', '  String hi() {', '    return "Hi " + name();', '  }', '}', 'class B extends A {', '  String name() {', '    return "Sam";', '  }', '}', 'System.out.println(new B().hi());'],
    ['Hi name', 'Hi Sam', 'Hi', 'Error'], 1,
    'hi() calls name(), and B supplies "Sam".',
    ['B fills in the missing method.', 'hi uses name().']),
  po(s(3), 3, 'What happens when this code is compiled?', ['abstract class A {', '}', 'A a = new A();'],
    ['It works', 'a is null', 'A compile error because A is abstract', 'It prints A'], 2,
    'An abstract class cannot be created with new.',
    ['Abstract means unfinished.', 'You can only create subclasses.']),
  po(s(3), 4, 'What does this code print?', ['interface Talk {', '  String say();', '}', 'class Cat implements Talk {', '  public String say() {', '    return "Meow";', '  }', '}', 'Talk t = new Cat();', 'System.out.println(t.say());'],
    ['Talk', 'Cat', 'Meow', 'Error'], 2,
    'The object is a Cat, so Cat\'s say() runs.',
    ['Look at what new creates.', 'The object is a Cat.']),
  po(s(3), 5, 'What do these lines print?', ['interface Talk {', '  String say();', '}', 'class Cat implements Talk {', '  public String say() { return "Meow"; }', '}', 'class Dog implements Talk {', '  public String say() { return "Woof"; }', '}', 'Talk[] list = { new Cat(), new Dog() };', 'for (Talk t : list) {', '  System.out.println(t.say());', '}'],
    ['Meow then Woof', 'Woof then Meow', 'Meow only', 'Error'], 0,
    'Each object runs its own version of say, in the order of the array.',
    ['Cat is first in the array.', 'Each object says its own sound.']),
  fb(s(3), 6, 'Fill the blank so Cat follows the Talk interface.', ['class Cat ____ Talk {', '  public String say() { return "Meow"; }', '}'],
    ['implements', 'extends', 'inherits', 'uses'], 0,
    'A class uses implements to follow an interface.',
    ['extends is for classes.', 'Ten letters.']),
  fb(s(3), 7, 'Fill the blank so the method has no body in the parent.', ['abstract class A {', '  ____ String name();', '}'],
    ['abstract', 'virtual', 'empty', 'void'], 0,
    'An abstract method has no body and must be written by the child.',
    ['The class is abstract too.', 'Eight letters.']),
  ty(s(3), 8, 'Type the keyword used to define an interface.', ['____ Talk {', '  String say();', '}'],
    ['interface'],
    'interface starts an interface definition.',
    ['It is the word for a promise.', 'Nine letters.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order so the code prints Meow.',
    ['interface Talk {', '  String say();', '}', 'class Cat implements Talk {', '  public String say() {', '    return "Meow";', '  }', '}', 'System.out.println(new Cat().say());'],
    'Define the interface, then the class, then use it.',
    ['The interface comes first.', 'Print comes last.']),
  gr(s(3), 10, 'Tap every true statement.',
    [
      ['An interface lists methods a class must have', true],
      ['A class uses implements for an interface', true],
      ['An abstract class cannot be created with new', true],
      ['An interface can be created with new', false],
      ['A class can implement more than one interface', true],
      ['abstract methods must have a body', false],
    ],
    'You cannot create an interface with new and abstract methods have no body.',
    ['Think about what abstract means.', 'Interfaces are only promises.']),
];

module.exports = { lessons, puzzles };
