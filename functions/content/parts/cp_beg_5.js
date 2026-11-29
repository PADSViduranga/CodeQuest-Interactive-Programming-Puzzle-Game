const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_beg_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Conditions',
    explanation:
      'An if statement lets the code make a choice. The condition goes in round brackets and the code to run goes in curly brackets. else if adds another check and else runs when nothing else matched. Compare values with == (equal), != (not equal), < > <= >=. Join conditions with && (and), || (or) and ! (not). A bool prints as 1 for true and 0 for false.',
    example: ['int score = 80;', 'if (score >= 90) {', '  cout << "A" << endl;', '} else if (score >= 50) {', '  cout << "Pass" << endl;', '} else {', '  cout << "Try again" << endl;', '}'],
    output: ['Pass'],
    tip: 'One = stores a value. Two == compare values.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['int x = 7;', 'if (x > 5) {', '  cout << "big" << endl;', '} else {', '  cout << "small" << endl;', '}'],
    ['big', 'small', 'Error', 'Nothing'], 0,
    '7 is greater than 5, so the if part runs.',
    ['Is 7 more than 5?', 'else only runs when the if is false.']),
  po(s(5), 2, 'What does this code print?', ['int age = 12;', 'if (age >= 13) {', '  cout << "teen" << endl;', '} else {', '  cout << "kid" << endl;', '}'],
    ['teen', 'kid', 'Error', 'Nothing'], 1,
    '12 is not 13 or more, so the else part runs.',
    ['Is 12 at least 13?', 'The condition is false.']),
  po(s(5), 3, 'What does this code print?', ['cout << (3 != 4) << endl;'],
    ['true', '1', '0', 'Error'], 1,
    '3 is not equal to 4, so the result is true, and C++ prints true as 1.',
    ['bool prints as a number.', 'true is 1 and false is 0.']),
  po(s(5), 4, 'What does this code print?', ['int n = 0;', 'if (n > 0) {', '  cout << "positive" << endl;', '} else if (n < 0) {', '  cout << "negative" << endl;', '} else {', '  cout << "zero" << endl;', '}'],
    ['positive', 'negative', 'zero', 'Nothing'], 2,
    'n is not above 0 and not below 0, so the else part runs.',
    ['Check the first two conditions.', 'Both are false.']),
  po(s(5), 5, 'What does this code print?', ['cout << (true && false) << endl;'],
    ['1', '0', 'true', 'false'], 1,
    '&& needs both sides to be true. One is false, so the result is false, which prints as 0.',
    ['&& means and.', 'false prints as 0.']),
  fb(s(5), 6, 'Fill the blank to check if score is equal to 100.', ['if (score ____ 100) {', '  cout << "Perfect" << endl;', '}'],
    ['==', '=', '!=', '=>'], 0,
    '== compares two values. A single = would store a value.',
    ['Comparing needs two symbols.', 'Two equals signs.']),
  fb(s(5), 7, 'Fill the blank so the second case runs when the first is false.', ['if (x > 10) {', '  cout << "big" << endl;', '} ____ (x > 5) {', '  cout << "medium" << endl;', '}'],
    ['else if', 'elif', 'elseif', 'otherwise'], 0,
    'C++ writes it as two words: else if.',
    ['It is two words.', 'Python uses elif, C++ does not.']),
  ty(s(5), 8, 'Type the word that runs when no other case matches.', ['if (x > 0) {', '  cout << "pos" << endl;', '} ____ {', '  cout << "not pos" << endl;', '}'],
    ['else'],
    'else is the fallback when every if and else if was false.',
    ['It has no condition after it.', 'Four letters.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints Hot.',
    ['int temp = 30;', 'if (temp > 25) {', '  cout << "Hot" << endl;', '}'],
    'Create the variable, test it with if, then the line inside the brackets runs.',
    ['The variable comes first.', 'The closing bracket ends the if.']),
  gr(s(5), 10, 'Tap every condition that is true when x is 10.',
    [
      ['x > 5', true],
      ['x == 10', true],
      ['x != 10', false],
      ['x < 10', false],
      ['x >= 10', true],
      ['x > 10', false],
    ],
    'x is exactly 10, so it is equal to 10 but not smaller or bigger.',
    ['Try replacing x with 10.', 'Be careful with > versus >=.']),
];

module.exports = { lessons, puzzles };
