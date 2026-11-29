const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_adv_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Lambdas and Algorithms',
    explanation:
      'A lambda is a small unnamed function: [](int n) { return n * 2; }. The square brackets can capture a variable from outside, like [k]. With #include <algorithm> you get ready made tools that work on a vector with begin() and end(): sort(v.begin(), v.end()) puts it in order, and count_if(v.begin(), v.end(), test) counts the items that pass a test. Give sort a lambda to change the order.',
    example: ['vector<int> v = {3, 1, 2};', 'sort(v.begin(), v.end());', 'cout << v[0] << endl;', 'auto dbl = [](int n) { return n * 2; };', 'cout << dbl(4) << endl;'],
    output: ['1', '8'],
    tip: 'sort changes the vector itself. It does not return a new one.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this code print?', ['auto dbl = [](int n) { return n * 2; };', 'cout << dbl(4) << endl;'],
    ['4', '8', 'n * 2', 'Error'], 1,
    'The lambda doubles its argument, so dbl(4) is 8.',
    ['n is 4.', 'Double it.']),
  po(s(4), 2, 'What does this code print?', ['vector<int> v = {3, 1, 2};', 'sort(v.begin(), v.end());', 'cout << v[0] << endl;'],
    ['3', '1', '2', 'Error'], 1,
    'After sorting from small to big, the first item is 1.',
    ['sort puts the smallest first.', 'The vector is now 1, 2, 3.']),
  po(s(4), 3, 'What does this code print?', ['vector<int> v = {3, 1, 2};', 'sort(v.begin(), v.end(), [](int a, int b) { return a > b; });', 'cout << v[0] << endl;'],
    ['1', '2', '3', 'Error'], 2,
    'The lambda sorts from big to small, so the first item is 3.',
    ['a > b puts bigger items first.', 'The vector is now 3, 2, 1.']),
  po(s(4), 4, 'What does this code print?', ['vector<int> v = {1, 2, 3};', 'cout << count_if(v.begin(), v.end(), [](int n) { return n > 1; }) << endl;'],
    ['1', '2', '3', 'Error'], 1,
    'Two items, 2 and 3, are bigger than 1.',
    ['Which numbers are above 1?', 'count_if counts them.']),
  po(s(4), 5, 'What does this code print?', ['int k = 10;', 'auto add = [k](int n) { return n + k; };', 'cout << add(5) << endl;'],
    ['5', '10', '15', 'Error'], 2,
    'The lambda captured k = 10, so add(5) is 5 + 10.',
    ['[k] captures the variable.', '5 + 10.']),
  fb(s(4), 6, 'Fill the blank to start a lambda.', ['auto dbl = ____(int n) { return n * 2; };'],
    ['[]', '()', '{}', '<>'], 0,
    'A lambda starts with square brackets.',
    ['They are the capture brackets.', 'Two characters.']),
  fb(s(4), 7, 'Fill the blank to sort the vector.', ['vector<int> v = {3, 1, 2};', '____(v.begin(), v.end());'],
    ['sort', 'order', 'arrange', 'sorted'], 0,
    'sort puts the items of a range in order.',
    ['It is in <algorithm>.', 'Four letters.']),
  ty(s(4), 8, 'Type the function that counts the items that pass a test.', ['cout << ____(v.begin(), v.end(), [](int n) { return n > 1; }) << endl;'],
    ['count_if'],
    'count_if counts the items for which the test is true.',
    ['It has an underscore.', 'Think count and if.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the lines in order so the code prints 1.',
    ['vector<int> v = {3, 1, 2};', 'sort(v.begin(), v.end());', 'cout << v[0] << endl;'],
    'Create the vector, sort it, then print the first item.',
    ['Sort before you read.', 'Print comes last.']),
  gr(s(4), 10, 'Tap every true statement.',
    [
      ['A lambda is a small unnamed function', true],
      ['[] starts a lambda', true],
      ['sort puts items in order', true],
      ['A lambda must have a name', false],
      ['[k] lets a lambda use the variable k', true],
      ['sort returns a new vector', false],
    ],
    'Lambdas do not need a name and sort changes the original vector.',
    ['That is what unnamed means.', 'sort works in place.']),
];

module.exports = { lessons, puzzles };
