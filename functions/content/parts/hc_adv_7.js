const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_adv_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Web Master',
    explanation:
      'The boss mixes grid, media queries, transitions, variables, specificity and accessibility. For each snippet, decide which rules apply to the element, which one wins, and what the visitor sees.',
    example: [':root { --main: blue; }', '.grid { display: grid; grid-template-columns: 1fr 2fr; }', '@media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }'],
    output: ['two columns on wide screens and one column on small screens'],
    tip: 'Work out which rules apply before deciding which one wins.',
  },
};

const puzzles = [
  po(s(7), 1, 'How wide is the second column compared with the first?', ['.grid { display: grid; grid-template-columns: 1fr 2fr; }'],
    ['The same', 'Twice as wide', 'Half as wide', 'Three times as wide'], 1,
    '2fr gets two shares and 1fr gets one share.',
    ['fr is a share.', 'Compare 2 with 1.']),
  po(s(7), 2, 'The screen is 500px wide. How many columns does the grid have?', ['.grid { display: grid; grid-template-columns: 1fr 2fr; }', '@media (max-width: 600px) {', '  .grid { grid-template-columns: 1fr; }', '}'],
    ['1', '2', '3', '0'], 0,
    '500px is within max-width 600px, so the media rule replaces the two column layout with one column.',
    ['Is 500 at most 600?', 'The later rule overrides.']),
  po(s(7), 3, 'What happens when the mouse goes over the button?', ['.btn { transition: background-color 0.3s; }', '.btn:hover { background-color: red; }'],
    ['The color changes instantly', 'The color fades over 0.3 seconds', 'Nothing', 'The button spins'], 1,
    'The transition animates the color change over 0.3 seconds.',
    ['The transition has a duration.', '0.3s is a third of a second.']),
  po(s(7), 4, 'What color is the paragraph?', ['p { color: var(--missing, red); }'],
    ['Black', 'Red', 'Blue', 'It is invalid'], 1,
    'The variable does not exist, so the fallback red is used.',
    ['--missing is not defined.', 'The second value is a fallback.']),
  po(s(7), 5, 'What color is the text?', ['<p id="a" class="a">Hi</p>', 'p.a { color: red; }', '#a { color: blue; }'],
    ['Red', 'Blue', 'Black', 'Purple'], 1,
    'An id selector is stronger than a tag plus class selector, so blue wins.',
    ['An id is stronger than any class.', 'Compare the selector types.']),
  fb(s(7), 6, 'Fill the blank to start a media query.', ['@____ (max-width: 600px) {', '  body { font-size: 14px; }', '}'],
    ['media', 'screen', 'query', 'size'], 0,
    'Media queries start with @media.',
    ['It is a five letter word.', 'The at sign comes first.']),
  fb(s(7), 7, 'Fill the blank to define the grid columns.', ['.grid { display: grid; grid-template-____: 1fr 1fr; }'],
    ['columns', 'rows', 'areas', 'items'], 0,
    'grid-template-columns describes the columns.',
    ['It is about columns.', 'It is plural.']),
  ty(s(7), 8, 'Type the unit that means a fraction of the free space in a grid.', ['grid-template-columns: 1____ 1____;'],
    ['fr'],
    'fr is the fraction unit for grids.',
    ['Two letters.', 'It stands for fraction.'],
    'Type the unit'),
  dr(s(7), 9, 'Put the lines in order to make a grid that becomes one column on small screens.',
    ['.grid {', '  display: grid;', '  grid-template-columns: 1fr 1fr;', '}', '@media (max-width: 600px) {', '  .grid { grid-template-columns: 1fr; }', '}'],
    'The base rule comes first, then the media query that overrides it.',
    ['Base rule first.', 'Media query last.']),
  gr(s(7), 10, 'Tap every valid snippet.',
    [
      ['.grid { display: grid; }', true],
      ['.grid { display: grids; }', false],
      ['p { color: var(--main); }', true],
      ['p { color: var(main); }', false],
      ['@media (max-width: 600px) { body { color: red; } }', true],
      ['@media max-width: 600px { body { color: red; } }', false],
    ],
    'The value is grid, custom properties start with two hyphens and a media condition goes in brackets.',
    ['Check the spelling of the value.', 'Check the hyphens and brackets.']),
];

module.exports = { lessons, puzzles };
