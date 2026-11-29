const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `py_adv_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Files and Modules',
    explanation:
      'A module is a file of ready made code. Use import math, then math.sqrt(16), math.floor(2.9) and math.pi. You can also write from math import sqrt or import math as m. Files are opened with open(name, mode) where "r" reads, "w" writes. with open(...) as f closes the file for you. f.write() writes text, f.read() reads it all and f.readlines() gives a list of lines.',
    example: ['import math', 'print(math.sqrt(16))', 'with open("a.txt", "w") as f:', '    f.write("hi")', 'with open("a.txt") as f:', '    print(f.read())'],
    output: ['4.0', 'hi'],
    tip: 'Mode "w" erases the old file contents before writing.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['import math', 'print(math.sqrt(16))'],
    ['4', '4.0', '16', 'Error'], 1,
    'math.sqrt always gives a decimal number, so 4.0.',
    ['sqrt is the square root.', 'The answer has a decimal part.']),
  po(s(5), 2, 'What does this code print?', ['import math', 'print(math.floor(2.9))'],
    ['3', '2', '2.9', 'Error'], 1,
    'floor rounds down to the nearest whole number.',
    ['floor means down.', 'It does not round up.']),
  po(s(5), 3, 'What does this code print?', ['with open("a.txt", "w") as f:', '    f.write("hi")', 'with open("a.txt") as f:', '    print(f.read())'],
    ['a.txt', 'hi', 'Nothing', 'Error'], 1,
    'The first part writes hi into the file and the second part reads it back.',
    ['The file is written first.', 'read gives the text.']),
  po(s(5), 4, 'What does this code print?', ['from math import pi', 'print(round(pi, 2))'],
    ['3', '3.14', '3.1416', 'Error'], 1,
    'round(pi, 2) keeps 2 decimal places.',
    ['The second number is the decimal places.', 'pi is 3.14159...']),
  po(s(5), 5, 'What does this code print?', ['with open("n.txt", "w") as f:', '    f.write("a\\nb")', 'with open("n.txt") as f:', '    print(len(f.readlines()))'],
    ['1', '2', '3', 'Error'], 1,
    '\\n starts a new line, so the file has 2 lines.',
    ['\\n means new line.', 'readlines gives one item per line.']),
  fb(s(5), 6, 'Fill the blank to use the math module.', ['____ math', 'print(math.sqrt(9))'],
    ['import', 'include', 'use', 'require'], 0,
    'Python uses import.',
    ['Other languages use include.', 'Six letters.']),
  fb(s(5), 7, 'Fill the blank to open the file for writing.', ['with open("a.txt", "____") as f:', '    f.write("hi")'],
    ['w', 'r', 'read', 'open'], 0,
    'Mode "w" means write.',
    ['It is a single letter.', 'Think of write.']),
  ty(s(5), 8, 'Type the mode letter to read a file.', ['with open("a.txt", "____") as f:', '    print(f.read())'],
    ['r'],
    'Mode "r" means read.',
    ['A single letter.', 'Think of read.'],
    'Type the letter'),
  dr(s(5), 9, 'Put the lines in order so the code prints 5.',
    ['import math', 'x = math.sqrt(25)', 'print(int(x))'],
    'Import the module first, use it, then print.',
    ['import comes first.', 'int(5.0) gives 5.']),
  gr(s(5), 10, 'Tap every correct way to import.',
    [
      ['import math', true],
      ['from math import sqrt', true],
      ['import math as m', true],
      ['include math', false],
      ['using math', false],
      ['from math sqrt', false],
    ],
    'Python uses import, from ... import and as. include and using are from other languages.',
    ['Look for the Python keywords.', 'from needs the word import.']),
];

module.exports = { lessons, puzzles };
