const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_adv_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Encapsulation and Static',
    explanation:
      'Encapsulation means hiding the data of a class. Mark fields private so only the class itself can use them, and give the outside world public methods: a getter reads the value and a setter changes it. A static field or method belongs to the class itself, not to one object, so every object shares the same static field and you call static methods on the class name, like Math.max.',
    example: ['class P {', '  private int x;', '  void setX(int x) {', '    this.x = x;', '  }', '  int getX() {', '    return x;', '  }', '}'],
    output: [],
    tip: 'Private fields plus getters and setters keep your data safe.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['class Account {', '  private int balance = 10;', '  int get() {', '    return balance;', '  }', '}', 'System.out.println(new Account().get());'],
    ['balance', '10', '0', 'Error'], 1,
    'The getter returns the private field, which is 10.',
    ['get() reads balance.', 'balance starts at 10.']),
  po(s(1), 2, 'What does this code print?', ['class P {', '  private int x;', '  void setX(int x) {', '    this.x = x;', '  }', '  int getX() {', '    return x;', '  }', '}', 'P p = new P();', 'p.setX(7);', 'System.out.println(p.getX());'],
    ['0', '7', 'x', 'Error'], 1,
    'The setter stores 7 and the getter reads it back.',
    ['setX changes the field.', 'getX reads it.']),
  po(s(1), 3, 'What does this code print?', ['class C {', '  static int count = 0;', '  C() {', '    count = count + 1;', '  }', '}', 'new C();', 'new C();', 'System.out.println(C.count);'],
    ['0', '1', '2', 'Error'], 2,
    'count is shared by all objects, and the constructor ran twice.',
    ['static means shared.', 'Two objects were created.']),
  po(s(1), 4, 'What does this code print?', ['class M {', '  static int twice(int n) {', '    return n * 2;', '  }', '}', 'System.out.println(M.twice(4));'],
    ['4', '8', '2', 'Error'], 1,
    'A static method is called on the class name and returns 4 * 2.',
    ['No object is needed.', 'Double 4.']),
  po(s(1), 5, 'What happens if another class runs a.v when v is private?', ['class A {', '  private int v = 1;', '}', 'A a = new A();', 'System.out.println(a.v);'],
    ['It prints 1', 'It prints 0', 'A compile error because v is private', 'It prints null'], 2,
    'A private field cannot be used outside its own class.',
    ['private hides the field.', 'Only the class itself can use it.']),
  fb(s(1), 6, 'Fill the blank so the field can only be used inside the class.', ['class A {', '  ____ int v = 1;', '}'],
    ['private', 'public', 'static', 'final'], 0,
    'private hides a field from other classes.',
    ['It is the opposite of public.', 'Seven letters.']),
  fb(s(1), 7, 'Fill the blank so count is shared by all objects.', ['class C {', '  ____ int count = 0;', '}'],
    ['static', 'shared', 'global', 'final'], 0,
    'A static field belongs to the class, so all objects share it.',
    ['It belongs to the class.', 'Six letters.']),
  ty(s(1), 8, 'Type the keyword that hides a field from other classes.', ['____ int balance;'],
    ['private'],
    'private makes the field usable only inside its class.',
    ['The opposite of public.', 'Seven letters.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints 7.',
    ['class P {', '  private int x;', '  void setX(int x) {', '    this.x = x;', '  }', '  int getX() {', '    return x;', '  }', '}', 'P p = new P();', 'p.setX(7);', 'System.out.println(p.getX());'],
    'Define the class, create the object, set the value, then print it.',
    ['The class comes first.', 'Set before you get.']),
  gr(s(1), 10, 'Tap every true statement.',
    [
      ['private fields can only be used inside their class', true],
      ['A getter reads a private field', true],
      ['static members belong to the class', true],
      ['Every object has its own copy of a static field', false],
      ['private means anyone can use it', false],
      ['A setter can change a private field', true],
    ],
    'A static field is shared by all objects and private means only the class itself can use it.',
    ['Think about who can see a private field.', 'static means shared.']),
];

module.exports = { lessons, puzzles };
