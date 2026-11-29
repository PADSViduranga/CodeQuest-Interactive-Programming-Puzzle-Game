const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_int_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Page Builder',
    explanation:
      'The boss mixes forms, tables, semantic tags, selectors, flexbox and positioning. Read each snippet slowly. Ask: what is the element type, which rule matches it, and which rule is strongest.',
    example: ['<nav class="menu"><a href="/">Home</a><a href="/about">About</a></nav>', '.menu { display: flex; gap: 10px; }'],
    output: ['links side by side with a gap'],
    tip: 'Parent gets flex, children become flex items.',
  },
};

const puzzles = [
  po(s(7), 1, 'How are A and B arranged?', ['<div class="row"><p>A</p><p>B</p></div>', '.row { display: flex; }'],
    ['A above B', 'A and B side by side', 'Only A', 'They overlap'], 1,
    'The flex container puts its children in a row.',
    ['display: flex is on the parent.', 'The default direction is a row.']),
  po(s(7), 2, 'How many cells does this table have in total?', ['<table>', '  <tr><th>A</th><th>B</th></tr>', '  <tr><td>1</td><td>2</td></tr>', '  <tr><td>3</td><td>4</td></tr>', '</table>'],
    ['4', '6', '8', '3'], 1,
    'There are 3 rows with 2 cells each, so 6 cells including the header cells.',
    ['th cells count too.', '3 rows times 2 cells.']),
  po(s(7), 3, 'When does this rule apply?', ['a:hover { color: red; }'],
    ['Always', 'While the mouse is over the link', 'After a click', 'Never'], 1,
    ':hover applies while the pointer is over the element.',
    ['hover means mouse over.', 'It is a state.']),
  po(s(7), 4, 'Which hiding method keeps the empty space?', ['display: none;', 'visibility: hidden;'],
    ['display: none', 'visibility: hidden', 'Both', 'Neither'], 1,
    'visibility: hidden keeps the space, while display: none removes it.',
    ['One of them removes the box.', 'hidden keeps the place.']),
  po(s(7), 5, 'Which paragraph is styled?', ['<div><p>A</p><section><p>B</p></section></div>', 'div > p { color: red; }'],
    ['Only A', 'Only B', 'Both', 'Neither'], 0,
    '> selects direct children only, and B is inside a section.',
    ['> means direct child.', 'B is one level deeper.']),
  fb(s(7), 6, 'Fill the blank to connect the label to the input.', ['<label ____="email">Email</label>', '<input id="email" type="email">'],
    ['for', 'to', 'id', 'link'], 0,
    'The for attribute matches the id of the input.',
    ['It is a three letter word.', 'It points at an id.']),
  fb(s(7), 7, 'Fill the blank to center items along the main axis.', ['.row { display: flex; justify-content: ____; }'],
    ['center', 'middle', 'auto', 'inline'], 0,
    'justify-content: center centers items along the main axis.',
    ['The middle in CSS is called center.', 'Six letters.']),
  ty(s(7), 8, 'Type the display value that makes a flex container.', ['.row { display: ____; }'],
    ['flex'],
    'display: flex makes a flex container.',
    ['Four letters.', 'It starts with f.'],
    'Type the value'),
  dr(s(7), 9, 'Put the lines in order to style a centered flex menu.',
    ['.menu {', '  display: flex;', '  justify-content: center;', '  gap: 10px;', '}'],
    'The selector first, then the declarations, then the closing brace.',
    ['The selector is first.', 'The brace closes last.']),
  gr(s(7), 10, 'Tap every valid snippet.',
    [
      ['a:hover { color: red; }', true],
      ['a::hover { color: red; }', false],
      ['.row { display: flex; }', true],
      ['.row { display: flexbox; }', false],
      ['<input type="text">', true],
      ['<input type="text"></input>', false],
    ],
    ':hover has one colon, flex is the correct value and input has no closing tag.',
    ['Check the colons.', 'input stands alone.']),
];

module.exports = { lessons, puzzles };
