const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_beg_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Variables',
    explanation:
      'A variable is a labelled box that stores a value. Use = to put a value in the box. You can change the value later, and print() shows what is inside. Use type() to see what kind of value a variable holds.',
    example: ['name = "Sam"', 'age = 15', 'print(name)', 'print(age + 1)'],
    output: ['Sam', '16'],
    tip: 'Names can use letters, numbers and _ but cannot start with a number or contain spaces.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this code print?', ['age = 15', 'print(age)'],
    ['age', '15', '"age"', 'Error'], 1,
    'print(age) shows the value stored in the variable, which is 15.',
    ['print shows what is inside the box.', 'Look at what age was set to.']),
  po(s(2), 2, 'What does this code print?', ['x = 5', 'x = 8', 'print(x)'],
    ['5', '8', '13', 'Error'], 1,
    'A variable keeps only its latest value, so x is 8.',
    ['The second line replaces the first.', 'The old value is gone.']),
  po(s(2), 3, 'What does this code print?', ['name = "Sam"', 'print("Hi", name)'],
    ['Hi name', 'Hi Sam', 'HiSam', 'Error'], 1,
    'print puts a space between the items, and name is replaced by Sam.',
    ['name has no quotes, so Python uses its value.', 'print adds a space between items.']),
  po(s(2), 4, 'What does this code print?', ['a = 2', 'b = 3', 'a = b', 'print(a)'],
    ['2', '3', '5', 'Error'], 1,
    'a = b copies the value of b into a, so a becomes 3.',
    ['Read the third line carefully.', 'a takes the value that b holds.']),
  po(s(2), 5, 'What does this code print?', ['score = 10', 'score = score + 5', 'print(score)'],
    ['10', '5', '15', 'Error'], 2,
    'Python works out score + 5 first (15) and then stores it back in score.',
    ['The right side is calculated first.', '10 + 5 is the new value.']),
  fb(s(2), 6, 'Fill the blank so the variable city holds the text Paris.', ['city ____ "Paris"'],
    ['=', '==', 'is', '->'], 0,
    'A single = stores a value in a variable. A double == compares two values.',
    ['One symbol stores a value.', 'It is a single equals sign.']),
  fb(s(2), 7, 'Which name can fill the blank as a valid variable name?', ['____ = 7'],
    ['my_score', '2fast', 'my-score', 'my score'], 0,
    'Names cannot start with a number, and cannot contain - or spaces. Use _ instead.',
    ['Spaces and dashes are not allowed.', 'A name cannot start with a digit.']),
  ty(s(2), 8, 'Type the function that tells you the kind of value x holds.', ['x = 4', 'print(____(x))'],
    ['type'],
    'type(x) shows the kind of value, here <class \'int\'>.',
    ['It is a four letter word.', 'It tells you the type.'],
    'Type the missing word'),
  dr(s(2), 9, 'Put the lines in order so the code prints 12.',
    ['price = 10', 'price = price + 2', 'print(price)'],
    'The variable must be created first, then changed, then printed.',
    ['A variable must exist before you use it.', 'Print comes last.']),
  gr(s(2), 10, 'Tap every valid variable name.',
    [
      ['player_name', true],
      ['1st_place', false],
      ['score2', true],
      ['my score', false],
      ['_hidden', true],
      ['total-xp', false],
    ],
    'Valid names use letters, numbers and _ and do not start with a number.',
    ['No spaces and no dashes.', 'A name cannot start with a number.']),
];

module.exports = { lessons, puzzles };
