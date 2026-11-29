const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_beg_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'CSS Basics',
    explanation:
      'CSS styles the page. A rule has a selector and a block of declarations in curly braces: p { color: red; }. Each declaration is a property, a colon, a value and a semicolon. A tag name selects every element of that kind, .name selects elements with class="name" and #name selects the one element with id="name". A class beats a tag, and if two rules are equally strong the later one wins.',
    example: ['p { color: red; }', '.note { color: blue; }', '#top { color: green; }'],
    output: ['all paragraphs red', 'class note blue', 'the element with id top green'],
    tip: 'Dot for class, hash for id.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this rule do?', ['p { color: red; }'],
    ['Makes every paragraph red', 'Makes the page background red', 'Makes the first paragraph red', 'Nothing'], 0,
    'The p selector matches every paragraph and color sets the text color.',
    ['p selects paragraphs.', 'color is the text color.']),
  po(s(4), 2, 'Which element does this rule style?', ['.note { color: blue; }'],
    ['A p tag', 'An element with class="note"', 'An element with id="note"', 'A tag called note'], 1,
    'A dot selects elements by class.',
    ['The dot means class.', 'The hash means id.']),
  po(s(4), 3, 'Which element does this rule style?', ['#top { color: green; }'],
    ['Every element with class="top"', 'The element with id="top"', 'Every p tag', 'The page title'], 1,
    'A hash selects the single element with that id.',
    ['The hash means id.', 'Ids are unique.']),
  po(s(4), 4, 'What color is the text?', ['<p class="a">Hi</p>', 'p { color: red; }', '.a { color: blue; }'],
    ['Red', 'Blue', 'Black', 'Purple'], 1,
    'A class selector is stronger than a tag selector, so blue wins.',
    ['Both rules match.', 'A class is more specific than a tag.']),
  po(s(4), 5, 'What color is the text?', ['<p>Hi</p>', 'p { color: red; }', 'p { color: blue; }'],
    ['Red', 'Blue', 'Black', 'Purple'], 1,
    'The rules are equally strong, so the later one wins.',
    ['Same selector twice.', 'The last rule wins.']),
  fb(s(4), 6, 'Fill the blank to open the rule.', ['p ____ color: red; }'],
    ['{', '(', '[', '<'], 0,
    'CSS declarations go inside curly braces.',
    ['It is a curly brace.', 'The closing one is }.']),
  fb(s(4), 7, 'Fill the blank between the property and the value.', ['p { color____ red; }'],
    [':', '=', '-', ';'], 0,
    'A colon separates the property from its value.',
    ['It is a colon.', 'Not an equals sign.']),
  ty(s(4), 8, 'Type the symbol that selects a class.', ['____note { color: blue; }'],
    ['.'],
    'A dot before the name selects a class.',
    ['It is a single dot.', 'A hash would select an id.'],
    'Type the symbol'),
  dr(s(4), 9, 'Put the lines in order to make a CSS rule.',
    ['p {', '  color: blue;', '  font-size: 20px;', '}'],
    'The selector and opening brace, then the declarations, then the closing brace.',
    ['The selector comes first.', 'The closing brace is last.']),
  gr(s(4), 10, 'Tap every valid CSS rule.',
    [
      ['p { color: red; }', true],
      ['p { color = red; }', false],
      ['.box { width: 50px; }', true],
      ['p ( color: red; )', false],
      ['#main { color: blue; }', true],
      ['p color: red;', false],
    ],
    'A rule needs curly braces and a colon between the property and the value.',
    ['Check the brackets.', 'Check the colon.']),
];

module.exports = { lessons, puzzles };
