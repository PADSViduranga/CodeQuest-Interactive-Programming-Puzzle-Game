const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_adv_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'CSS Grid',
    explanation:
      'CSS Grid lays out items in rows and columns at the same time. Set display: grid on the container and describe the columns with grid-template-columns. The fr unit means a fraction of the free space, so 1fr 2fr gives a second column twice as wide. repeat(3, 1fr) is a shortcut for three equal columns. gap adds space between rows and columns, and grid-column: span 2 makes an item cover two columns.',
    example: ['.grid {', '  display: grid;', '  grid-template-columns: repeat(3, 1fr);', '  gap: 20px;', '}', '.wide { grid-column: span 2; }'],
    output: ['three equal columns with gaps and one item spanning two columns'],
    tip: 'Flexbox is one direction, grid is two directions.',
  },
};

const puzzles = [
  po(s(1), 1, 'What layout does this make?', ['.grid { display: grid; grid-template-columns: 1fr 1fr 1fr; }'],
    ['Three equal columns', 'One column', 'Three rows', 'Three columns of different widths'], 0,
    'Three fr values give three columns that share the space equally.',
    ['Count the values.', 'Each 1fr is an equal share.']),
  po(s(1), 2, 'How wide is the second column compared with the first?', ['.grid { display: grid; grid-template-columns: 1fr 2fr; }'],
    ['The same', 'Twice as wide', 'Half as wide', 'Three times as wide'], 1,
    '2fr gets two shares of the free space and 1fr gets one share.',
    ['fr is a share.', 'Compare 2 with 1.']),
  po(s(1), 3, 'What layout does this make?', ['.grid { display: grid; grid-template-columns: repeat(3, 100px); }'],
    ['Three columns each 100px wide', 'One column 300px wide', 'Three rows each 100px tall', 'Nothing'], 0,
    'repeat(3, 100px) is a shortcut for 100px 100px 100px.',
    ['repeat copies a value.', 'The first number is how many.']),
  po(s(1), 4, 'What does gap do?', ['.grid { display: grid; gap: 20px; }'],
    ['Adds 20px between rows and columns', 'Adds 20px padding to the page', 'Makes the grid 20px wide', 'Adds a border'], 0,
    'gap sets the space between grid rows and columns.',
    ['A gap is a space between.', 'It does not change the outer edges.']),
  po(s(1), 5, 'What does this item do?', ['.wide { grid-column: span 2; }'],
    ['Covers two columns', 'Covers two rows', 'Is two pixels wide', 'Is hidden'], 0,
    'span 2 makes the item stretch across two columns.',
    ['column is the direction.', 'The number is how many to cover.']),
  fb(s(1), 6, 'Fill the blank to make a grid container.', ['.grid { display: ____; }'],
    ['grid', 'table', 'columns', 'block'], 0,
    'display: grid turns an element into a grid container.',
    ['It is a four letter word.', 'It is the name of the layout.']),
  fb(s(1), 7, 'Fill the blank to define the columns.', ['.grid { display: grid; grid-template-____: 1fr 1fr; }'],
    ['columns', 'rows', 'areas', 'items'], 0,
    'grid-template-columns describes the columns.',
    ['It is about the columns.', 'It is plural.']),
  ty(s(1), 8, 'Type the unit that means a fraction of the free space in a grid.', ['grid-template-columns: 1____ 2____;'],
    ['fr'],
    'fr is the fraction unit used in grids.',
    ['Two letters.', 'It stands for fraction.'],
    'Type the unit'),
  dr(s(1), 9, 'Put the lines in order to make a three column grid with gaps.',
    ['.grid {', '  display: grid;', '  grid-template-columns: repeat(3, 1fr);', '  gap: 20px;', '}'],
    'The selector first, then the declarations, then the closing brace.',
    ['The selector is first.', 'The brace closes last.']),
  gr(s(1), 10, 'Tap every statement that is true.',
    [
      ['display: grid creates a two dimensional layout', true],
      ['fr means a fraction of the free space', true],
      ['repeat(3, 1fr) makes three equal columns', true],
      ['grid-template-rows sets the column widths', false],
      ['gap sets the space between grid tracks', true],
      ['Grid can only lay out one row', false],
    ],
    'grid-template-rows sets rows, not columns, and grid can have many rows and columns.',
    ['rows are not columns.', 'Grid works in two directions.']),
];

module.exports = { lessons, puzzles };
