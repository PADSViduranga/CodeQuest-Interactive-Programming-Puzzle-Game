const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_adv_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Responsive Design',
    explanation:
      'A responsive page adapts to any screen size. The viewport meta tag, <meta name="viewport" content="width=device-width, initial-scale=1">, makes the page fit the device width on phones. A media query applies rules only when a condition is true: @media (max-width: 600px) applies at 600px and narrower and @media (min-width: 768px) applies at 768px and wider. A flexible image uses max-width: 100% and height: auto so it never overflows.',
    example: ['<meta name="viewport" content="width=device-width, initial-scale=1">', '.card { width: 50%; }', '@media (max-width: 600px) {', '  .card { width: 100%; }', '}'],
    output: ['cards are half width normally and full width on small screens'],
    tip: 'Without the viewport tag, phones show a zoomed out desktop page.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does this tag do?', ['<meta name="viewport" content="width=device-width, initial-scale=1">'],
    ['Makes the page fit the device width on phones', 'Adds a title to the page', 'Links a stylesheet', 'Sets the page language'], 0,
    'The viewport meta tag tells phones to use the real device width instead of a zoomed out desktop width.',
    ['It is about the phone screen.', 'It is in the head.']),
  po(s(2), 2, 'On a screen 500px wide, what color is the body background?', ['body { background: white; }', '@media (max-width: 600px) {', '  body { background: red; }', '}'],
    ['White', 'Red', 'Black', 'No background'], 1,
    '500px is within max-width 600px, so the media rule applies and is later in the file.',
    ['Is 500 at most 600?', 'The media rule comes last.']),
  po(s(2), 3, 'On a screen 800px wide, what color is the body background?', ['body { background: white; }', '@media (max-width: 600px) {', '  body { background: red; }', '}'],
    ['White', 'Red', 'Black', 'No background'], 0,
    '800px is wider than 600px, so the media rule does not apply.',
    ['Is 800 at most 600?', 'The base rule stays.']),
  po(s(2), 4, 'What does this rule do to a large image?', ['img { max-width: 100%; height: auto; }'],
    ['Shrinks it to fit its container', 'Stretches it larger', 'Hides it', 'Makes it square'], 0,
    'max-width: 100% stops the image from being wider than its container and height auto keeps its shape.',
    ['It never exceeds the container.', 'auto keeps the proportions.']),
  po(s(2), 5, 'When does this rule apply?', ['@media (min-width: 768px) { .menu { display: flex; } }'],
    ['At 768px wide and wider', 'At 768px wide and narrower', 'Only at exactly 768px', 'Never'], 0,
    'min-width means the screen must be at least that wide.',
    ['min is the smallest allowed width.', 'It applies from there upwards.']),
  fb(s(2), 6, 'Fill the blank to start a media query.', ['@____ (max-width: 600px) {', '  body { background: red; }', '}'],
    ['media', 'screen', 'query', 'responsive'], 0,
    'Media queries start with @media.',
    ['It is a five letter word.', 'The at sign is followed by it.']),
  fb(s(2), 7, 'Fill the blank so the rule applies at 768px and wider.', ['@media (____-width: 768px) { .menu { display: flex; } }'],
    ['min', 'max', 'low', 'wide'], 0,
    'min-width applies from that width upwards.',
    ['It is the smallest width.', 'Three letters.']),
  ty(s(2), 8, 'Type the name value of the meta tag that controls the mobile layout.', ['<meta name="____" content="width=device-width, initial-scale=1">'],
    ['viewport'],
    'The meta tag name is viewport.',
    ['It is eight letters.', 'It is the visible area.'],
    'Type the name'),
  dr(s(2), 9, 'Put the lines in order to make a card full width on small screens.',
    ['.card {', '  width: 50%;', '}', '@media (max-width: 600px) {', '  .card {', '    width: 100%;', '  }', '}'],
    'The base rule comes first so the media query can override it afterwards.',
    ['The base rule is first.', 'The media query comes last.']),
  gr(s(2), 10, 'Tap every statement that is true.',
    [
      ['max-width in a media query applies at that width and narrower', true],
      ['min-width in a media query applies at that width and wider', true],
      ['The viewport meta tag helps pages fit phone screens', true],
      ['Media queries can only change colors', false],
      ['max-width: 100% lets an image shrink', true],
      ['A fixed width of 1000px always fits on phones', false],
    ],
    'Media queries can change any style, and a fixed 1000px width is too wide for most phones.',
    ['Media queries can change anything.', 'Phones are narrow.']),
];

module.exports = { lessons, puzzles };
