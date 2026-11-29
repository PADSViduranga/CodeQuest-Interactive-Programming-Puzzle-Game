const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_adv_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Comprehensions',
    explanation:
      'A list comprehension builds a list in one line: [n * 2 for n in nums]. Add an if at the end to keep only some items: [n for n in nums if n > 2]. The same idea works for dictionaries: {n: n * n for n in range(3)}.',
    example: ['nums = [1, 2, 3, 4]', 'print([n * 2 for n in nums])', 'print([n for n in nums if n > 2])', 'print({n: n * n for n in range(3)})'],
    output: ['[2, 4, 6, 8]', '[3, 4]', '{0: 0, 1: 1, 2: 4}'],
    tip: 'Read it like English: give me n * 2 for each n in nums.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this code print?', ['print([n * 2 for n in [1, 2, 3]])'],
    ['[1, 2, 3]', '[2, 4, 6]', '[2, 4, 6, 8]', 'Error'], 1,
    'Each number is doubled and collected into a new list.',
    ['The part before for is the result.', 'Double every item.']),
  po(s(1), 2, 'What does this code print?', ['print([n for n in range(6) if n % 2 == 0])'],
    ['[0, 2, 4]', '[1, 3, 5]', '[0, 1, 2, 3, 4, 5]', '[2, 4]'], 0,
    'Only the even numbers pass the if test.',
    ['The if keeps only some items.', 'Even numbers have no remainder.']),
  po(s(1), 3, 'What does this code print?', ['print([c.upper() for c in "abc"])'],
    ["['A', 'B', 'C']", 'ABC', "['a', 'b', 'c']", 'Error'], 0,
    'Each letter is made uppercase and put in a list.',
    ['A string can be looped over.', 'The result is a list.']),
  po(s(1), 4, 'What does this code print?', ['print({n: n * n for n in range(3)})'],
    ['{0: 0, 1: 1, 2: 4}', '{1: 1, 2: 4, 3: 9}', '[0, 1, 4]', '{0, 1, 4}'], 0,
    'It makes a dictionary that pairs each number with its square.',
    ['Curly brackets with a colon make a dictionary.', 'range(3) is 0, 1, 2.']),
  po(s(1), 5, 'What does this code print?', ['print(len([x for x in range(10) if x > 6]))'],
    ['3', '4', '7', 'Error'], 0,
    'Only 7, 8 and 9 are bigger than 6.',
    ['List the numbers above 6.', 'range(10) stops at 9.']),
  fb(s(1), 6, 'Fill the blank so the list holds the squares 0, 1, 4, 9.', ['squares = [n ____ 2 for n in range(4)]'],
    ['**', '*', '//', '%'], 0,
    'n ** 2 is n squared. n * 2 would double it.',
    ['You need the power operator.', 'Two stars.']),
  fb(s(1), 7, 'Fill the blank so only the numbers above 2 are kept.', ['nums = [1, 2, 3, 4]', 'big = [n for n in nums ____ n > 2]'],
    ['if', 'when', 'where', 'and'], 0,
    'The condition at the end of a comprehension starts with if.',
    ['It is the same word as in a normal if.', 'Two letters.']),
  ty(s(1), 8, 'Type the keyword that is missing from the comprehension.', ['print([n * 3 ____ n in [1, 2]])'],
    ['for'],
    'Every comprehension has a for part.',
    ['It is the same word as in a loop.', 'Three letters.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints [2, 4, 6].',
    ['nums = [1, 2, 3]', 'doubled = [n * 2 for n in nums]', 'print(doubled)'],
    'Make nums, build doubled from it, then print.',
    ['nums is used in line two.', 'Print comes last.']),
  gr(s(1), 10, 'Tap every comprehension that gives [1, 2, 3].',
    [
      ['[n for n in [1, 2, 3]]', true],
      ['[n + 1 for n in [0, 1, 2]]', true],
      ['[n for n in range(1, 4)]', true],
      ['[n for n in range(3)]', false],
      ['[n * 2 for n in [1, 2, 3]]', false],
      ['[n for n in [1, 2, 3, 4] if n < 4]', true],
    ],
    'range(3) gives 0, 1, 2 and doubling gives 2, 4, 6.',
    ['Work out each list.', 'range stops before the end number.']),
];

module.exports = { lessons, puzzles };
