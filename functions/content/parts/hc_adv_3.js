const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_adv_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Transitions and Animations',
    explanation:
      'A transition smooths a change between two states: transition: background-color 0.3s makes a color change fade over 0.3 seconds, for example on :hover. An animation has steps defined in @keyframes and is played with the animation property: animation: spin 2s infinite repeats forever. transform moves or changes an element: scale(2) makes it twice as big, rotate(45deg) turns it and translateX(50px) moves it 50px to the right.',
    example: ['.btn { transition: background-color 0.3s; }', '.btn:hover { background-color: red; }', '@keyframes spin {', '  from { transform: rotate(0deg); }', '  to { transform: rotate(360deg); }', '}', '.loader { animation: spin 2s infinite; }'],
    output: ['a fading button and a spinning loader'],
    tip: 'Put the transition on the normal state so it works both ways.',
  },
};

const puzzles = [
  po(s(3), 1, 'What happens when the mouse goes over the button?', ['.btn { transition: background-color 0.3s; }', '.btn:hover { background-color: red; }'],
    ['The color changes instantly', 'The color fades to red over 0.3 seconds', 'Nothing happens', 'The button moves'], 1,
    'The transition animates the change of background color over 0.3 seconds.',
    ['The transition names the property.', '0.3s is the duration.']),
  po(s(3), 2, 'How long does the change take?', ['.box { transition: all 2s; }'],
    ['2 milliseconds', '2 seconds', '2 minutes', 'It is instant'], 1,
    '2s means 2 seconds.',
    ['s stands for seconds.', 'ms would be milliseconds.']),
  po(s(3), 3, 'What does the element do?', ['@keyframes spin {', '  from { transform: rotate(0deg); }', '  to { transform: rotate(360deg); }', '}', '.x { animation: spin 2s infinite; }'],
    ['Spins once and stops', 'Keeps spinning, one turn every 2 seconds', 'Stays still', 'Fades out'], 1,
    'infinite repeats the animation forever and each turn takes 2 seconds.',
    ['infinite never stops.', '2s is the length of one turn.']),
  po(s(3), 4, 'How big does the element become?', ['.box { transform: scale(2); }'],
    ['Half size', 'Twice as big', 'The same size', 'Hidden'], 1,
    'scale(2) doubles the size.',
    ['scale resizes.', '2 means two times.']),
  po(s(3), 5, 'How does the element move?', ['.box { transform: translateX(50px); }'],
    ['50px to the right', '50px down', '50px to the left', 'It does not move'], 0,
    'translateX moves an element along the horizontal axis, and a positive value goes right.',
    ['X is horizontal.', 'Positive goes right.']),
  fb(s(3), 6, 'Fill the blank to define the steps of an animation.', ['@____ spin {', '  from { opacity: 0; }', '  to { opacity: 1; }', '}'],
    ['keyframes', 'animation', 'steps', 'frames'], 0,
    'Animation steps are defined with @keyframes.',
    ['It has frames in its name.', 'Nine letters.']),
  fb(s(3), 7, 'Fill the blank so the animation repeats forever.', ['.loader { animation: spin 2s ____; }'],
    ['infinite', 'loop', 'forever', 'repeat'], 0,
    'infinite repeats the animation without end.',
    ['Never ending.', 'Eight letters.']),
  ty(s(3), 8, 'Type the property that rotates, scales or moves an element.', ['.box { ____: rotate(45deg); }'],
    ['transform'],
    'transform changes the shape or position of an element.',
    ['It starts with trans.', 'Nine letters.'],
    'Type the property name'),
  dr(s(3), 9, 'Put the lines in order to fade a box in.',
    ['@keyframes fade {', '  from { opacity: 0; }', '  to { opacity: 1; }', '}', '.box { animation: fade 1s; }'],
    'The keyframes are defined first and then used by the animation property.',
    ['Define the steps first.', 'Use them afterwards.']),
  gr(s(3), 10, 'Tap every statement that is true.',
    [
      ['A transition animates between two states', true],
      ['@keyframes defines the steps of an animation', true],
      ['infinite repeats an animation forever', true],
      ['transform: scale(2) shrinks to half size', false],
      ['translateX moves an element horizontally', true],
      ['A transition needs JavaScript', false],
    ],
    'scale(2) doubles the size, and transitions work in CSS alone.',
    ['2 means twice.', 'CSS can do it alone.']),
];

module.exports = { lessons, puzzles };
