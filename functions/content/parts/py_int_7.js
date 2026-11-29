const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_int_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Data Wrangler',
    explanation:
      'Time to use everything from this level: lists, dictionaries, functions, loops, string methods, tuples and sets. Take it one line at a time and write down the value of each variable.',
    example: ['def total(nums):', '    result = 0', '    for n in nums:', '        result = result + n', '    return result', 'print(total([1, 2, 3]))'],
    output: ['6'],
    tip: 'Break a hard question into small steps and work each one out.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['data = [3, 1, 2]', 'data.append(4)', 'print(len(data))'],
    ['3', '4', '5', 'Error'], 1,
    'The list had 3 items and append added a fourth.',
    ['append adds one item.', 'Count after adding.']),
  po(s(7), 2, 'What does this code print?', ['d = {"a": 1}', 'd["a"] = d["a"] + 1', 'print(d)'],
    ["{'a': 1}", "{'a': 2}", "{'a': 3}", 'Error'], 1,
    'The value under "a" becomes 1 + 1 = 2.',
    ['The old value is read first.', 'Then 1 is added to it.']),
  po(s(7), 3, 'What does this code print?', ['def f(n):', '    return n % 2 == 0', 'print(f(4))'],
    ['4', 'True', 'False', 'Error'], 1,
    '4 % 2 is 0, so the comparison is True and the function returns True.',
    ['4 is an even number.', 'The function returns a True or False value.']),
  po(s(7), 4, 'What does this code print?', ['words = "red green blue".split()', 'print(len(words))'],
    ['1', '3', '14', 'Error'], 1,
    'split() cuts the text at the spaces into 3 words.',
    ['split with no argument cuts at spaces.', 'Count the colours.']),
  po(s(7), 5, 'What does this code print?', ['print(len(set([1, 2, 2, 3, 3, 3])))'],
    ['6', '3', '2', 'Error'], 1,
    'The set keeps only 1, 2 and 3.',
    ['Sets remove duplicates.', 'Count the different values.']),
  fb(s(7), 6, 'Fill the blank so the function gives back the bigger number.', ['def bigger(a, b):', '    if a > b:', '        ____ a', '    return b'],
    ['return', 'print', 'break', 'continue'], 0,
    'return sends a back when it is bigger. Otherwise the last line returns b.',
    ['The function must give a value back.', 'Six letters.']),
  fb(s(7), 7, 'Fill the blank so the loop adds only the even numbers.', ['total = 0', 'for n in [1, 2, 3, 4]:', '    if n % 2 ____ 0:', '        total = total + n', 'print(total)'],
    ['==', '!=', '=', '>'], 0,
    'n % 2 == 0 is True for even numbers, so total is 2 + 4 = 6.',
    ['Even numbers leave no remainder.', 'You are comparing two values.']),
  ty(s(7), 8, 'Type what the code prints.', ['d = {"x": 2, "y": 3}', 'print(d["x"] * d["y"])'],
    ['6'],
    '2 * 3 = 6.',
    ['Look up each key first.', 'Multiply the two values.'],
    'Type the answer'),
  dr(s(7), 9, 'Put the lines in order so the code prints 9.',
    ['def square(n):', '    return n * n', 'print(square(3))'],
    'Define the function first, then call it.',
    ['A function must exist before you call it.', 'The call comes last.']),
  gr(s(7), 10, 'Tap every line that is correct Python.',
    [
      ['nums = [1, 2, 3]', true],
      ['d = {"a": 1}', true],
      ['t = (1, 2)', true],
      ['def f(x)', false],
      ['for i in range(3)', false],
      ['d = {"a": 1', false],
    ],
    'The last three have a mistake: a missing colon twice and a missing closing bracket.',
    ['Look for missing colons.', 'Check that every bracket is closed.']),
];

module.exports = { lessons, puzzles };
