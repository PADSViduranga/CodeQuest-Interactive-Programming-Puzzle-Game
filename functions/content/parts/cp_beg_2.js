const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_beg_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Variables',
    explanation:
      'A variable stores a value, and in C++ you must say what type it holds. int is a whole number, double is a number with decimals, string is text, bool is true or false and char is one letter. Write the type, the name, = and the value. Put const in front to make a value that can never change.',
    example: ['int age = 15;', 'string name = "Sam";', 'age = 16;', 'cout << name << " " << age << endl;'],
    output: ['Sam 16'],
    tip: 'string is all lowercase in C++.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['int age = 15;', 'cout << age << endl;'],
    ['age', '15', '"age"', 'Error'], 1,
    'cout << age shows the value stored in the variable.',
    ['It shows what is inside the box.', 'Look at what age was set to.']),
  po(s(2), 2, 'What does this code print?', ['int x = 5;', 'x = 8;', 'cout << x << endl;'],
    ['5', '8', '13', 'Error'], 1,
    'A variable keeps its latest value, which is 8.',
    ['The second line replaces the first.', 'The old value is gone.']),
  po(s(2), 3, 'What does this code print?', ['string name = "Sam";', 'cout << "Hi " << name << endl;'],
    ['Hi name', 'Hi Sam', 'HiSam', 'Error'], 1,
    'name holds Sam, and it is printed after "Hi ".',
    ['name has no quotes, so its value is used.', 'The space is inside "Hi ".']),
  po(s(2), 4, 'What happens when this code is compiled?', ['const int n = 3;', 'n = 4;'],
    ['n becomes 4', 'n stays 3 with no problem', 'A compile error because const cannot change', 'It prints 4'], 2,
    'A const variable cannot be given a new value.',
    ['const means constant.', 'The second line is the problem.']),
  po(s(2), 5, 'What does this code print?', ['int score = 10;', 'score = score + 5;', 'cout << score << endl;'],
    ['10', '5', '15', 'Error'], 2,
    'C++ works out score + 5 first (15) and stores it back.',
    ['The right side is worked out first.', '10 + 5.']),
  fb(s(2), 6, 'Fill the blank so the variable holds a whole number.', ['____ lives = 3;'],
    ['int', 'string', 'double', 'bool'], 0,
    'int is the type for whole numbers.',
    ['3 is a whole number.', 'Three letters.']),
  fb(s(2), 7, 'Fill the blank so the variable holds text.', ['____ city = "Paris";'],
    ['string', 'String', 'text', 'char'], 0,
    'The C++ type for text is string, all lowercase.',
    ['It is not capitalised in C++.', 'Six letters.']),
  ty(s(2), 8, 'Type the keyword for a true or false variable.', ['____ done = true;'],
    ['bool'],
    'bool holds true or false.',
    ['It is short for boolean.', 'Four letters.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 12.',
    ['int price = 10;', 'price = price + 2;', 'cout << price << endl;'],
    'Create the variable, change it, then print it.',
    ['A variable must exist first.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every correct variable declaration.',
    [
      ['int age = 15;', true],
      ['string name = "Sam";', true],
      ['double pi = 3.14;', true],
      ['int age = "15";', false],
      ['string name = Sam;', false],
      ['bool ok = yes;', false],
    ],
    'An int cannot hold text, text needs quotes and a bool must be true or false.',
    ['Check the type matches the value.', 'Text needs double quotes.']),
];

module.exports = { lessons, puzzles };
