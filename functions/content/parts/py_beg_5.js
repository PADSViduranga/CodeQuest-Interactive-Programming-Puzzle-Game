const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_beg_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Conditions',
    explanation:
      'An if statement lets the code make a choice. If the condition is True, the indented lines run. elif adds another check and else runs when nothing else matched. Compare values with == (equal), != (not equal), < > <= >=. Join conditions with and, or.',
    example: ['score = 80', 'if score >= 90:', '    print("A")', 'elif score >= 50:', '    print("Pass")', 'else:', '    print("Try again")'],
    output: ['Pass'],
    tip: 'One = stores a value. Two == compares values. Do not forget the colon at the end of the if line.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['x = 7', 'if x > 5:', '    print("big")', 'else:', '    print("small")'],
    ['big', 'small', 'Error', 'Nothing'], 0,
    '7 is greater than 5, so the if part runs.',
    ['Is 7 more than 5?', 'else only runs when the if is False.']),
  po(s(5), 2, 'What does this code print?', ['age = 12', 'if age >= 13:', '    print("teen")', 'else:', '    print("kid")'],
    ['teen', 'kid', 'Error', 'Nothing'], 1,
    '12 is not 13 or more, so the else part runs.',
    ['Is 12 at least 13?', 'The condition is False.']),
  po(s(5), 3, 'What does this code print?', ['print(3 != 4)'],
    ['True', 'False', 'Error', 'None'], 0,
    '!= means not equal, and 3 is not equal to 4, so True.',
    ['!= asks if they are different.', 'The answer is a True or False value.']),
  po(s(5), 4, 'What does this code print?', ['n = 0', 'if n > 0:', '    print("positive")', 'elif n < 0:', '    print("negative")', 'else:', '    print("zero")'],
    ['positive', 'negative', 'zero', 'Nothing'], 2,
    'n is not above 0 and not below 0, so the else part runs.',
    ['Check the first two conditions.', 'Both are False.']),
  po(s(5), 5, 'What does this code print?', ['a = True', 'b = False', 'print(a and b)'],
    ['True', 'False', 'Error', 'None'], 1,
    'and needs both sides to be True. b is False, so the result is False.',
    ['and needs both to be True.', 'One of them is False.']),
  fb(s(5), 6, 'Fill the blank to check if score is equal to 100.', ['if score ____ 100:', '    print("Perfect")'],
    ['==', '=', '!=', '=>'], 0,
    '== compares two values. A single = would store a value.',
    ['Comparing needs two symbols.', 'It is two equals signs.']),
  fb(s(5), 7, 'Fill the blank so the second case runs when the first is False.', ['if x > 10:', '    print("big")', '____ x > 5:', '    print("medium")'],
    ['elif', 'else if', 'otherwise', 'elseif'], 0,
    'Python uses the single word elif for another check.',
    ['It is a short form of else if.', 'Four letters.']),
  ty(s(5), 8, 'Type the word that runs when no other case matches.', ['if x > 0:', '    print("pos")', '____:', '    print("not pos")'],
    ['else'],
    'else is the fallback when every if and elif was False.',
    ['It has no condition after it.', 'Four letters.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints Hot.',
    ['temp = 30', 'if temp > 25:', '    print("Hot")'],
    'Create the variable, test it with if, then the indented line runs.',
    ['The variable comes first.', 'The indented line belongs to the if.']),
  gr(s(5), 10, 'Tap every condition that is True when x is 10.',
    [
      ['x > 5', true],
      ['x == 10', true],
      ['x != 10', false],
      ['x < 10', false],
      ['x >= 10', true],
      ['x > 10', false],
    ],
    'x is exactly 10, so it is not smaller or bigger than 10 and it is equal to it.',
    ['Try replacing x with 10.', 'Be careful with > versus >=.']),
];

module.exports = { lessons, puzzles };
