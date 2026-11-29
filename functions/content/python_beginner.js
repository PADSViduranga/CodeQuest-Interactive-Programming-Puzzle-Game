const { po, fb, ty, dr, gr } = require('./helpers');

const s = (n) => `py_beg_s${n}`;

const stages = [
  { id: s(1), title: 'Hello, World', subtitle: 'Print your first line', unlockXp: 0 },
  { id: s(2), title: 'Variables', subtitle: 'Store and name values', unlockXp: 150 },
  { id: s(3), title: 'Numbers and Math', subtitle: 'Calculate with Python', unlockXp: 300 },
  { id: s(4), title: 'Strings', subtitle: 'Work with text', unlockXp: 450 },
  { id: s(5), title: 'Conditions', subtitle: 'Make decisions with if', unlockXp: 600 },
  { id: s(6), title: 'Loops', subtitle: 'Repeat code', unlockXp: 750 },
  { id: s(7), title: 'Boss: The Basics', subtitle: 'Beat the first boss', unlockXp: 900, isBoss: true },
];

const lessons = {
  [s(1)]: {
    title: 'Hello, World',
    explanation: 'print() shows text on the screen. Text goes inside quotes. A line that starts with # is a comment, a note that Python ignores. This is how every programmer starts.',
    example: ['# my first program', 'print("Hello, World!")'],
    output: ['Hello, World!'],
    tip: 'Forget the quotes and Python thinks the words are names, not text.',
  },
};

const puzzles = [
  // Stage 1: Hello, World
  po(s(1), 1, 'What does this code print?', ['print("Hi there")'],
    ['Hi there', '"Hi there"', 'hi there', 'Error'], 0,
    'print() shows the text without the quotes.',
    ['The quotes mark the text but are not part of it.', 'Look at what is inside the brackets.']),
  po(s(1), 2, 'What does this code print?', ['print(5)'],
    ['five', '5', '"5"', 'Error'], 1,
    'print() can show numbers too. It prints 5.',
    ['A number does not need quotes.', 'Nothing is turned into words.']),
  po(s(1), 3, 'What does this code print?', ['print("Hello" + "World")'],
    ['Hello World', 'HelloWorld', 'Hello + World', 'Error'], 1,
    '+ joins two pieces of text with nothing in between.',
    ['+ glues the text together.', 'Is there a space inside either quote?']),
  po(s(1), 4, 'What does this code print?', ['# print("Secret")', 'print("Visible")'],
    ['Secret', 'Secret then Visible', 'Visible', 'Nothing'], 2,
    'A line that starts with # is a comment. Python ignores it.',
    ['Which line starts with #?', 'Comments are notes for people.']),
  po(s(1), 5, 'What does this code print?', ['print("A")', 'print("B")'],
    ['AB on one line', 'A then B on separate lines', 'A B on one line', 'Error'], 1,
    'Each print() starts a new line.',
    ['Each print() ends with a new line.', 'Count how many print() calls there are.']),
  fb(s(1), 6, 'Fill the blank so the code shows Hello, World!', ['____("Hello, World!")'],
    ['show', 'echo', 'print', 'say'], 2,
    'print() is the function that shows text on the screen.',
    ['Which word did you see in the lesson?', 'Python has no show or say function.']),
  fb(s(1), 7, 'Fill the blank to turn the first line into a comment.', ['____ This line is ignored', 'print("Hi")'],
    ['//', '#', '--', '/*'], 1,
    'Python comments start with #.',
    ['It is not the symbol used in C or Java.', 'It is the hash sign.']),
  ty(s(1), 8, 'Type the missing word so the code shows Python rocks.', ['____("Python rocks")'],
    ['print'],
    'print() shows text on the screen.',
    ['It is the first function every programmer learns.', 'Five letters, all lowercase.'],
    'Type the missing word'),
  dr(s(1), 9, 'Put the lines in order so the code prints Start, Middle, End.',
    ['print("Start")', 'print("Middle")', 'print("End")'],
    'Python runs the lines from top to bottom, in order.',
    ['Python reads from the top.', 'Start comes first.']),
  gr(s(1), 10, 'Tap every line that is a valid print statement.',
    [
      ['print("Hi")', true],
      ['print("Hi)', false],
      ['print(42)', true],
      ['Print("Hi")', false],
      ['print("a" + "b")', true],
      ['print "Hi"', false],
    ],
    'Python is case sensitive (print, not Print), text needs a closing quote, and print needs brackets.',
    ['Check the capital letters.', 'Check the quotes and the brackets.']),
];

// content/parts: one file per extra stage
for (const f of require("fs").readdirSync(__dirname + "/parts").filter((x) => x.startsWith("py_beg_")).sort()) {
  const p = require("./parts/" + f);
  Object.assign(lessons, p.lessons);
  puzzles.push(...p.puzzles);
}

module.exports = { language: 'python', level: 'beginner', stages, lessons, puzzles };
