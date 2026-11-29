const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_beg_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: First Web Page',
    explanation:
      'The boss mixes page structure, text, links, images, lists, CSS selectors, colors and the box model. Read each snippet carefully: check the tags are paired, the attributes are in the right tag and the CSS has braces, colons and semicolons.',
    example: ['<html>', '<head><style>p { color: red; }</style></head>', '<body><p>Hi</p></body>', '</html>'],
    output: ['a red paragraph Hi'],
    tip: 'Tags in pairs, braces in pairs.',
  },
};

const puzzles = [
  po(s(7), 1, 'How does Hi look?', ['<p class="big">Hi</p>', '.big { font-size: 30px; }'],
    ['Normal size', 'Large text', 'A heading', 'Hidden'], 1,
    'The class selector .big matches the paragraph, so its font size is 30px.',
    ['The class matches.', 'font-size sets the size.']),
  po(s(7), 2, 'What color is the text?', ['<p class="a">Hi</p>', 'p { color: red; }', '.a { color: blue; }'],
    ['Red', 'Blue', 'Black', 'Green'], 1,
    'A class selector beats a tag selector, so blue wins.',
    ['Both rules match.', 'A class is stronger than a tag.']),
  po(s(7), 3, 'What is the total width of the box (default sizing), not counting margin?', ['.box { width: 200px; padding: 20px; }'],
    ['200px', '220px', '240px', '260px'], 2,
    'Padding on both sides adds 40px: 200 + 20 + 20 = 240px.',
    ['Add the padding twice.', '200 + 40.']),
  po(s(7), 4, 'What does the browser show?', ['<ol>', '  <li>X</li>', '  <li>Y</li>', '</ol>'],
    ['Bullets for X and Y', '1. X and 2. Y', 'XY on one line', 'Nothing'], 1,
    'ol makes a numbered list.',
    ['ol means ordered.', 'It counts the items.']),
  po(s(7), 5, 'The file logo.png is missing. What does the visitor see?', ['<img src="logo.png" alt="Logo">'],
    ['Nothing at all', 'The alt text Logo', 'The file name', 'An error page'], 1,
    'When an image cannot load, browsers show the alt text instead.',
    ['alt is the alternative.', 'It is a text fallback.']),
  fb(s(7), 6, 'Fill the blank so the link has an address.', ['<a ____="page.html">Go</a>'],
    ['href', 'src', 'link', 'to'], 0,
    'href holds the address of a link.',
    ['Four letters.', 'It starts with h.']),
  fb(s(7), 7, 'Fill the blank to add space outside the border.', ['.box { ____: 10px; }'],
    ['margin', 'padding', 'gap', 'space'], 0,
    'margin is the space outside the border.',
    ['It is outside, not inside.', 'Six letters.']),
  ty(s(7), 8, 'Type the tag name of the biggest heading (just the letters and number).', ['<____>Title</____>'],
    ['h1'],
    'h1 is the biggest and most important heading.',
    ['It is two characters.', 'The number is the smallest one.'],
    'Type the tag name'),
  dr(s(7), 9, 'Put the lines in order to make a page with a red paragraph.',
    ['<!DOCTYPE html>', '<html>', '<head>', '<style>', '  p { color: red; }', '</style>', '</head>', '<body>', '  <p>Hi</p>', '</body>', '</html>'],
    'The doctype and html first, the style inside head, and then the body with the paragraph.',
    ['The style goes in head.', 'Close tags in reverse order.']),
  gr(s(7), 10, 'Tap every valid snippet.',
    [
      ['<p>Hello</p>', true],
      ['<p>Hello<p>', false],
      ['<img src="a.png" alt="A">', true],
      ['p { color: red; }', true],
      ['p { color = red; }', false],
      ['<a link="x.html">Go</a>', false],
    ],
    'Paragraphs need a closing tag, CSS needs a colon and links need href.',
    ['Is every tag closed?', 'Check the colon and the attribute names.']),
];

module.exports = { lessons, puzzles };
