const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_adv_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Classes and Objects',
    explanation:
      'A class is a blueprint and an object is something made from it. __init__ runs when an object is created and sets up its data. self means the object itself, so self.name = name stores data on that object. Functions inside a class are called methods and always take self first.',
    example: ['class Dog:', '    def __init__(self, name):', '        self.name = name', '    def bark(self):', '        return self.name + " says woof"', 'print(Dog("Rex").bark())'],
    output: ['Rex says woof'],
    tip: 'Each object keeps its own copy of the data.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this code print?', ['class Dog:', '    def __init__(self, name):', '        self.name = name', 'd = Dog("Rex")', 'print(d.name)'],
    ['name', 'Rex', 'Dog', 'Error'], 1,
    'The object stores "Rex" as its name.',
    ['self.name holds the value.', 'The argument was "Rex".']),
  po(s(3), 2, 'What does this code print?', ['class Counter:', '    def __init__(self):', '        self.n = 0', '    def add(self):', '        self.n = self.n + 1', 'c = Counter()', 'c.add()', 'c.add()', 'print(c.n)'],
    ['0', '1', '2', 'Error'], 2,
    'n starts at 0 and add() was called twice.',
    ['Start at 0.', 'Two calls to add.']),
  po(s(3), 3, 'What does this code print?', ['class A:', '    def hi(self):', '        return "hi"', 'print(A().hi())'],
    ['A', 'hi', 'self', 'Error'], 1,
    'A() makes an object and hi() returns the text hi.',
    ['A() creates an object.', 'The method returns a string.']),
  po(s(3), 4, 'What does this code print?', ['class Dog:', '    def __init__(self, name):', '        self.name = name', 'a = Dog("A")', 'b = Dog("B")', 'print(a.name + b.name)'],
    ['AB', 'A B', 'Dog', 'Error'], 0,
    'Each object keeps its own name. A and B are joined without a space.',
    ['Two separate objects.', '+ joins the text.']),
  po(s(3), 5, 'What does this code print?', ['class P:', '    def __init__(self):', '        self.x = 1', 'p = P()', 'p.x = 10', 'print(p.x)'],
    ['1', '10', '11', 'Error'], 1,
    'An object attribute can be changed after it is made.',
    ['The attribute was reassigned.', 'The last value wins.']),
  fb(s(3), 6, 'Fill the blank with the special method that runs when an object is made.', ['class Cat:', '    def ____(self, name):', '        self.name = name'],
    ['__init__', '__new__', '__start__', 'init'], 0,
    '__init__ sets up a new object.',
    ['It has double underscores on both sides.', 'It is short for initialise.']),
  fb(s(3), 7, 'Fill the blank with the first parameter every method needs.', ['class Cat:', '    def meow(____):', '        return "meow"'],
    ['self', 'this', 'cat', 'me'], 0,
    'Python passes the object itself as the first parameter, and it is called self.',
    ['It refers to the object.', 'Four letters.']),
  ty(s(3), 8, 'Type the keyword that starts a class.', ['____ Dog:', '    sound = "woof"'],
    ['class'],
    'class starts a class definition.',
    ['It is the word for a blueprint.', 'Five letters.'],
    'Type the missing word'),
  dr(s(3), 9, 'Put the lines in order so the code prints Rex.',
    ['class Dog:', '    def __init__(self, name):', '        self.name = name', 'print(Dog("Rex").name)'],
    'Define the class first, then make an object and print its name.',
    ['The class comes first.', 'Print comes last.']),
  gr(s(3), 10, 'Tap every statement that is true about classes.',
    [
      ['A class is a blueprint for objects', true],
      ['self refers to the current object', true],
      ['__init__ runs when an object is created', true],
      ['Objects cannot have their own data', false],
      ['Methods are defined with def', true],
      ['A class can only make one object', false],
    ],
    'A class can make many objects and each one keeps its own data.',
    ['Think about many dogs from one Dog class.', 'Objects store their own values.']),
];

module.exports = { lessons, puzzles };
