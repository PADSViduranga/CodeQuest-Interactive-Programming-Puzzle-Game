const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `js_adv_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Error Handling',
    explanation:
      'When something goes wrong JavaScript throws an error and the program stops. try and catch let you handle it and carry on. finally always runs. You can throw your own error with throw new Error("message") and read the text with e.message. Common errors come from calling a function that does not exist or parsing bad JSON.',
    example: ['try {', '  throw new Error("boom");', '} catch (e) {', '  console.log(e.message);', '} finally {', '  console.log("done");', '}'],
    output: ['boom', 'done'],
    tip: 'Only wrap the code that can really fail in try.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['try {', '  JSON.parse("{bad");', '} catch (e) {', '  console.log("bad json");', '}'],
    ['bad json', 'Nothing', 'An error crash', '{bad'], 0,
    'The text is not valid JSON, so parse throws and catch runs.',
    ['"{bad" is not valid JSON.', 'The catch block runs.']),
  po(s(6), 2, 'What does this code print?', ['try {', '  throw new Error("boom");', '} catch (e) {', '  console.log(e.message);', '}'],
    ['Error', 'boom', 'e', 'Nothing'], 1,
    'e.message holds the text given to new Error.',
    ['message is the text of the error.', 'It was "boom".']),
  po(s(6), 3, 'What do these lines print?', ['try {', '  console.log("a");', '} finally {', '  console.log("done");', '}'],
    ['a', 'done', 'a then done', 'An error crash'], 2,
    'The try part prints a and finally always runs after it.',
    ['finally always runs.', 'try runs first.']),
  po(s(6), 4, 'What does this code print?', ['try {', '  undefinedFunction();', '} catch (e) {', '  console.log("oops");', '}'],
    ['oops', 'Nothing', 'undefined', 'An error crash'], 0,
    'The function does not exist, so calling it throws an error and catch runs.',
    ['Calling a missing function is an error.', 'catch handles it.']),
  po(s(6), 5, 'What does this code print?', ['try {', '  console.log("fine");', '} catch (e) {', '  console.log("bad");', '}'],
    ['fine', 'bad', 'fine then bad', 'An error crash'], 0,
    'No error happened, so catch is skipped.',
    ['catch only runs after an error.', 'Nothing goes wrong here.']),
  fb(s(6), 6, 'Fill the blank to catch the error.', ['try {', '  JSON.parse("{");', '} ____ (e) {', '  console.log("bad");', '}'],
    ['catch', 'except', 'rescue', 'handle'], 0,
    'JavaScript uses catch to handle errors.',
    ['Python uses except, JavaScript does not.', 'Five letters.']),
  fb(s(6), 7, 'Fill the blank to raise an error on purpose.', ['if (age < 0) {', '  ____ new Error("bad age");', '}'],
    ['throw', 'raise', 'error', 'return'], 0,
    'throw creates an error on purpose.',
    ['Python uses raise, JavaScript does not.', 'Five letters.']),
  ty(s(6), 8, 'Type the keyword for code that always runs.', ['try {', '  run();', '} ____ {', '  console.log("cleanup");', '}'],
    ['finally'],
    'finally runs whether or not there was an error.',
    ['It runs at the very end.', 'Seven letters.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the code prints boom.',
    ['try {', '  throw new Error("boom");', '} catch (e) {', '  console.log(e.message);', '}'],
    'try comes first, then catch.',
    ['try starts the block.', 'catch comes after it.']),
  gr(s(6), 10, 'Tap every line that causes an error when it runs on its own.',
    [
      ['JSON.parse("{")', true],
      ['null.x', true],
      ['undefinedFunction()', true],
      ['throw new Error("x")', true],
      ['JSON.parse("[]")', false],
      ['"abc".length', false],
    ],
    'Bad JSON, reading a property of null, calling a missing function and throw all cause errors.',
    ['Look for something impossible.', '"[]" is valid JSON.']),
];

module.exports = { lessons, puzzles };
