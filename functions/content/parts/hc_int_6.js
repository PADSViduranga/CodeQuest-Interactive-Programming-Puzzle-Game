const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_int_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Display and Position',
    explanation:
      'display: none hides an element completely and removes its space. visibility: hidden hides it but keeps its space. display: block starts on a new line and takes the full width, while display: inline stays in the line. position: relative moves an element from its normal spot using top, left and so on. position: absolute places it relative to the nearest positioned ancestor. position: fixed keeps it in the same spot on the screen while scrolling. z-index decides which overlapping element is on top.',
    example: ['.hide { display: none; }', '.ghost { visibility: hidden; }', '.badge { position: absolute; top: 0; right: 0; }'],
    output: ['hidden elements and a badge in the corner'],
    tip: 'display: none removes the space, visibility: hidden keeps it.',
  },
};

const puzzles = [
  po(s(6), 1, 'What happens to the element?', ['.box { display: none; }'],
    ['It is hidden and takes no space', 'It is hidden but keeps its space', 'It becomes smaller', 'It becomes red'], 0,
    'display: none removes the element from the page layout.',
    ['none means gone.', 'The space is also gone.']),
  po(s(6), 2, 'What happens to the element?', ['.box { visibility: hidden; }'],
    ['It is hidden and takes no space', 'It is hidden but keeps its space', 'It is removed from the HTML', 'It moves to the top'], 1,
    'visibility: hidden hides it, but the empty space stays.',
    ['The box is invisible.', 'Its place is kept.']),
  po(s(6), 3, 'What is an absolutely positioned element placed relative to?', ['.badge { position: absolute; top: 0; right: 0; }'],
    ['Its normal position', 'The nearest positioned ancestor', 'The screen always', 'The previous sibling'], 1,
    'An absolute element is placed relative to the nearest ancestor that has a position other than static.',
    ['It looks up the family tree.', 'A relative parent often does the job.']),
  po(s(6), 4, 'What happens to the element?', ['.box { position: relative; top: 10px; }'],
    ['It moves 10px down from its normal place', 'It moves 10px up', 'It is fixed to the screen', 'It is hidden'], 0,
    'top: 10px pushes a relative element 10px down from where it normally sits.',
    ['top pushes it down from the top edge.', 'It stays in the flow for its space.']),
  po(s(6), 5, 'What does the element do when the page scrolls?', ['.bar { position: fixed; top: 0; }'],
    ['Scrolls away with the page', 'Stays in the same place on the screen', 'Disappears', 'Moves to the bottom'], 1,
    'A fixed element stays in the same place relative to the screen.',
    ['fixed means it stays put.', 'Like a sticky header.']),
  fb(s(6), 6, 'Fill the blank to hide an element completely.', ['.box { display: ____; }'],
    ['none', 'hidden', 'off', 'gone'], 0,
    'display: none removes the element from the layout.',
    ['It is a four letter word.', 'It means nothing is displayed.']),
  fb(s(6), 7, 'Fill the blank so the bar stays on screen while scrolling.', ['.bar { position: ____; top: 0; }'],
    ['fixed', 'relative', 'static', 'inline'], 0,
    'position: fixed keeps the element in place on the screen.',
    ['It is fixed to the screen.', 'Five letters.']),
  ty(s(6), 8, 'Type the property that hides an element but keeps its space.', ['.box { ____: hidden; }'],
    ['visibility'],
    'visibility: hidden hides an element but keeps its space.',
    ['It has ten letters.', 'It starts with v.'],
    'Type the property name'),
  dr(s(6), 9, 'Put the lines in order to place a badge in the corner of a card.',
    ['.card {', '  position: relative;', '}', '.badge {', '  position: absolute;', '  top: 0;', '  right: 0;', '}'],
    'The parent gets a relative position first, then the badge is placed absolutely inside it.',
    ['The parent must be positioned first.', 'The badge comes second.']),
  gr(s(6), 10, 'Tap every statement that is true.',
    [
      ['display: none removes the element from the layout', true],
      ['visibility: hidden keeps the space', true],
      ['position: fixed scrolls with the page', false],
      ['position: relative moves an element from its normal spot', true],
      ['absolute positions relative to the nearest positioned ancestor', true],
      ['display: inline makes an element start a new line', false],
    ],
    'A fixed element stays on screen, and an inline element stays in the line.',
    ['Fixed means fixed to the screen.', 'Inline stays in the line.']),
];

module.exports = { lessons, puzzles };
