const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_int_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'String Methods',
    explanation:
      'Strings come with handy methods. .strip() removes spaces from both ends, .split(",") cuts text into a list, "-".join(list) glues a list into text, .replace("a", "o") swaps parts, .upper() and .lower() change the case and .startswith("py") checks the start. An f-string puts values inside text: f"Hi {name}".',
    example: ['print("  hi  ".strip())', 'print("a,b".split(","))', 'name = "Sam"', 'print(f"Hi {name}!")'],
    output: ['hi', "['a', 'b']", 'Hi Sam!'],
    tip: 'String methods return a new string. The original text does not change.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['print("  hi  ".strip())'],
    ['hi, with no extra spaces', 'hi, with the spaces kept', 'HI', 'Error'], 0,
    'strip() removes the spaces at both ends.',
    ['strip means trim.', 'Only the ends are trimmed.']),
  po(s(5), 2, 'What does this code print?', ['print("a,b,c".split(","))'],
    ["['a', 'b', 'c']", 'a b c', "['a,b,c']", 'Error'], 0,
    'split(",") cuts the text at every comma and gives a list.',
    ['The result is a list.', 'It cuts at each comma.']),
  po(s(5), 3, 'What does this code print?', ['print("-".join(["x", "y", "z"]))'],
    ['x y z', 'x-y-z', '-xyz', 'Error'], 1,
    'join glues the items together with the text before it between them.',
    ['The dash goes between the items.', 'No dash at the start or end.']),
  po(s(5), 4, 'What does this code print?', ['print("banana".replace("a", "o"))'],
    ['bonono', 'bonana', 'banono', 'Error'], 0,
    'replace swaps every a for an o.',
    ['It replaces all of them.', 'Count the a letters.']),
  po(s(5), 5, 'What does this code print?', ['name = "Sam"', 'print(f"Hi {name}!")'],
    ['Hi {name}!', 'Hi Sam!', 'Hi name!', 'Error'], 1,
    'The f before the quote lets {name} be replaced by its value.',
    ['The f in front matters.', 'The curly brackets get the value.']),
  fb(s(5), 6, 'Fill the blank so the code prints True.', ['print("python".____("py"))'],
    ['startswith', 'upper', 'split', 'join'], 0,
    'startswith checks if the text begins with the given part.',
    ['You are checking the beginning.', 'It is one word.']),
  fb(s(5), 7, 'Fill the blank to turn the text into a list of words.', ['words = "a b c".____()'],
    ['split', 'join', 'strip', 'upper'], 0,
    'split() cuts the text at the spaces and gives a list.',
    ['You want a list back.', 'Five letters.']),
  ty(s(5), 8, 'Type the method that makes the text lowercase.', ['print("HELLO".____())'],
    ['lower'],
    'lower() turns every letter into a small letter.',
    ['The opposite of upper.', 'Five letters.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints HI SAM.',
    ['name = "sam"', 'text = "hi " + name', 'print(text.upper())'],
    'Make name, build the text, then print it in capitals.',
    ['name is used in line two.', 'Print comes last.']),
  gr(s(5), 10, 'Tap every line that prints Hi.',
    [
      ['print("Hi".strip())', true],
      ['print(" Hi ".strip())', true],
      ['print("hi".replace("h", "H"))', true],
      ['print("HI".lower())', false],
      ['print("Hi".upper())', false],
      ['print("H" + "i")', true],
    ],
    '"HI".lower() gives hi and "Hi".upper() gives HI.',
    ['Check the case of the result.', 'Work out each line.']),
];

module.exports = { lessons, puzzles };
