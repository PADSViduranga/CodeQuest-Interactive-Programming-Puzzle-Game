const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_adv_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Variables and Units',
    explanation:
      'CSS custom properties (variables) start with two hyphens and are usually defined on :root, which matches the html element: :root { --main: blue; }. var(--main) reads one, and var(--main, red) gives a fallback if it is missing. Units: px is fixed, % is relative to the parent, rem is relative to the root font size (2rem is 32px when the root is 16px), vw is 1 percent of the viewport width and vh is 1 percent of the viewport height.',
    example: [':root { --main: blue; }', 'p { color: var(--main); }', 'h1 { font-size: 2rem; }', '.half { width: 50vw; }'],
    output: ['blue paragraphs, a 32px heading and a box half the screen wide'],
    tip: 'Change a variable once and every use changes with it.',
  },
};

const puzzles = [
  po(s(4), 1, 'What color is the paragraph?', [':root { --main: blue; }', 'p { color: var(--main); }'],
    ['Blue', 'Black', 'Red', 'It is invalid'], 0,
    'var(--main) reads the variable, which holds blue.',
    ['var reads a variable.', 'What is --main?']),
  po(s(4), 2, 'The root font size is 16px. How big is the heading?', ['h1 { font-size: 2rem; }'],
    ['2px', '16px', '32px', '64px'], 2,
    '1rem is the root size, so 2rem is 2 * 16 = 32px.',
    ['rem is a multiple of the root size.', '2 times 16.']),
  po(s(4), 3, 'The parent is 400px wide. How wide is the child?', ['.child { width: 50%; }'],
    ['50px', '200px', '400px', '800px'], 1,
    'Percent is relative to the parent, so 50% of 400px is 200px.',
    ['Percent of the parent.', 'Half of 400.']),
  po(s(4), 4, 'The browser window is 1000px wide. How wide is the box?', ['.half { width: 50vw; }'],
    ['50px', '500px', '1000px', '5000px'], 1,
    '1vw is 1 percent of the viewport width, so 50vw is half of 1000px.',
    ['vw is viewport width.', 'Half of 1000.']),
  po(s(4), 5, 'What color is the paragraph?', ['p { color: var(--missing, red); }'],
    ['Black', 'Red', 'Blue', 'It is invalid'], 1,
    'The variable does not exist, so the fallback red is used.',
    ['--missing is not defined.', 'The second value is a fallback.']),
  fb(s(4), 6, 'Fill the blank so the custom property name is correct.', [':root { ____main: blue; }'],
    ['--', '-', '$', '@'], 0,
    'Custom property names start with two hyphens.',
    ['It is two characters.', 'They are hyphens.']),
  fb(s(4), 7, 'Fill the blank to read the custom property.', ['p { color: ____(--main); }'],
    ['var', 'get', 'use', 'prop'], 0,
    'var() reads a custom property.',
    ['It is a three letter word.', 'It stands for variable.']),
  ty(s(4), 8, 'Type the function that reads a custom property.', ['p { color: ____(--main); }'],
    ['var'],
    'var() reads the value of a custom property.',
    ['Three letters.', 'It stands for variable.'],
    'Type the function name'),
  dr(s(4), 9, 'Put the lines in order to define and use a color variable.',
    [':root {', '  --main: blue;', '}', 'p {', '  color: var(--main);', '}'],
    'The variable is defined first and then used.',
    ['Define before use.', ':root comes first.']),
  gr(s(4), 10, 'Tap every statement that is true.',
    [
      ['Custom properties start with two hyphens', true],
      ['var() reads a custom property', true],
      ['rem is relative to the root font size', true],
      [':root matches the html element', true],
      ['vh is a percent of the viewport width', false],
      ['px depends on the parent font size', false],
    ],
    'vh is based on the viewport height, and px is a fixed size.',
    ['h is height.', 'px is fixed.']),
];

module.exports = { lessons, puzzles };
