const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_beg_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Variables',
    explanation:
      'A variable stores a value, and in Java you must say what type of value it holds. int is a whole number, double is a number with decimals, String is text and boolean is true or false. Write the type, the name, = and the value. Put final in front to make a value that can never change.',
    example: ['int age = 15;', 'String name = "Sam";', 'age = 16;', 'System.out.println(name + " " + age);'],
    output: ['Sam 16'],
    tip: 'String starts with a capital S, but int and boolean are lowercase.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['int age = 15;', 'System.out.println(age);'],
    ['age', '15', '"age"', 'Error'], 1,
    'println(age) shows the value stored in the variable.',
    ['It shows what is inside the box.', 'Look at what age was set to.']),
  po(s(2), 2, 'What does this code print?', ['int x = 5;', 'x = 8;', 'System.out.println(x);'],
    ['5', '8', '13', 'Error'], 1,
    'A variable keeps its latest value, which is 8.',
    ['The second line replaces the first.', 'The old value is gone.']),
  po(s(2), 3, 'What does this code print?', ['String name = "Sam";', 'System.out.println("Hi " + name);'],
    ['Hi name', 'Hi Sam', 'HiSam', 'Error'], 1,
    'name holds Sam, and + joins it to "Hi " including the space.',
    ['name has no quotes, so its value is used.', 'The space is inside "Hi ".']),
  po(s(2), 4, 'What happens when this code runs?', ['final int n = 3;', 'n = 4;', 'System.out.println(n);'],
    ['It prints 4', 'It prints 3', 'A compile error because final cannot change', 'Nothing happens'], 2,
    'A final variable cannot be given a new value, so Java refuses to compile.',
    ['final means it is fixed.', 'The second line is the problem.']),
  po(s(2), 5, 'What does this code print?', ['int score = 10;', 'score = score + 5;', 'System.out.println(score);'],
    ['10', '5', '15', 'Error'], 2,
    'Java works out score + 5 first (15) and stores it back.',
    ['The right side is worked out first.', '10 + 5.']),
  fb(s(2), 6, 'Fill the blank so the variable holds a whole number.', ['____ lives = 3;'],
    ['int', 'String', 'double', 'boolean'], 0,
    'int is the type for whole numbers.',
    ['3 is a whole number.', 'Three letters.']),
  fb(s(2), 7, 'Fill the blank so the variable holds text.', ['____ city = "Paris";'],
    ['String', 'string', 'text', 'char'], 0,
    'The type for text is String, with a capital S.',
    ['Java types for objects start with a capital.', 'Six letters.']),
  ty(s(2), 8, 'Type the keyword for a true or false variable.', ['____ done = true;'],
    ['boolean'],
    'boolean holds true or false.',
    ['It is named after George Boole.', 'Seven letters.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 12.',
    ['int price = 10;', 'price = price + 2;', 'System.out.println(price);'],
    'Create the variable, change it, then print it.',
    ['A variable must exist first.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every correct variable declaration.',
    [
      ['int age = 15;', true],
      ['String name = "Sam";', true],
      ['double pi = 3.14;', true],
      ['int age = "15";', false],
      ['String name = Sam;', false],
      ['boolean ok = yes;', false],
    ],
    'An int cannot hold text, text needs quotes and a boolean must be true or false.',
    ['Check the type matches the value.', 'Text needs double quotes.']),
];

module.exports = { lessons, puzzles };
