const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_adv_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Java Master',
    explanation:
      'The final boss uses everything from this level: encapsulation, inheritance, interfaces, exceptions, maps and sets, and lambdas with streams. Read slowly, trace each variable and take the questions one step at a time.',
    example: ['HashSet<Integer> s = new HashSet<>();', 's.add(2);', 's.add(2);', 'System.out.println(s.size());'],
    output: ['1'],
    tip: 'Break each question into small steps and work out the inside parts first.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['List<Integer> l = List.of(1, 2, 3);', 'System.out.println(l.stream().filter(n -> n > 1).count());'],
    ['1', '2', '3', 'Error'], 1,
    'filter keeps 2 and 3, and count gives 2.',
    ['Which numbers are above 1?', 'count counts what is left.']),
  po(s(7), 2, 'What does this code print?', ['class A {', '  private int v;', '  A(int v) {', '    this.v = v;', '  }', '  int dbl() {', '    return v * 2;', '  }', '}', 'System.out.println(new A(4).dbl());'],
    ['4', '8', 'A', 'Error'], 1,
    'The object stores 4 in its private field and dbl returns it doubled.',
    ['v is 4.', 'Double it.']),
  po(s(7), 3, 'What does this code print?', ['try {', '  Integer.parseInt("x1");', '} catch (NumberFormatException e) {', '  System.out.println("bad");', '}'],
    ['x1', 'bad', 'A crash', 'Nothing'], 1,
    '"x1" is not a number, so parseInt throws and catch runs.',
    ['parseInt needs digits.', 'The catch block runs.']),
  po(s(7), 4, 'What does this code print?', ['HashMap<String, Integer> m = new HashMap<>();', 'm.put("a", 1);', 'm.put("a", 5);', 'System.out.println(m.get("a"));'],
    ['1', '5', '6', 'Error'], 1,
    'The second put replaces the value for the same key.',
    ['The same key was used twice.', 'The last put wins.']),
  po(s(7), 5, 'What does this code print?', ['class A {', '  String hi() {', '    return "A";', '  }', '}', 'class B extends A {', '  String hi() {', '    return "B";', '  }', '}', 'A a = new B();', 'System.out.println(a.hi());'],
    ['A', 'B', 'AB', 'Error'], 1,
    'The object is really a B, so B\'s version of hi runs.',
    ['Look at what new creates.', 'The child version wins.']),
  fb(s(7), 6, 'Fill the blank so class B inherits from class A.', ['class B ____ A {', '}'],
    ['extends', 'implements', 'inherits', 'from'], 0,
    'extends makes a class inherit from another class.',
    ['implements is for interfaces.', 'Seven letters.']),
  fb(s(7), 7, 'Fill the blank so Cat follows the Talk interface.', ['class Cat ____ Talk {', '  public String say() { return "Meow"; }', '}'],
    ['implements', 'extends', 'inherits', 'uses'], 0,
    'A class uses implements to follow an interface.',
    ['extends is for classes.', 'Ten letters.']),
  ty(s(7), 8, 'Type what the code prints.', ['HashSet<Integer> s = new HashSet<>();', 's.add(2);', 's.add(2);', 's.add(3);', 'System.out.println(s.size());'],
    ['2'],
    'The second 2 is ignored, so the set holds 2 and 3.',
    ['Sets remove duplicates.', 'Count the different values.'],
    'Type the answer'),
  dr(s(7), 9, 'Put the lines in order so the code prints 8.',
    ['Function<Integer, Integer> dbl = n -> n * 2;', 'int r = dbl.apply(4);', 'System.out.println(r);'],
    'Create the lambda, use it, then print the result.',
    ['The lambda comes first.', 'Print comes last.']),
  gr(s(7), 10, 'Tap every line that is correct Java.',
    [
      ['Function<Integer, Integer> f = n -> n + 1;', true],
      ['class Dog extends Animal {}', true],
      ['try { run(); } catch (Exception e) {}', true],
      ['class Dog extends {}', false],
      ['try { run(); }', false],
      ['interface Talk { String say() }', false],
    ],
    'extends needs a class name, try needs a catch or finally, and the interface method needs a semicolon.',
    ['Look for something missing.', 'Every statement needs its semicolon.']),
];

module.exports = { lessons, puzzles };
