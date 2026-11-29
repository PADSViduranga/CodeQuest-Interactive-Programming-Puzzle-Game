const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_adv_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Specificity and Cascade',
    explanation:
      'When several rules target the same element, CSS picks one. Importance order is, from weakest to strongest: tag selector, class selector, id selector, inline style attribute, and !important beats them all. A more specific selector (such as p.a, a tag plus a class) beats a less specific one (.a). When two rules are equally specific, the later one wins. Some properties, like color and font-family, are inherited from the parent, and inherit forces a value to come from the parent.',
    example: ['p { color: red; }', '.a { color: blue; }', '#a { color: green; }', '<p id="a" class="a" style="color: orange">'],
    output: ['the text is orange, because inline beats id, class and tag'],
    tip: 'Weakest to strongest: tag, class, id, inline, !important.',
  },
};

const puzzles = [
  po(s(5), 1, 'What color is the text?', ['<p id="a">Hi</p>', 'p { color: red; }', '#a { color: blue; }'],
    ['Red', 'Blue', 'Black', 'Purple'], 1,
    'An id selector is stronger than a tag selector, so blue wins.',
    ['Both rules match.', 'An id beats a tag.']),
  po(s(5), 2, 'What color is the text?', ['<p class="a">Hi</p>', 'p.a { color: red; }', '.a { color: blue; }'],
    ['Red', 'Blue', 'Black', 'Purple'], 0,
    'p.a (tag plus class) is more specific than .a, so red wins even though blue comes later.',
    ['Count the parts of each selector.', 'More parts means more specific.']),
  po(s(5), 3, 'What color is the text?', ['<p id="a">Hi</p>', 'p { color: red !important; }', '#a { color: blue; }'],
    ['Red', 'Blue', 'Black', 'Purple'], 0,
    '!important beats normal rules, even an id selector.',
    ['!important is the strongest.', 'It overrides the id rule.']),
  po(s(5), 4, 'What color is the text?', ['<p id="a" style="color: green">Hi</p>', '#a { color: blue; }'],
    ['Blue', 'Green', 'Black', 'Purple'], 1,
    'An inline style is stronger than an id selector.',
    ['Inline styles are very strong.', 'They sit in the tag.']),
  po(s(5), 5, 'What color is the paragraph text?', ['body { color: red; }', '<body><p>Hi</p></body>'],
    ['Red', 'Black', 'Blue', 'It has no color'], 0,
    'color is inherited, so the paragraph takes the color of its parent.',
    ['Some properties pass down.', 'The paragraph has no color rule of its own.']),
  fb(s(5), 6, 'Fill the blank so the rule beats the others.', ['p { color: red ____; }'],
    ['!important', '!strong', '!force', '!max'], 0,
    'Adding !important makes a declaration win over normal rules.',
    ['It is a very important flag.', 'It starts with an exclamation mark.']),
  fb(s(5), 7, 'Fill the blank so the paragraph takes its color from its parent.', ['p { color: ____; }'],
    ['inherit', 'parent', 'copy', 'default'], 0,
    'The inherit keyword takes the value from the parent element.',
    ['It is the same idea as family traits.', 'Seven letters.']),
  ty(s(5), 8, 'Type the symbol that starts an id selector.', ['____main { color: blue; }'],
    ['#'],
    'A hash selects an element by id.',
    ['It is a single symbol.', 'A dot selects a class.'],
    'Type the symbol'),
  dr(s(5), 9, 'Put the lines in order from the weakest to the strongest rule.',
    ['p { color: red; }', '.a { color: red; }', '#a { color: red; }', '<p style="color: red">'],
    'Tag is weakest, then class, then id, and inline style is strongest of these.',
    ['Tag is the weakest.', 'Inline is the strongest here.']),
  gr(s(5), 10, 'Tap every statement that is true.',
    [
      ['An id selector beats a class selector', true],
      ['A class selector beats a tag selector', true],
      ['An inline style beats an id selector', true],
      ['!important beats normal rules', true],
      ['The order of rules never matters', false],
      ['When equally specific, the earlier rule wins', false],
    ],
    'Order matters, and when rules are equally specific the later rule wins.',
    ['The last equal rule wins.', 'Order is the tie breaker.']),
];

module.exports = { lessons, puzzles };
