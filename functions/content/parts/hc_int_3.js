const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_int_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Semantic HTML',
    explanation:
      '<div> is a generic block box and <span> is a generic inline wrapper. A block starts on a new line, an inline element stays in the line of text. Semantic tags describe the meaning of their content: <header> for the top part, <nav> for main navigation links, <main> for the main content, <article> for a self contained post, <section> for a themed group and <footer> for the bottom. They help screen readers and search engines.',
    example: ['<header>Site name</header>', '<nav><a href="/">Home</a></nav>', '<main>Content</main>', '<footer>Contact</footer>'],
    output: ['a page with a clear structure'],
    tip: 'Prefer a semantic tag over a plain div when one fits.',
  },
};

const puzzles = [
  po(s(3), 1, 'How do A and B appear?', ['<span>A</span><span>B</span>'],
    ['AB on the same line', 'A and B on separate lines', 'Only A', 'Only B'], 0,
    'span is inline, so the pieces stay on the same line.',
    ['span is inline.', 'No line break is added.']),
  po(s(3), 2, 'How do A and B appear?', ['<div>A</div><div>B</div>'],
    ['AB on the same line', 'A and B on separate lines', 'Only A', 'Only B'], 1,
    'div is a block element, so each one starts on a new line.',
    ['div is a block.', 'Blocks take the whole line.']),
  po(s(3), 3, 'Which tag is meant for the main navigation links?', ['<____><a href="/">Home</a></____>'],
    ['nav', 'div', 'footer', 'article'], 0,
    'nav is the semantic tag for main navigation.',
    ['It is short for navigation.', 'It holds links.']),
  po(s(3), 4, 'What is the header tag for?', ['<header>Site name</header>'],
    ['The introductory top part of a page or section', 'The bottom part of the page', 'A table heading', 'The page title in the tab'], 0,
    'header holds introductory content such as a logo or site name.',
    ['It is at the top.', 'It is not the head tag.']),
  po(s(3), 5, 'Which tag marks a self contained post such as a blog entry?', ['<____>', '  <h2>My post</h2>', '  <p>Text</p>', '</____>'],
    ['div', 'span', 'article', 'nav'], 2,
    'article is meant for content that makes sense on its own.',
    ['It could be shared on its own.', 'A blog post is one.']),
  fb(s(3), 6, 'Fill the blank for the navigation area.', ['<____>', '  <a href="/">Home</a>', '</nav>'],
    ['nav', 'div', 'menu', 'links'], 0,
    'The closing tag is </nav>, so it opens with <nav>.',
    ['Match the closing tag.', 'Three letters.']),
  fb(s(3), 7, 'Fill the blank for an inline wrapper.', ['<p>This is a <____>special</span> word.</p>'],
    ['span', 'div', 'b', 'em'], 0,
    'The closing tag is </span>, so it opens with <span>.',
    ['Match the closing tag.', 'It stays in the line of text.']),
  ty(s(3), 8, 'Type the tag name of the generic block container.', ['<____>', '  <p>Some content</p>', '</____>'],
    ['div'],
    'div is the generic block level box.',
    ['Three letters.', 'It starts with d.'],
    'Type the tag name'),
  dr(s(3), 9, 'Put the lines in order to structure a page.',
    ['<body>', '  <header>Top</header>', '  <main>Content</main>', '  <footer>Bottom</footer>', '</body>'],
    'The header comes first, the main content in the middle and the footer at the end.',
    ['Header on top, footer at the bottom.', 'body wraps all of them.']),
  gr(s(3), 10, 'Tap every statement that is true.',
    [
      ['div is a block level element', true],
      ['span is an inline element', true],
      ['nav holds main navigation links', true],
      ['semantic tags describe meaning', true],
      ['span starts a new line', false],
      ['div tells you what its content means', false],
    ],
    'span stays inline and div has no meaning of its own.',
    ['Inline means in the line.', 'div is generic.']),
];

module.exports = { lessons, puzzles };
