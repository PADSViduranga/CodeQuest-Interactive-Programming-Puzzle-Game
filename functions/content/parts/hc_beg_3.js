const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_beg_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Images and Lists',
    explanation:
      'The <img> tag shows a picture and needs no closing tag. src holds the file address and alt holds text that is shown if the picture fails and is read out by screen readers. A bulleted list uses <ul> and a numbered list uses <ol>. Each item inside is an <li>.',
    example: ['<img src="cat.png" alt="A cat">', '<ul>', '  <li>Apples</li>', '  <li>Pears</li>', '</ul>', '<ol>', '  <li>First</li>', '  <li>Second</li>', '</ol>'],
    output: ['a cat picture', 'a bulleted list', 'a numbered list'],
    tip: 'ul is bullets (unordered), ol is numbers (ordered).',
  },
};

const puzzles = [
  po(s(3), 1, 'What does the browser show?', ['<ul>', '  <li>A</li>', '  <li>B</li>', '</ul>'],
    ['A and B as a numbered list', 'A and B as a bulleted list', 'AB on one line', 'Nothing'], 1,
    'ul makes a bulleted list and each li is one bullet.',
    ['ul means unordered.', 'Each li is one item.']),
  po(s(3), 2, 'What does the browser show?', ['<ol>', '  <li>A</li>', '  <li>B</li>', '</ol>'],
    ['Bullets for A and B', '1. A and 2. B', 'A and B with no markers', 'Nothing'], 1,
    'ol makes a numbered list.',
    ['ol means ordered.', 'It counts the items.']),
  po(s(3), 3, 'What does the alt text do?', ['<img src="cat.png" alt="A cat">'],
    ['Makes the picture bigger', 'Shows text if the image fails and helps screen readers', 'Sets the file name', 'Adds a border'], 1,
    'alt gives a text description for when the image does not load and for screen readers.',
    ['It is an alternative.', 'Think about accessibility.']),
  po(s(3), 4, 'How many items are in this list?', ['<ul>', '  <li>1</li>', '  <li>2</li>', '  <li>3</li>', '</ul>'],
    ['1', '2', '3', '4'], 2,
    'There are three li tags, so three items.',
    ['Count the li tags.', 'ul is only the container.']),
  po(s(3), 5, 'What number does Z get?', ['<ol>', '  <li>X</li>', '  <li>Y</li>', '  <li>Z</li>', '</ol>'],
    ['1', '2', '3', 'No number'], 2,
    'Z is the third item in a numbered list.',
    ['Count from the top.', 'X is 1.']),
  fb(s(3), 6, 'Fill the blank so the image has an address.', ['<img ____="cat.png" alt="Cat">'],
    ['src', 'href', 'link', 'file'], 0,
    'src holds the address of the image file.',
    ['It stands for source.', 'Three letters.']),
  fb(s(3), 7, 'Fill the blank to start a bulleted list.', ['<____>', '  <li>A</li>', '</ul>'],
    ['ul', 'ol', 'li', 'list'], 0,
    'The closing tag is </ul>, so the opening tag is <ul>.',
    ['Match the closing tag.', 'It is two letters.']),
  ty(s(3), 8, 'Type the attribute that gives an image a text alternative.', ['<img src="cat.png" ____="A cat">'],
    ['alt'],
    'alt holds the alternative text for an image.',
    ['Three letters.', 'It stands for alternative.'],
    'Type the attribute name'),
  dr(s(3), 9, 'Put the lines in order to make a bulleted list of fruit.',
    ['<ul>', '  <li>Apples</li>', '  <li>Pears</li>', '</ul>'],
    'The ul opens, the li items go inside, and then it closes.',
    ['The ul opens first.', 'The ul closes last.']),
  gr(s(3), 10, 'Tap every statement that is true.',
    [
      ['ul makes a bulleted list', true],
      ['ol makes a numbered list', true],
      ['li is one item in a list', true],
      ['ul makes a numbered list', false],
      ['img needs a closing tag </img>', false],
      ['alt text helps people using screen readers', true],
    ],
    'ul is bulleted, ol is numbered, and img is a tag with no closing tag.',
    ['u is for unordered.', 'img stands alone.']),
];

module.exports = { lessons, puzzles };
