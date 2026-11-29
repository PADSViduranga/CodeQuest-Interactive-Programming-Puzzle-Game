const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `hc_int_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Forms',
    explanation:
      'A <form> collects input and sends it to the address in its action attribute, using the method (get or post). The <input> tag has no closing tag, and its type decides what it is: text, password (typed letters are hidden), email, checkbox and more. A <label for="id"> is linked to the input with the same id, so clicking the label focuses the input. <select> with <option> makes a dropdown, and a <button type="submit"> sends the form.',
    example: ['<form action="/save" method="post">', '  <label for="n">Name</label>', '  <input id="n" type="text">', '  <button type="submit">Send</button>', '</form>'],
    output: ['a labelled text box and a Send button'],
    tip: 'The for in a label must match the id of the input.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does the visitor see?', ['<input type="text" name="user">'],
    ['A single line text box', 'A checkbox', 'A button', 'Nothing'], 0,
    'type="text" makes a one line text box.',
    ['text is the default kind of input.', 'name is only for the server.']),
  po(s(1), 2, 'What happens as the visitor types?', ['<input type="password">'],
    ['The letters are shown normally', 'The letters are hidden as dots', 'Nothing can be typed', 'The page reloads'], 1,
    'A password field hides what is typed.',
    ['It protects what is typed.', 'Letters appear as dots.']),
  po(s(1), 3, 'What happens when the visitor clicks the word Email?', ['<label for="e">Email</label>', '<input id="e" type="text">'],
    ['Nothing', 'The text box gets focus', 'The page reloads', 'The word becomes bold'], 1,
    'The label for matches the id, so clicking the label focuses the input.',
    ['for matches an id.', 'They are linked.']),
  po(s(1), 4, 'What does the visitor see?', ['<select>', '  <option>A</option>', '  <option>B</option>', '</select>'],
    ['A dropdown with A and B', 'Two buttons', 'Two checkboxes', 'A text box'], 0,
    'select with option tags makes a dropdown list.',
    ['Each option is a choice.', 'select is the container.']),
  po(s(1), 5, 'What does the visitor see?', ['<input type="checkbox" checked>'],
    ['An empty tick box', 'A tick box that is already ticked', 'A text box', 'A button'], 1,
    'The checked attribute makes the box start ticked.',
    ['checked means ticked.', 'It is a checkbox.']),
  fb(s(1), 6, 'Fill the blank to make an email box.', ['<input ____="email">'],
    ['type', 'kind', 'name', 'class'], 0,
    'The type attribute decides what kind of input it is.',
    ['It is a four letter word.', 'It chooses the kind.']),
  fb(s(1), 7, 'Fill the blank for where the form is sent.', ['<form ____="/save" method="post">'],
    ['action', 'href', 'src', 'target'], 0,
    'The action attribute holds the address that receives the form.',
    ['It is what the form does.', 'Six letters.']),
  ty(s(1), 8, 'Type the attribute that connects a label to an input id.', ['<label ____="n">Name</label>'],
    ['for'],
    'The for attribute must match the id of the input.',
    ['It is a three letter word.', 'It is also a loop keyword in other languages.'],
    'Type the attribute name'),
  dr(s(1), 9, 'Put the lines in order to make a form.',
    ['<form action="/save" method="post">', '  <label for="n">Name</label>', '  <input id="n" type="text">', '  <button type="submit">Send</button>', '</form>'],
    'The form opens, the label and input go inside with the button, then it closes.',
    ['The form tag is first and last.', 'The label comes before its input.']),
  gr(s(1), 10, 'Tap every statement that is true.',
    [
      ['A form groups inputs and sends them', true],
      ['type="password" hides typed characters', true],
      ['label for must match the input id', true],
      ['input needs a closing </input> tag', false],
      ['type="checkbox" gives a text box', false],
      ['A button with type="submit" sends the form', true],
    ],
    'input is a tag with no closing tag, and a checkbox is a tick box, not a text box.',
    ['input stands alone.', 'checkbox means tick box.']),
];

module.exports = { lessons, puzzles };
