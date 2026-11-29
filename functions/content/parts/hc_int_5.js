const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_int_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Flexbox',
    explanation:
      'Flexbox lays out items in one direction. Set display: flex on the parent (the container) and its children become flex items in a row. flex-direction: column stacks them vertically. justify-content spaces items along the main axis (center, space-between, flex-end) and align-items positions them across the other axis. gap adds space between items.',
    example: ['.row {', '  display: flex;', '  justify-content: space-between;', '  align-items: center;', '  gap: 10px;', '}'],
    output: ['items in a row, spread out and vertically centered'],
    tip: 'Put display: flex on the parent, not on the children.',
  },
};

const puzzles = [
  po(s(5), 1, 'How are the two paragraphs arranged?', ['<div class="row"><p>A</p><p>B</p></div>', '.row { display: flex; }'],
    ['A above B', 'A and B side by side in a row', 'Only A is shown', 'They overlap'], 1,
    'display: flex puts the children in a row by default.',
    ['Flex items go in a row by default.', 'The rule is on the parent.']),
  po(s(5), 2, 'Where do the items sit?', ['.row { display: flex; justify-content: center; }'],
    ['At the start of the row', 'Centered along the row', 'At the end of the row', 'Stacked vertically'], 1,
    'justify-content: center centers items along the main axis, which is the row.',
    ['justify works along the main axis.', 'center means the middle.']),
  po(s(5), 3, 'How are the items arranged?', ['.box { display: flex; flex-direction: column; }'],
    ['In a row', 'Stacked vertically', 'Hidden', 'Randomly'], 1,
    'flex-direction: column makes the main axis vertical, so items stack.',
    ['column means top to bottom.', 'The default is row.']),
  po(s(5), 4, 'What does align-items: center do in a row layout?', ['.row { display: flex; align-items: center; }'],
    ['Centers the items vertically', 'Centers the items horizontally', 'Hides the items', 'Makes the items bold'], 0,
    'align-items works across the main axis, so in a row it controls vertical position.',
    ['align works on the cross axis.', 'The main axis is horizontal here.']),
  po(s(5), 5, 'What does gap do?', ['.row { display: flex; gap: 10px; }'],
    ['Adds 10px of space between items', 'Adds a 10px border', 'Makes items 10px tall', 'Adds 10px of padding inside items'], 0,
    'gap sets the space between flex items.',
    ['A gap is a space between.', 'It does not affect the outer edges.']),
  fb(s(5), 6, 'Fill the blank to make a flex container.', ['.row { display: ____; }'],
    ['flex', 'row', 'flexbox', 'block'], 0,
    'display: flex turns an element into a flex container.',
    ['It is a four letter word.', 'It is the name of the layout.']),
  fb(s(5), 7, 'Fill the blank to center items along the main axis.', ['.row { display: flex; justify-____: center; }'],
    ['content', 'items', 'align', 'self'], 0,
    'The property is justify-content.',
    ['It is about the content spacing.', 'Seven letters.']),
  ty(s(5), 8, 'Type the property that sets row or column direction.', ['.box { display: flex; ____: column; }'],
    ['flex-direction'],
    'flex-direction sets whether items go in a row or a column.',
    ['It starts with flex.', 'The second word is direction.'],
    'Type the property name'),
  dr(s(5), 9, 'Put the lines in order to make a spaced out flex row.',
    ['.row {', '  display: flex;', '  justify-content: space-between;', '  gap: 10px;', '}'],
    'The selector with its brace first, then the declarations, then the closing brace.',
    ['The selector is first.', 'The brace closes last.']),
  gr(s(5), 10, 'Tap every statement that is true.',
    [
      ['display: flex puts children in a row by default', true],
      ['justify-content works along the main axis', true],
      ['align-items works along the cross axis', true],
      ['flex-direction: column stacks items vertically', true],
      ['gap changes the color between items', false],
      ['display: flex must be set on each child', false],
    ],
    'gap only adds space, and display: flex goes on the parent container.',
    ['gap is spacing, not color.', 'The parent is the container.']),
];

module.exports = { lessons, puzzles };
