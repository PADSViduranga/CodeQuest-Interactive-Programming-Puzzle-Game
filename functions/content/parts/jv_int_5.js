const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_int_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'String Methods',
    explanation:
      'Strings come with many methods. trim() removes spaces from both ends, substring(1, 3) takes the letters from position 1 up to (not including) 3, indexOf("n") gives the position of the first match (or -1), replace("a", "o") swaps parts, split(",") cuts text into an array, contains("ell") and startsWith("sc") check the text, and toUpperCase() and toLowerCase() change the case.',
    example: ['System.out.println("  hi  ".trim());', 'System.out.println("Hello".substring(1, 3));', 'System.out.println("a,b,c".split(",").length);'],
    output: ['hi', 'el', '3'],
    tip: 'String methods return a new String. The original does not change.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['System.out.println("  hi  ".trim());'],
    ['hi, with no extra spaces', 'hi, with the spaces kept', 'HI', 'Error'], 0,
    'trim() removes the spaces at both ends.',
    ['trim means cut the edges.', 'Only the ends are trimmed.']),
  po(s(5), 2, 'What does this code print?', ['System.out.println("Hello".substring(1, 3));'],
    ['He', 'el', 'ell', 'Hel'], 1,
    'It takes positions 1 and 2, which are e and l. The end position is not included.',
    ['Positions start at 0.', 'The end is not included.']),
  po(s(5), 3, 'What does this code print?', ['System.out.println("banana".indexOf("n"));'],
    ['1', '2', '3', '-1'], 1,
    'The first n is at position 2 (b-a-n).',
    ['Positions start at 0.', 'b is 0, a is 1.']),
  po(s(5), 4, 'What does this code print?', ['System.out.println("banana".replace("a", "o"));'],
    ['bonono', 'bonana', 'banono', 'Error'], 0,
    'replace swaps every a for an o.',
    ['It replaces all of them.', 'Count the a letters.']),
  po(s(5), 5, 'What does this code print?', ['System.out.println("a,b,c".split(",").length);'],
    ['1', '3', '5', 'Error'], 1,
    'split(",") cuts the text at the commas into 3 parts.',
    ['The result is an array.', 'Count the letters between commas.']),
  fb(s(5), 6, 'Fill the blank so the code prints true.', ['System.out.println("script".____("scr"));'],
    ['startsWith', 'toUpperCase', 'split', 'trim'], 0,
    'startsWith checks if the text begins with the given part.',
    ['You are checking the beginning.', 'It is one word in camelCase.']),
  fb(s(5), 7, 'Fill the blank so the code prints true.', ['System.out.println("hello".____("ell"));'],
    ['contains', 'has', 'includes', 'in'], 0,
    'contains checks if the text has the part inside it.',
    ['You are checking the middle.', 'Eight letters.']),
  ty(s(5), 8, 'Type the method that makes the text lowercase.', ['System.out.println("HELLO".____());'],
    ['toLowerCase'],
    'toLowerCase() turns every letter into a small letter.',
    ['The opposite of toUpperCase.', 'It starts with to.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints HI SAM.',
    ['String name = "sam";', 'String text = "hi " + name;', 'System.out.println(text.toUpperCase());'],
    'Make name, build the text, then print it in capitals.',
    ['name is used in line two.', 'Print comes last.']),
  gr(s(5), 10, 'Tap every line that prints Hi.',
    [
      ['System.out.println("Hi".trim());', true],
      ['System.out.println(" Hi ".trim());', true],
      ['System.out.println("hi".replace("h", "H"));', true],
      ['System.out.println("HI".toLowerCase());', false],
      ['System.out.println("Hi".toUpperCase());', false],
      ['System.out.println("H" + "i");', true],
    ],
    '"HI".toLowerCase() gives hi and "Hi".toUpperCase() gives HI.',
    ['Check the case of the result.', 'Work out each line.']),
];

module.exports = { lessons, puzzles };
