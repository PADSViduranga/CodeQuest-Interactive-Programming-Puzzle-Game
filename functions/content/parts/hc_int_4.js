const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_int_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Selectors',
    explanation:
      'A space between selectors (div p) matches any p inside a div, at any depth. A greater than sign (div > p) matches only direct children. A comma (h1, h2) shares one rule between several selectors. Pseudo-classes add a state or position: a:hover applies while the mouse is over the link and li:first-child matches the first li in its parent. Combine a tag and a class with no space, like p.note.',
    example: ['div p { color: red; }', 'div > p { color: blue; }', 'a:hover { color: orange; }', 'h1, h2 { color: green; }'],
    output: ['descendant, child, hover and grouped rules'],
    tip: 'No space means the same element, a space means inside.',
  },
};

const puzzles = [
  po(s(4), 1, 'Which paragraphs does this rule style?', ['div p { color: red; }'],
    ['Only paragraphs directly inside a div', 'Every paragraph anywhere inside a div', 'Every div', 'Every paragraph on the page'], 1,
    'A space means any descendant, so paragraphs at any depth inside a div match.',
    ['A space is the descendant selector.', 'It is not limited to direct children.']),
  po(s(4), 2, 'Which paragraph is styled?', ['<div><p>A</p><section><p>B</p></section></div>', 'div > p { color: red; }'],
    ['Only A', 'Only B', 'A and B', 'Neither'], 0,
    'The greater than sign matches direct children only, and B is inside a section.',
    ['> means direct child.', 'B has a section between.']),
  po(s(4), 3, 'When does this rule apply?', ['a:hover { color: red; }'],
    ['Always', 'While the mouse is over the link', 'After the link was clicked', 'Never'], 1,
    ':hover applies while the pointer is over the element.',
    ['hover means mouse over.', 'It is a state.']),
  po(s(4), 4, 'Which item is bold?', ['li:first-child { font-weight: bold; }', '<ul><li>A</li><li>B</li><li>C</li></ul>'],
    ['A', 'B', 'C', 'All of them'], 0,
    ':first-child matches the first li in its parent.',
    ['first-child is the first one.', 'It is the top item.']),
  po(s(4), 5, 'Which elements turn blue?', ['h1, h2 { color: blue; }'],
    ['Only h1', 'Only h2', 'Both h1 and h2', 'An h2 inside an h1'], 2,
    'A comma shares one rule between several selectors.',
    ['The comma means and.', 'Both selectors get the rule.']),
  fb(s(4), 6, 'Fill the blank to style a link when the mouse is over it.', ['a:____ { color: red; }'],
    ['hover', 'over', 'mouse', 'active'], 0,
    'The pseudo-class is :hover.',
    ['It is about the mouse pointer.', 'Five letters.']),
  fb(s(4), 7, 'Fill the blank to style the first list item.', ['li:first-____ { font-weight: bold; }'],
    ['child', 'item', 'one', 'li'], 0,
    'The pseudo-class is :first-child.',
    ['It is about the parent and its kids.', 'Five letters.']),
  ty(s(4), 8, 'Type the symbol that lets two selectors share one rule.', ['h1____ h2 { color: blue; }'],
    [','],
    'A comma groups selectors so they share the same rule.',
    ['It separates the selectors.', 'It is a comma.'],
    'Type the symbol'),
  dr(s(4), 9, 'Put the lines in order to style links on hover.',
    ['a {', '  color: blue;', '}', 'a:hover {', '  color: red;', '}'],
    'The normal rule comes first and the hover rule comes after it.',
    ['Normal state first.', 'The hover rule overrides it later.']),
  gr(s(4), 10, 'Tap every selector that matches a paragraph with class note placed directly inside the body.',
    [
      ['p', true],
      ['.note', true],
      ['p.note', true],
      ['body p', true],
      ['#note', false],
      ['div p', false],
    ],
    '#note is for an id, and div p needs the paragraph to be inside a div.',
    ['A dot is for classes.', 'The paragraph is not in a div.']),
];

module.exports = { lessons, puzzles };
