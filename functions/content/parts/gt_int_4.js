const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_int_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Stash',
    explanation:
      'git stash puts your uncommitted changes on a shelf and gives you a clean working folder, handy when you must switch branches in the middle of work. git stash list shows the shelf. git stash pop brings back the latest stash and removes it from the list. git stash apply brings it back but keeps it on the list. By default untracked files are not stashed, so use git stash -u to include them.',
    example: ['git stash', 'git switch hotfix', 'git switch feature', 'git stash pop'],
    output: ['your unfinished work is back'],
    tip: 'pop removes the stash, apply keeps it.',
  },
};

const puzzles = [
  po(s(4), 1, 'What does this command do?', ['$ git stash'],
    ['Saves uncommitted changes and cleans the working folder', 'Commits the changes', 'Deletes the changes forever', 'Pushes the changes'], 0,
    'The changes are put on a shelf so you can come back to them.',
    ['stash means to store away.', 'Nothing is lost.']),
  po(s(4), 2, 'What does this command do?', ['$ git stash pop'],
    ['Reapplies the latest stash and removes it from the list', 'Reapplies the stash and keeps it', 'Creates a new stash', 'Deletes all stashes'], 0,
    'pop applies the stash and then drops it from the list.',
    ['pop removes it.', 'It brings the work back.']),
  po(s(4), 3, 'What does this command show?', ['$ git stash list'],
    ['The saved stashes', 'The commit history', 'The branches', 'The staged files'], 0,
    'git stash list shows every stash on the shelf.',
    ['list shows items.', 'It is about the shelf.']),
  po(s(4), 4, 'Which command brings the stash back but keeps it in the list?', ['git stash pop', 'git stash apply', 'git stash drop', 'git stash list'],
    ['git stash pop', 'git stash apply', 'git stash drop', 'git stash list'], 1,
    'apply reapplies the changes and leaves the stash in the list.',
    ['pop removes it.', 'One of them keeps it.']),
  po(s(4), 5, 'You also created a new untracked file. Which command stashes it too?', ['$ git stash ____'],
    ['-u', '-x', '-p', '-q'], 0,
    '-u includes untracked files in the stash.',
    ['u stands for untracked.', 'A dash and one letter.']),
  fb(s(4), 6, 'Fill the blank to bring back the latest stash and remove it.', ['$ git stash ____'],
    ['pop', 'push', 'drop', 'clear'], 0,
    'git stash pop applies and removes the latest stash.',
    ['It is a three letter word.', 'Like popping off a stack.']),
  fb(s(4), 7, 'Fill the blank to see your stashes.', ['$ git stash ____'],
    ['list', 'show', 'view', 'all'], 0,
    'git stash list prints the saved stashes.',
    ['It is a four letter word.', 'It lists them.']),
  ty(s(4), 8, 'Type the full Git command that saves uncommitted work temporarily.', ['$ ____'],
    ['git stash'],
    'git stash shelves your uncommitted changes.',
    ['It starts with git.', 'The second word is stash.'],
    'Type the command'),
  dr(s(4), 9, 'Put the commands in order to fix something on another branch and come back.',
    ['git stash', 'git switch hotfix', 'git switch feature', 'git stash pop'],
    'Stash, switch to the other branch, switch back and then pop the stash.',
    ['Stash before you switch.', 'Pop comes last.']),
  gr(s(4), 10, 'Tap every statement that is true.',
    [
      ['git stash saves uncommitted changes temporarily', true],
      ['git stash pop reapplies and removes the stash', true],
      ['git stash apply removes the stash', false],
      ['git stash list shows saved stashes', true],
      ['git stash -u includes untracked files', true],
      ['git stash commits your changes to the branch', false],
    ],
    'apply keeps the stash, and stashing does not create a commit on your branch.',
    ['apply keeps it.', 'A stash is not a commit on the branch.']),
];

module.exports = { lessons, puzzles };
