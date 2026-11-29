const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_beg_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Text and Links',
    explanation:
      'Use <strong> for important (bold) text and <em> for emphasised (italic) text. <br> breaks a line and <hr> draws a horizontal line, and neither needs a closing tag. A link uses the <a> tag and the href attribute holds the address: <a href="https://example.com">Click</a>. The text between the tags is what the visitor sees and clicks. An address like page2.html points to a file in the same folder, and #top points to a spot on the same page.',
    example: ['<p>This is <strong>important</strong>.</p>', '<p>Line one<br>Line two</p>', '<a href="https://example.com">Click here</a>'],
    output: ['important in bold', 'two lines', 'a clickable link'],
    tip: 'The address goes in href, not in the text between the tags.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does the visitor see and click?', ['<a href="https://example.com">Click</a>'],
    ['https://example.com', 'Click as a link', 'href', 'Nothing'], 1,
    'The text between the tags (Click) is shown as the link. The address stays hidden in href.',
    ['The text between the tags is shown.', 'href is an address, not text.']),
  po(s(2), 2, 'What does the browser show?', ['<p>One<br>Two</p>'],
    ['OneTwo', 'One and Two on two lines', 'One only', 'One Two with a line between them'], 1,
    'br breaks the line, so Two starts on a new line inside the same paragraph.',
    ['br means break.', 'It stays in the same paragraph.']),
  po(s(2), 3, 'How does the word Hi look?', ['<strong>Hi</strong>'],
    ['Bold', 'Italic', 'Underlined', 'Normal'], 0,
    'strong makes the text bold to show importance.',
    ['strong means important.', 'It is usually bold.']),
  po(s(2), 4, 'Which attribute holds the address of a link?', ['<a ____="https://example.com">Site</a>'],
    ['src', 'href', 'link', 'url'], 1,
    'The href attribute holds the address of a link.',
    ['It stands for hypertext reference.', 'src is for images.']),
  po(s(2), 5, 'Where does this link go?', ['<a href="page2.html">Next</a>'],
    ['To a file called page2.html in the same folder', 'To a website called page2', 'To the top of the page', 'Nowhere'], 0,
    'A plain file name points to a file in the same folder as the current page.',
    ['There is no https.', 'It is a file name.']),
  fb(s(2), 6, 'Fill the blank so the link has an address.', ['<a ____="https://example.com">Go</a>'],
    ['href', 'src', 'link', 'to'], 0,
    'href holds the address.',
    ['It is a four letter word.', 'It starts with h.']),
  fb(s(2), 7, 'Fill the blank so the second line starts on a new line.', ['<p>Line one<____>Line two</p>'],
    ['br', 'hr', 'p', 'b'], 0,
    'br breaks the line without starting a new paragraph.',
    ['It is two letters.', 'It stands for break.']),
  ty(s(2), 9 - 1, 'Type the tag name that makes text important (bold).', ['<____>Warning</____>'],
    ['strong', 'b'],
    'strong marks important text, and it is usually bold.',
    ['Six letters.', 'b also works.'],
    'Type the tag name'),
  dr(s(2), 9, 'Put the lines in order to make a paragraph with a link.',
    ['<p>', '  Visit <a href="https://example.com">here</a>', '</p>'],
    'The paragraph opens, the content with the link goes inside, and then it closes.',
    ['The opening tag is first.', 'The closing tag is last.']),
  gr(s(2), 10, 'Tap every correct link.',
    [
      ['<a href="x.html">Go</a>', true],
      ['<a href="https://example.com">Site</a>', true],
      ['<a href="#top">Top</a>', true],
      ['<a link="x.html">Go</a>', false],
      ['<a>https://example.com</a>', false],
      ['<a href="x.html">Go<a>', false],
    ],
    'A link needs the href attribute and a proper closing </a> tag.',
    ['Is href used?', 'Is the tag closed with a slash?']),
];

module.exports = { lessons, puzzles };
