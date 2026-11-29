const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_beg_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'The Box Model',
    explanation:
      'Every element is a box made of four layers, from the inside out: content, padding (space inside the border), border and margin (space outside the border). width and height set the content size. By default the total width is width + padding + border on both sides. margin: 0 auto centers a block with a set width. With two values, padding: 10px 20px means 10px top and bottom and 20px left and right.',
    example: ['.box {', '  width: 100px;', '  padding: 10px;', '  border: 5px solid black;', '  margin: 20px;', '}'],
    output: ['a 130px wide box (100 + 20 + 10) with 20px outside space'],
    tip: 'Padding is inside the border, margin is outside.',
  },
};

const puzzles = [
  po(s(6), 1, 'What is the total width of the box (default sizing), not counting margin?', ['.box { width: 100px; padding: 10px; }'],
    ['100px', '110px', '120px', '130px'], 2,
    'Padding is added on both sides: 100 + 10 + 10 = 120px.',
    ['Padding is on the left and the right.', 'Add 10 twice.']),
  po(s(6), 2, 'What is the total width of the box (default sizing), not counting margin?', ['.box { width: 100px; padding: 10px; border: 5px solid black; }'],
    ['115px', '120px', '130px', '135px'], 2,
    'Add both sides of padding (20px) and both sides of the border (10px): 100 + 20 + 10 = 130px.',
    ['Padding twice, border twice.', '100 + 20 + 10.']),
  po(s(6), 3, 'Which layer is outside the border?', ['content, padding, border, margin'],
    ['Content', 'Padding', 'Margin', 'Width'], 2,
    'Margin is the space outside the border.',
    ['It separates boxes from each other.', 'It is the outermost layer.']),
  po(s(6), 4, 'What does this do to a block with a set width?', ['.box { width: 200px; margin: 0 auto; }'],
    ['Centers the box horizontally', 'Moves the box to the left', 'Hides the box', 'Adds a border'], 0,
    'Auto left and right margins share the leftover space equally, which centers the box.',
    ['auto splits the free space.', 'The 0 is for top and bottom.']),
  po(s(6), 5, 'What padding does the left side get?', ['.box { padding: 10px 20px; }'],
    ['10px', '20px', '30px', '0px'], 1,
    'With two values the first is top and bottom and the second is left and right.',
    ['Two values: vertical then horizontal.', 'The second value is for the sides.']),
  fb(s(6), 6, 'Fill the blank to add space inside the border.', ['.box { ____: 10px; }'],
    ['padding', 'margin', 'space', 'gap'], 0,
    'padding is the space between the content and the border.',
    ['It is inside the border.', 'Seven letters.']),
  fb(s(6), 7, 'Fill the blank for a solid line border.', ['.box { border: 2px ____ black; }'],
    ['solid', 'line', 'full', 'plain'], 0,
    'solid is the border style for an unbroken line.',
    ['It is the border style.', 'It is not dashed.']),
  ty(s(6), 8, 'Type the property that adds space outside the border.', ['.box { ____: 20px; }'],
    ['margin'],
    'margin is the space outside the border.',
    ['Six letters.', 'It starts with m.'],
    'Type the property name'),
  dr(s(6), 9, 'Put the lines in order to make a box.',
    ['.box {', '  width: 200px;', '  padding: 10px;', '  border: 2px solid black;', '  margin: 20px;', '}'],
    'The selector first, then the declarations, then the closing brace.',
    ['The selector comes first.', 'The brace closes it.']),
  gr(s(6), 10, 'Tap every statement that is true.',
    [
      ['Padding is inside the border', true],
      ['Margin is outside the border', true],
      ['The border sits between padding and margin', true],
      ['Margin is inside the border', false],
      ['With default sizing, width includes padding', false],
      ['padding: 10px sets all four sides', true],
    ],
    'Margin is outside the border, and by default width does not include padding.',
    ['Picture the layers from the inside out.', 'Padding is extra on top of width.']),
];

module.exports = { lessons, puzzles };
