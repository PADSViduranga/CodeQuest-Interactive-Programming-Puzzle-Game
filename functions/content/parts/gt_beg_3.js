const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_beg_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'History',
    explanation:
      'git log shows the commit history, newest first. git log --oneline shows one short line for each commit with a short id and the message. git diff shows the changes you have made that are not staged yet, line by line. git diff --staged shows the changes that are staged. In a diff, lines starting with + were added and lines starting with - were removed.',
    example: ['git log --oneline', 'git diff', 'git diff --staged'],
    output: ['a1b2c3d Add notes', 'a diff of unstaged changes', 'a diff of staged changes'],
    tip: 'Press q to leave the log view.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this command show?', ['$ git log --oneline'],
    ['One short line per commit with an id and a message', 'The full contents of every file', 'Only the last file changed', 'The list of branches'], 0,
    '--oneline shortens each commit to its short id and message.',
    ['oneline is one line per commit.', 'It is a compact log.']),
  po(s(3), 2, 'Where is the most recent commit in the log?', ['$ git log'],
    ['At the top', 'At the bottom', 'It is not shown', 'In the middle'], 0,
    'git log lists the newest commit first.',
    ['Newest first.', 'The top is the latest.']),
  po(s(3), 3, 'What does this command show?', ['$ git diff'],
    ['The unstaged changes, line by line', 'The commit history', 'The staged changes', 'The list of files'], 0,
    'git diff compares your working files with the staging area and shows the unstaged changes.',
    ['diff means difference.', 'It does not show staged changes.']),
  po(s(3), 4, 'What does this command show?', ['$ git diff --staged'],
    ['The changes that are staged for the next commit', 'The unstaged changes', 'The commit history', 'The remote branches'], 0,
    '--staged compares the staging area with the last commit.',
    ['staged means in the staging area.', 'It is what the next commit contains.']),
  po(s(3), 5, 'What does the line starting with + mean?', ['-Hello', '+Hello, world'],
    ['That line was added', 'That line was removed', 'That line is a comment', 'That line is an error'], 0,
    'In a diff, + marks an added line and - marks a removed line.',
    ['+ means plus.', '- is the old version.']),
  fb(s(3), 6, 'Fill the blank to see the history as one line per commit.', ['$ git ____ --oneline'],
    ['log', 'history', 'show', 'list'], 0,
    'git log --oneline shows a compact history.',
    ['It is a three letter word.', 'It is a record.']),
  fb(s(3), 7, 'Fill the blank to see the staged changes.', ['$ git diff ____'],
    ['--staged', '--added', '--unstaged', '--ready'], 0,
    'git diff --staged shows what is staged.',
    ['It starts with two dashes.', 'The word means in the staging area.']),
  ty(s(3), 8, 'Type the full Git command that shows the commit history.', ['$ ____'],
    ['git log'],
    'git log lists the commits.',
    ['It starts with git.', 'The second word is log.'],
    'Type the command'),
  dr(s(3), 9, 'Put the commands in order to review, save and check your work.',
    ['git status', 'git diff', 'git add .', 'git commit -m "Fix typo"', 'git log --oneline'],
    'Check the status, review the changes, stage them, commit and then look at the history.',
    ['Review before you stage.', 'The log shows the new commit last.']),
  gr(s(3), 10, 'Tap every statement that is true.',
    [
      ['git log shows the commit history', true],
      ['git diff shows what changed', true],
      ['Lines starting with + were added', true],
      ['Lines starting with - were added', false],
      ['git log shows the oldest commit first by default', false],
      ['git diff --staged shows staged changes', true],
    ],
    'Lines starting with - were removed, and git log shows the newest commit first.',
    ['- is for removed.', 'The log starts with the latest.']),
];

module.exports = { lessons, puzzles };
