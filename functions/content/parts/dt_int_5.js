const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_int_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'String Methods',
    explanation:
      'Strings have many handy methods. trim() removes spaces from both ends, split() cuts a string into a list, contains() checks for a piece of text, replaceAll() swaps text, substring(start, end) takes a slice (the end is not included), startsWith() checks the beginning and a list can be joined back with join(). Strings never change, each method gives back a new string.',
    example: ['print("  hi  ".trim());', 'print("a,b,c".split(","));', 'print("hello".replaceAll("l", "L"));', 'print(["a", "b"].join("-"));'],
    output: ['hi', '[a, b, c]', 'heLLo', 'a-b'],
    tip: 'substring(1, 3) takes positions 1 and 2, not 3.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['print("  hi  ".trim());'],
    ['  hi  ', 'hi', 'h i', 'Error'], 1,
    'trim() removes the spaces from both ends.',
    ['The spaces at the ends go.', 'Only the ends are trimmed.']),
  po(s(5), 2, 'What does this code print?', ['print("a,b,c".split(","));'],
    ['a,b,c', '[a, b, c]', '[abc]', 'Error'], 1,
    'split() cuts the text at each comma and gives a list of 3 pieces.',
    ['It cuts at the comma.', 'The result is a list.']),
  po(s(5), 3, 'What does this code print?', ['print("hello".contains("ell"));'],
    ['ell', 'true', 'false', '1'], 1,
    '"ell" appears inside "hello", so contains() gives true.',
    ['Is ell inside hello?', 'It gives true or false.']),
  po(s(5), 4, 'What does this code print?', ['print("hello".replaceAll("l", "L"));'],
    ['heLlo', 'heLLo', 'hello', 'HELLO'], 1,
    'replaceAll() changes every l, so both become L.',
    ['All matches are replaced.', 'There are two l letters.']),
  po(s(5), 5, 'What does this code print?', ['print("hello".substring(1, 3));'],
    ['he', 'el', 'ell', 'hel'], 1,
    'It takes positions 1 and 2, which are e and l. The end position 3 is not included.',
    ['Start at position 1.', 'Stop before position 3.']),
  fb(s(5), 6, 'Fill the blank so the code checks if the word begins with h.', ['print("hello".____("h"));'],
    ['startsWith', 'beginsWith', 'first', 'starts'], 0,
    'startsWith() checks the beginning of a string.',
    ['It describes the start.', 'It begins with starts.']),
  fb(s(5), 7, 'Fill the blank so the code prints a-b.', ['print(["a", "b"].____("-"));'],
    ['join', 'split', 'add', 'concat'], 0,
    'join() glues the items of a list together with the separator.',
    ['It puts the items together.', 'A four letter word.']),
  ty(s(5), 8, 'Type the method that removes spaces from both ends of a string.', ['print("  hi  ".____());'],
    ['trim'],
    'trim() removes spaces from the start and the end.',
    ['Four letters.', 'Lowercase.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints SAM.',
    ['String raw = "  sam  ";', 'String clean = raw.trim();', 'print(clean.toUpperCase());'],
    'Create the text, trim it, then make it uppercase and print.',
    ['The text comes first.', 'Trim before you print.']),
  gr(s(5), 10, 'Tap every expression that equals "ab".',
    [
      ['"a" + "b"', true],
      ['"AB".toLowerCase()', true],
      ['"xab".substring(1)', true],
      ['["a", "b"].join()', true],
      ['"abc".substring(0, 1)', false],
      ['"ba".toUpperCase()', false],
    ],
    '"abc".substring(0, 1) gives "a" and "ba".toUpperCase() gives "BA".',
    ['Work each one out.', 'Check the letters and the case.']),
];

module.exports = { lessons, puzzles };
