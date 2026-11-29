const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_int_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Tables',
    explanation:
      'A <table> shows data in rows and columns. <tr> is a table row, <td> is a data cell and <th> is a header cell (bold and centered by default). The number of cells in a row sets the number of columns. colspan makes a cell stretch across several columns and rowspan stretches it across several rows.',
    example: ['<table>', '  <tr><th>Name</th><th>Age</th></tr>', '  <tr><td>Sam</td><td>15</td></tr>', '</table>'],
    output: ['a table with a header row and one data row'],
    tip: 'Rows go in the table, cells go in the rows.',
  },
};

const puzzles = [
  po(s(2), 1, 'How many cells does this table have?', ['<table>', '  <tr><td>1</td><td>2</td></tr>', '  <tr><td>3</td><td>4</td></tr>', '</table>'],
    ['2', '4', '6', '8'], 1,
    'There are two rows with two cells each, so 4 cells.',
    ['Count the td tags.', '2 rows times 2 cells.']),
  po(s(2), 2, 'What is the th tag for?', ['<th>Name</th>'],
    ['A table row', 'A header cell', 'A data cell', 'A table caption'], 1,
    'th is a header cell, bold and centered by default.',
    ['th means table header.', 'It is a cell, not a row.']),
  po(s(2), 3, 'What does colspan do?', ['<td colspan="2">A</td>'],
    ['Makes the cell stretch across two columns', 'Makes the cell two rows tall', 'Adds two cells', 'Colors the cell'], 0,
    'colspan makes a cell span several columns.',
    ['col is for columns.', 'The number is how many.']),
  po(s(2), 4, 'How many rows does this table have?', ['<table>', '  <tr><td>A</td></tr>', '  <tr><td>B</td></tr>', '  <tr><td>C</td></tr>', '</table>'],
    ['1', '2', '3', '6'], 2,
    'Each tr is a row, and there are three.',
    ['Count the tr tags.', 'Each row has one cell.']),
  po(s(2), 5, 'Which tag makes a table row?', ['<table>', '  <____>', '    <td>A</td>', '  </____>', '</table>'],
    ['td', 'th', 'tr', 'row'], 2,
    'tr makes a table row.',
    ['tr means table row.', 'td is a cell.']),
  fb(s(2), 6, 'Fill the blank to start a row.', ['<____>', '  <td>A</td>', '</tr>'],
    ['tr', 'td', 'th', 'row'], 0,
    'The closing tag is </tr>, so the row opens with <tr>.',
    ['Match the closing tag.', 'Two letters.']),
  fb(s(2), 7, 'Fill the blank so the cell spans two columns.', ['<td ____="2">A</td>'],
    ['colspan', 'rowspan', 'span', 'cols'], 0,
    'colspan spreads a cell across columns.',
    ['It is about columns.', 'Seven letters.']),
  ty(s(2), 8, 'Type the tag name for a table header cell.', ['<____>Name</____>'],
    ['th'],
    'th is a header cell.',
    ['Two letters.', 'It starts with t.'],
    'Type the tag name'),
  dr(s(2), 9, 'Put the lines in order to make a table with a header and one row.',
    ['<table>', '  <tr>', '    <th>Name</th>', '  </tr>', '  <tr>', '    <td>Sam</td>', '  </tr>', '</table>'],
    'The table opens, the header row comes first, then the data row, then the table closes.',
    ['The header row is first.', 'The table closes last.']),
  gr(s(2), 10, 'Tap every statement that is true.',
    [
      ['tr is a table row', true],
      ['td is a data cell', true],
      ['th is a header cell', true],
      ['td makes a row', false],
      ['colspan joins cells across columns', true],
      ['rowspan joins cells across columns', false],
    ],
    'td is a cell, not a row, and rowspan joins cells across rows.',
    ['Rows are tr.', 'row means across rows.']),
];

module.exports = { lessons, puzzles };
