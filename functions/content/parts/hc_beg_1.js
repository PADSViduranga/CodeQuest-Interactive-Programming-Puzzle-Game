const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_beg_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'HTML Structure',
    explanation:
      'HTML describes the content of a web page using tags in angle brackets. Most tags come in pairs: an opening tag like <p> and a closing tag like </p> with a slash. A page has <html> around everything, a <head> for information such as the <title>, and a <body> for everything visible. Headings go from <h1> (biggest) to <h6> (smallest) and <p> makes a paragraph. A comment <!-- like this --> is never shown.',
    example: ['<!DOCTYPE html>', '<html>', '<head><title>My Page</title></head>', '<body>', '  <h1>Hello</h1>', '  <p>Welcome!</p>', '</body>', '</html>'],
    output: ['A big heading Hello and a paragraph Welcome!'],
    tip: 'Everything you can see on the page lives inside <body>.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does the browser show?', ['<h1>Hello</h1>'],
    ['Hello as a large heading', 'The text <h1>Hello</h1>', 'Nothing', 'Hello in small text'], 0,
    'The h1 tag makes a large top level heading, and the tags themselves are not shown.',
    ['h1 is the biggest heading.', 'Tags are instructions, not text.']),
  po(s(1), 2, 'What does the browser show?', ['<p>Hi</p>', '<p>There</p>'],
    ['HiThere on one line', 'Hi and There on separate lines', 'Only Hi', 'Only There'], 1,
    'Each paragraph starts on a new line with space between them.',
    ['p makes a paragraph.', 'Paragraphs are block elements.']),
  po(s(1), 3, 'Which element holds everything that is visible on the page?', ['<html>', '  <head>...</head>', '  <body>...</body>', '</html>'],
    ['html only', 'head', 'body', 'title'], 2,
    'The body holds the visible content. The head holds information about the page.',
    ['Visible content goes in one of the two parts.', 'Not the head.']),
  po(s(1), 4, 'What does the browser show?', ['<!-- note -->', '<p>Shown</p>'],
    ['note and Shown', 'Shown', 'note', 'Nothing'], 1,
    'A comment is never shown, only the paragraph appears.',
    ['Comments are hidden.', '<!-- --> marks a comment.']),
  po(s(1), 5, 'Where is the text My Page shown?', ['<head>', '  <title>My Page</title>', '</head>'],
    ['As a heading on the page', 'In the browser tab', 'As a paragraph', 'Nowhere'], 1,
    'The title appears in the browser tab or window title, not on the page.',
    ['Look at the top of the browser.', 'title lives in head.']),
  fb(s(1), 6, 'Fill the blank so the heading opens correctly.', ['<____>Welcome</h1>'],
    ['h1', 'head', 'p', 'title'], 0,
    'The closing tag is </h1> so the opening tag is <h1>.',
    ['Match the closing tag.', 'It is the biggest heading.']),
  fb(s(1), 7, 'Fill the blank so the closing tag is correct.', ['<p>Hello<____p>'],
    ['/', '\\', '!', '?'], 0,
    'A closing tag has a slash before the name.',
    ['It is a forward slash.', 'The closing tag is </p>.']),
  ty(s(1), 8, 'Type the name of the tag that makes a paragraph (just the letters, no brackets).', ['<____>Some text</____>'],
    ['p'],
    'The p tag makes a paragraph.',
    ['It is a single letter.', 'It stands for paragraph.'],
    'Type the tag name'),
  dr(s(1), 9, 'Put the lines in order to make a simple web page.',
    ['<!DOCTYPE html>', '<html>', '<head>', '<title>My Page</title>', '</head>', '<body>', '<h1>Hello</h1>', '</body>', '</html>'],
    'The doctype comes first, then html, then head with the title, then body with the content.',
    ['head comes before body.', 'Close tags in reverse order.']),
  gr(s(1), 10, 'Tap every real heading tag.',
    [
      ['<h1>', true],
      ['<h2>', true],
      ['<h6>', true],
      ['<h7>', false],
      ['<head>', false],
      ['<heading>', false],
    ],
    'HTML has headings h1 to h6 only. head is the page header section, not a heading.',
    ['Headings go from 1 to 6.', 'head is not a heading.']),
];

module.exports = { lessons, puzzles };
