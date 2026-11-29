const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_adv_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Accessibility and Validation',
    explanation:
      'Accessible pages work for everyone, including people using screen readers or only a keyboard. Use meaningful alt text on images (an empty alt="" marks a purely decorative image), real labels on inputs, enough color contrast and visible focus outlines. aria-label gives an element a name for screen readers, for example on an icon button. Built-in validation: required stops an empty submit and type="email" checks the format. :focus styles an element that has keyboard focus.',
    example: ['<button aria-label="Close">X</button>', '<input type="email" required>', 'button:focus { outline: 2px solid blue; }'],
    output: ['a named close button, a required email box and a visible focus outline'],
    tip: 'Never remove the focus outline unless you replace it with something clear.',
  },
};

const puzzles = [
  po(s(6), 1, 'What happens when the visitor submits the empty form?', ['<form>', '  <input required>', '  <button>Send</button>', '</form>'],
    ['The form is sent anyway', 'The browser blocks it and asks for a value', 'The page reloads silently', 'The input is removed'], 1,
    'required stops the form from being submitted while the field is empty.',
    ['required means a value is needed.', 'The browser checks it.']),
  po(s(6), 2, 'What does the browser check on submit?', ['<input type="email">'],
    ['That the value looks like an email address', 'That the value is a number', 'That the box is not empty', 'Nothing'], 0,
    'type="email" asks the browser to check the format of an email address.',
    ['The type tells the browser what to expect.', 'It looks for an at sign.']),
  po(s(6), 3, 'What does a screen reader announce for this button?', ['<button aria-label="Close">X</button>'],
    ['X', 'Close', 'Button X', 'Nothing'], 1,
    'aria-label provides the accessible name, so Close is read out instead of X.',
    ['aria-label is the spoken name.', 'The visible X is not used.']),
  po(s(6), 4, 'What does an empty alt mean?', ['<img src="line.png" alt="">'],
    ['The image is broken', 'The image is decorative and screen readers skip it', 'The image is hidden for everyone', 'The image is very important'], 1,
    'An empty alt tells assistive tools to skip a purely decorative image.',
    ['Nothing useful to describe.', 'Decorative images need no description.']),
  po(s(6), 5, 'When does the outline appear?', ['button:focus { outline: 2px solid blue; }'],
    ['When the button has keyboard focus', 'When the page loads', 'When the mouse leaves', 'Never'], 0,
    ':focus applies to the element that currently has focus, for example after pressing Tab.',
    ['focus is about keyboard selection.', 'Think of pressing Tab.']),
  fb(s(6), 6, 'Fill the blank to make the field required.', ['<input ____>'],
    ['required', 'needed', 'must', 'notempty'], 0,
    'The required attribute stops an empty submit.',
    ['It is a boolean attribute.', 'Eight letters.']),
  fb(s(6), 7, 'Fill the blank to give the button a name for screen readers.', ['<button ____-label="Close">X</button>'],
    ['aria', 'name', 'title', 'screen'], 0,
    'aria-label gives an accessible name.',
    ['It is a four letter prefix.', 'It stands for accessible rich internet applications.']),
  ty(s(6), 8, 'Type the attribute that stops a form being submitted with an empty field.', ['<input type="text" ____>'],
    ['required'],
    'required makes a field mandatory.',
    ['Eight letters.', 'It starts with r.'],
    'Type the attribute'),
  dr(s(6), 9, 'Put the lines in order to make a required email field with a label.',
    ['<form>', '  <label for="e">Email</label>', '  <input id="e" type="email" required>', '</form>'],
    'The form opens, the label comes before its input and then the form closes.',
    ['The label comes first.', 'The form tag is first and last.']),
  gr(s(6), 10, 'Tap every statement that is true.',
    [
      ['alt text describes an image for screen readers', true],
      ['required stops an empty submit', true],
      ['aria-label gives an accessible name', true],
      ['Color contrast matters for readability', true],
      ['Removing focus outlines helps keyboard users', false],
      ['Using only click here as link text is best practice', false],
    ],
    'Keyboard users need focus outlines, and link text should say where the link goes.',
    ['Keyboard users need to see focus.', 'Link text should be meaningful.']),
];

module.exports = { lessons, puzzles };
