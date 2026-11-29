const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_beg_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Colors and Text',
    explanation:
      'color sets the text color and background-color sets the background. Colors can be names (red), hex codes (#ff0000, which is red, green and blue amounts) or rgb(255, 0, 0). font-size sets the size, font-weight: bold makes text bold, font-family chooses the font and text-align moves text left, center or right. Property names with two words use a hyphen.',
    example: ['body { background-color: yellow; }', 'h1 { color: #ff0000; text-align: center; }', 'p { font-size: 20px; font-weight: bold; }'],
    output: ['a yellow page', 'a centered red heading', 'big bold paragraphs'],
    tip: 'CSS uses hyphens (font-size), not camelCase.',
  },
};

const puzzles = [
  po(s(5), 1, 'What color is the paragraph text?', ['p { color: #ff0000; }'],
    ['Red', 'Green', 'Blue', 'Black'], 0,
    '#ff0000 means full red, no green and no blue.',
    ['The first pair is red.', 'ff is the maximum.']),
  po(s(5), 2, 'What does this do to the heading?', ['h1 { text-align: center; }'],
    ['Moves the heading to the left', 'Centers the heading text', 'Makes the heading bold', 'Hides the heading'], 1,
    'text-align: center puts the text in the middle of its line.',
    ['align means position.', 'center means middle.']),
  po(s(5), 3, 'How does the paragraph text look?', ['p { font-weight: bold; }'],
    ['Bold', 'Italic', 'Bigger', 'Red'], 0,
    'font-weight: bold makes the text thick.',
    ['weight is thickness.', 'bold is the keyword.']),
  po(s(5), 4, 'What does this do?', ['body { background-color: yellow; }'],
    ['Makes the text yellow', 'Makes the page background yellow', 'Makes only paragraphs yellow', 'Nothing'], 1,
    'background-color changes the background of the element, here the whole body.',
    ['It is the background, not the text.', 'body is the whole page.']),
  po(s(5), 5, 'What color is the paragraph text?', ['p { color: rgb(0, 0, 255); }'],
    ['Red', 'Green', 'Blue', 'Black'], 2,
    'rgb gives amounts of red, green and blue, and 255 in the last place is full blue.',
    ['The order is red, green, blue.', 'The last value is highest.']),
  fb(s(5), 6, 'Fill the blank to change the text size.', ['p { ____-size: 20px; }'],
    ['font', 'text', 'type', 'letter'], 0,
    'The property is font-size.',
    ['It is about the font.', 'Four letters.']),
  fb(s(5), 7, 'Fill the blank to center the text.', ['h1 { text-____: center; }'],
    ['align', 'position', 'place', 'middle'], 0,
    'The property is text-align.',
    ['It aligns the text.', 'Five letters.']),
  ty(s(5), 8, 'Type the property that sets the background color.', ['body { ____: yellow; }'],
    ['background-color'],
    'background-color sets the background of an element.',
    ['It has two words joined with a hyphen.', 'It starts with background.'],
    'Type the property name'),
  dr(s(5), 9, 'Put the lines in order to style the paragraphs.',
    ['p {', '  color: #ff0000;', '  font-size: 20px;', '  text-align: center;', '}'],
    'The selector with the opening brace first, then the declarations, then the closing brace.',
    ['The selector is first.', 'The closing brace is last.']),
  gr(s(5), 10, 'Tap every value that gives the color red.',
    [
      ['red', true],
      ['#ff0000', true],
      ['rgb(255, 0, 0)', true],
      ['#0000ff', false],
      ['rgb(0, 255, 0)', false],
      ['blue', false],
    ],
    'red can be written as a name, as #ff0000 or as rgb(255, 0, 0). The others are blue and green.',
    ['Red is the first number in rgb.', 'The first pair in a hex code is red.']),
];

module.exports = { lessons, puzzles };
