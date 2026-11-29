const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_beg_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Staging and Committing',
    explanation:
      'Git has three areas: the working folder (your files), the staging area (changes picked for the next save) and the repository (saved history). git add file puts a change in the staging area and git add . stages everything in the folder. git commit -m "message" saves the staged changes as a commit, a snapshot with a message. A commit only contains what was staged.',
    example: ['git add notes.txt', 'git commit -m "Add notes"', 'git status'],
    output: ['1 file changed', 'nothing to commit, working tree clean'],
    tip: 'Write messages that say what changed, like Add login page.',
  },
};

const puzzles = [
  po(s(2), 1, 'What does git status show after this?', ['$ git add notes.txt'],
    ['notes.txt is staged and ready to commit', 'notes.txt is deleted', 'notes.txt is committed', 'notes.txt is untracked'], 0,
    'git add moves the file into the staging area.',
    ['add means stage.', 'It is not saved yet.']),
  po(s(2), 2, 'What does this command do?', ['$ git commit -m "Add notes"'],
    ['Saves the staged changes with the message Add notes', 'Stages the changes', 'Uploads to GitHub', 'Deletes the changes'], 0,
    'git commit saves the staged changes as a snapshot, and -m gives the message.',
    ['commit saves a snapshot.', '-m is the message.']),
  po(s(2), 3, 'What does this command do?', ['$ git add .'],
    ['Stages every change in the current folder', 'Commits everything', 'Deletes everything', 'Shows the history'], 0,
    'The dot means the current folder, so everything in it is staged.',
    ['The dot is the current folder.', 'It stages, not commits.']),
  po(s(2), 4, 'You edited notes.txt but did not run git add. What happens?', ['$ git commit -m "Update notes"'],
    ['The edit is committed', 'Nothing is committed because nothing was staged', 'The file is deleted', 'Git asks for a password'], 1,
    'A commit only contains staged changes. Git says there is nothing to commit.',
    ['Commit uses the staging area.', 'The edit was never staged.']),
  po(s(2), 5, 'You ran git add notes.txt. Which area holds the change now?', ['working folder -> staging area -> repository'],
    ['Working folder only', 'Staging area', 'Repository', 'Remote server'], 1,
    'git add moves the change into the staging area. git commit moves it into the repository.',
    ['add is the first step.', 'It is the middle area.']),
  fb(s(2), 6, 'Fill the blank to stage a file.', ['$ git ____ notes.txt'],
    ['add', 'stage', 'put', 'save'], 0,
    'git add stages a file.',
    ['It is a three letter word.', 'It adds to the staging area.']),
  fb(s(2), 7, 'Fill the blank to give the commit a message.', ['$ git commit ____ "Add notes"'],
    ['-m', '-a', '-x', '-s'], 0,
    '-m is followed by the commit message.',
    ['m stands for message.', 'It is a dash and a letter.']),
  ty(s(2), 8, 'Type the flag that gives a commit message.', ['$ git commit ____ "Fix typo"'],
    ['-m'],
    '-m supplies the message directly on the command line.',
    ['A dash and one letter.', 'm stands for message.'],
    'Type the flag'),
  dr(s(2), 9, 'Put the commands in order to save a new file in Git.',
    ['echo hello > notes.txt', 'git add notes.txt', 'git commit -m "Add notes"', 'git status'],
    'Make the file, stage it, commit it and then check that the tree is clean.',
    ['Stage before you commit.', 'Check the status last.']),
  gr(s(2), 10, 'Tap every statement that is true.',
    [
      ['git add stages changes', true],
      ['git commit saves staged changes', true],
      ['git commit includes unstaged changes', false],
      ['git add . stages everything in the folder', true],
      ['A commit message describes the change', true],
      ['git commit -m needs no message text', false],
    ],
    'Commits only include staged changes, and -m must be followed by a message.',
    ['Commit uses the staging area.', '-m is followed by text.']),
];

module.exports = { lessons, puzzles };
