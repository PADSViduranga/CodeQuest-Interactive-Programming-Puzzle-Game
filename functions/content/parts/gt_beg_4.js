const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_beg_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Undoing Changes',
    explanation:
      'git restore file throws away unstaged edits and brings the file back to how it was at the last commit. git restore --staged file unstages a file but keeps your edits. git commit --amend -m "New message" replaces the last commit message. git revert HEAD makes a new commit that undoes the last commit, so history is kept. git reset --hard throws away all uncommitted work and cannot be undone, so use it with care.',
    example: ['git restore notes.txt', 'git restore --staged notes.txt', 'git revert HEAD'],
    output: ['edits discarded', 'file unstaged', 'a new commit that undoes the last one'],
    tip: 'Prefer revert for shared history and restore for local edits.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this command do?', ['$ git restore notes.txt'],
    ['Discards unstaged edits in notes.txt', 'Stages notes.txt', 'Commits notes.txt', 'Deletes notes.txt from history'], 0,
    'git restore brings the file back to its last committed state and the edits are lost.',
    ['restore goes back to the saved version.', 'The edits are thrown away.']),
  po(s(4), 2, 'What does this command do?', ['$ git restore --staged notes.txt'],
    ['Unstages the file but keeps the edits', 'Deletes the edits', 'Commits the file', 'Deletes the file'], 0,
    '--staged takes the change out of the staging area and leaves your working file alone.',
    ['staged is about the staging area.', 'Your edits stay in the file.']),
  po(s(4), 3, 'What does this command do?', ['$ git commit --amend -m "New message"'],
    ['Replaces the message of the last commit', 'Creates a second commit', 'Deletes the last commit and its changes', 'Uploads the commit'], 0,
    '--amend rewrites the last commit, here with a new message.',
    ['amend means correct.', 'It changes the latest commit.']),
  po(s(4), 4, 'What does this command do?', ['$ git revert HEAD'],
    ['Creates a new commit that undoes the last commit', 'Deletes the last commit from history', 'Discards unstaged edits', 'Switches branch'], 0,
    'revert adds a new commit with the opposite changes, so the history is kept.',
    ['revert makes an opposite commit.', 'Nothing is erased.']),
  po(s(4), 5, 'Which command is dangerous because it throws away uncommitted work?', ['git status', 'git log', 'git reset --hard', 'git diff'],
    ['git status', 'git log', 'git reset --hard', 'git diff'], 2,
    'git reset --hard discards uncommitted changes and they cannot be recovered.',
    ['One of them changes files.', 'The others only read.']),
  fb(s(4), 6, 'Fill the blank to discard the edits in a file.', ['$ git ____ notes.txt'],
    ['restore', 'undo', 'discard', 'erase'], 0,
    'git restore brings the file back to the last commit.',
    ['It restores the old version.', 'It is a seven letter word.']),
  fb(s(4), 7, 'Fill the blank to unstage a file.', ['$ git restore ____ notes.txt'],
    ['--staged', '--remove', '--unstage', '--index'], 0,
    'git restore --staged removes a file from the staging area.',
    ['It starts with two dashes.', 'It refers to the staging area.']),
  ty(s(4), 8, 'Type the Git command that creates a new commit undoing an earlier one.', ['$ git ____ HEAD'],
    ['revert'],
    'git revert HEAD undoes the last commit with a new commit.',
    ['It is a six letter word.', 'It starts with r.'],
    'Type the missing word'),
  dr(s(4), 9, 'Put the commands in order to unstage a file and then discard its edits.',
    ['git status', 'git restore --staged notes.txt', 'git restore notes.txt', 'git status'],
    'Check the status, unstage the file, discard the edits and check again.',
    ['Unstage before you discard.', 'Check the status at both ends.']),
  gr(s(4), 10, 'Tap every statement that is true.',
    [
      ['git restore file discards unstaged edits', true],
      ['git revert keeps history by adding a new commit', true],
      ['git reset --hard can lose uncommitted work', true],
      ['git restore --staged deletes your edits', false],
      ['git commit --amend changes the last commit', true],
      ['git revert deletes the old commit from history', false],
    ],
    '--staged only unstages, and revert adds a new commit instead of deleting the old one.',
    ['--staged keeps the edits.', 'revert never erases history.']),
];

module.exports = { lessons, puzzles };
