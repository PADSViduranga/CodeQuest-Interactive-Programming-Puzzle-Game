const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_beg_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Variables',
    explanation:
      'A variable stores a value. You can say the type: int is a whole number, double has decimals, String is text (with a capital S) and bool is true or false. You can also write var and let Dart work out the type, but the type can never change afterwards. final and const make a value that cannot be changed.',
    example: ['int age = 15;', 'var name = "Sam";', 'age = 16;', 'print(name + " " + age.toString());'],
    output: ['Sam 16'],
    tip: 'String starts with a capital S, but int, double and bool are lowercase.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['int age = 15;', 'print(age);'],
    ['age', '15', '"age"', 'Error'], 1,
    'print(age) shows the value stored in the variable.',
    ['It shows what is inside the box.', 'Look at what age was set to.']),
  po(s(2), 2, 'What does this code print?', ['var x = 5;', 'x = 8;', 'print(x);'],
    ['5', '8', '13', 'Error'], 1,
    'A variable keeps its latest value, which is 8.',
    ['The second line replaces the first.', 'The old value is gone.']),
  po(s(2), 3, 'What does this code print?', ['String name = "Sam";', 'print("Hi " + name);'],
    ['Hi name', 'Hi Sam', 'HiSam', 'Error'], 1,
    'name holds Sam, and + joins it to "Hi " including the space.',
    ['name has no quotes, so its value is used.', 'The space is inside "Hi ".']),
  po(s(2), 4, 'What happens when this code is compiled?', ['final n = 3;', 'n = 4;'],
    ['n becomes 4', 'n stays 3 with no problem', 'An error because a final variable cannot change', 'It prints 4'], 2,
    'A final variable can only be set once.',
    ['final means it is fixed.', 'The second line is the problem.']),
  po(s(2), 5, 'What does this code print?', ['int score = 10;', 'score = score + 5;', 'print(score);'],
    ['10', '5', '15', 'Error'], 2,
    'Dart works out score + 5 first (15) and stores it back.',
    ['The right side is worked out first.', '10 + 5.']),
  fb(s(2), 6, 'Fill the blank so the variable holds a whole number.', ['____ lives = 3;'],
    ['int', 'String', 'double', 'bool'], 0,
    'int is the type for whole numbers.',
    ['3 is a whole number.', 'Three letters.']),
  fb(s(2), 7, 'Fill the blank so the variable holds text.', ['____ city = "Paris";'],
    ['String', 'string', 'text', 'char'], 0,
    'The type for text is String, with a capital S.',
    ['Dart types for objects start with a capital.', 'Six letters.']),
  ty(s(2), 8, 'Type the keyword for a true or false variable.', ['____ done = true;'],
    ['bool'],
    'bool holds true or false.',
    ['It is short for boolean.', 'Four letters.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 12.',
    ['int price = 10;', 'price = price + 2;', 'print(price);'],
    'Create the variable, change it, then print it.',
    ['A variable must exist first.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every correct variable declaration.',
    [
      ['int age = 15;', true],
      ['String name = "Sam";', true],
      ['double pi = 3.14;', true],
      ['int age = "15";', false],
      ['String name = Sam;', false],
      ['bool ok = yes;', false],
    ],
    'An int cannot hold text, text needs quotes and a bool must be true or false.',
    ['Check the type matches the value.', 'Text needs quotes.']),
];

module.exports = { lessons, puzzles };
