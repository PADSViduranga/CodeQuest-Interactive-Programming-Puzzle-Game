const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_adv_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Bisect and Blame',
    explanation:
      'git blame file shows, for every line, which commit and which author changed it last, which helps you find out why a line looks the way it does. git bisect finds the commit that introduced a bug using binary search. Start with git bisect start, mark the current commit with git bisect bad and a known working one with git bisect good id. Git checks out a commit halfway between, you test it and mark it good or bad, and it repeats until it names the first bad commit. Finish with git bisect reset.',
    example: ['git bisect start', 'git bisect bad', 'git bisect good a1b2c3', 'git bisect reset'],
    output: ['Git names the first bad commit'],
    tip: 'Bisect needs only about log2(n) tests for n commits.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this command show?', ['$ git blame app.js'],
    ['For each line, the commit and author that last changed it', 'The full history of the repository', 'Which files are ignored', 'The list of branches'], 0,
    'blame annotates each line with who changed it last and in which commit.',
    ['It points a finger.', 'It works line by line.']),
  po(s(5), 2, 'What does git bisect do?', ['$ git bisect start'],
    ['Finds the commit that introduced a bug using binary search', 'Splits a commit in two', 'Merges two branches', 'Deletes old commits'], 0,
    'Bisect halves the range of commits at each step to find the first bad one.',
    ['Binary search.', 'It narrows down the culprit.']),
  po(s(5), 3, 'About 100 commits lie between a good and a bad commit. About how many tests does bisect need?', ['100 commits between good and bad'],
    ['1', '7', '50', '100'], 1,
    'Each test halves the range, and 100 halves down to 1 in about 7 steps.',
    ['Each step halves the range.', '2 to the power of 7 is 128.']),
  po(s(5), 4, 'What does this command do?', ['$ git bisect reset'],
    ['Ends the bisect session and returns to your original branch', 'Marks the commit as bad', 'Deletes the bad commit', 'Resets the whole repository'], 0,
    'reset ends the bisect and puts you back where you started.',
    ['It finishes the session.', 'You return to your branch.']),
  po(s(5), 5, 'What does this command mean?', ['$ git bisect good'],
    ['The commit you are on works fine', 'The commit you are on has the bug', 'The bisect is finished', 'The commit is deleted'], 0,
    'good tells Git that the current commit does not have the bug.',
    ['good means no bug here.', 'It guides the search.']),
  fb(s(5), 6, 'Fill the blank to see who last changed each line.', ['$ git ____ app.js'],
    ['blame', 'who', 'author', 'history'], 0,
    'git blame shows the author of each line.',
    ['It is a five letter word.', 'It assigns responsibility.']),
  fb(s(5), 7, 'Fill the blank to tell Git the current commit has the bug.', ['$ git bisect ____'],
    ['bad', 'good', 'start', 'reset'], 0,
    'git bisect bad marks the current commit as broken.',
    ['It is a three letter word.', 'The opposite of good.']),
  ty(s(5), 8, 'Type the full Git command that shows who changed each line of a file.', ['$ ____ app.js'],
    ['git blame'],
    'git blame annotates each line with its author.',
    ['It starts with git.', 'The second word is blame.'],
    'Type the command'),
  dr(s(5), 9, 'Put the commands in order to start a bisect session and end it.',
    ['git bisect start', 'git bisect bad', 'git bisect good a1b2c3', 'git bisect reset'],
    'Start, mark the current commit bad, mark a known good commit and finally reset.',
    ['Start first.', 'Reset comes last.']),
  gr(s(5), 10, 'Tap every statement that is true.',
    [
      ['git blame shows who last changed each line', true],
      ['git bisect finds the commit that introduced a bug', true],
      ['bisect uses binary search', true],
      ['git bisect reset ends the session', true],
      ['bisect tests every commit one by one', false],
      ['git blame changes the file', false],
    ],
    'Bisect halves the range, and blame only reads the history.',
    ['Binary search skips most commits.', 'blame is read only.']),
];

module.exports = { lessons, puzzles };
