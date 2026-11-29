const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_beg_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Branches',
    explanation:
      'A branch is an independent line of work, so you can try something new without touching the main code. git branch lists branches (the current one has a star) and git branch name creates one without switching to it. git switch name moves to a branch and git switch -c name creates a branch and switches to it. When the work is finished, go back to main and run git merge name to bring those commits in.',
    example: ['git switch -c feature', 'git add .', 'git commit -m "Add feature"', 'git switch main', 'git merge feature'],
    output: ['the feature commits are now in main'],
    tip: 'Merge into the branch you are standing on.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this command do?', ['$ git branch feature'],
    ['Creates a branch called feature but stays on the current branch', 'Creates the branch and switches to it', 'Deletes the branch feature', 'Merges feature into main'], 0,
    'git branch name only creates the branch. You still need git switch to move to it.',
    ['branch alone does not switch.', 'It just creates.']),
  po(s(5), 2, 'What does this command do?', ['$ git switch feature'],
    ['Moves to the branch feature', 'Creates the branch feature', 'Deletes the branch feature', 'Merges feature'], 0,
    'git switch changes the current branch.',
    ['switch means move to.', 'The branch must already exist.']),
  po(s(5), 3, 'What does this command do?', ['$ git switch -c login'],
    ['Creates the branch login and switches to it', 'Only creates the branch login', 'Deletes the branch login', 'Commits to login'], 0,
    '-c creates the branch and then switches to it.',
    ['c stands for create.', 'It does both steps.']),
  po(s(5), 4, 'What does the star mean in the output?', ['$ git branch', '  feature', '* main'],
    ['main is the current branch', 'main is deleted', 'main has an error', 'feature is the current branch'], 0,
    'The star marks the branch you are on.',
    ['It marks where you are.', 'Look at which line has it.']),
  po(s(5), 5, 'You are on main. What does this command do?', ['$ git merge feature'],
    ['Brings the commits of feature into main', 'Deletes feature', 'Brings the commits of main into feature', 'Switches to feature'], 0,
    'git merge brings the named branch into the branch you are on.',
    ['You merge into where you stand.', 'main is the current branch.']),
  fb(s(5), 6, 'Fill the blank to move to the branch feature.', ['$ git ____ feature'],
    ['switch', 'jump', 'go', 'move'], 0,
    'git switch moves to a branch.',
    ['It is a six letter word.', 'It starts with s.']),
  fb(s(5), 7, 'Fill the blank to create the branch and switch to it.', ['$ git switch ____ login'],
    ['-c', '-m', '-x', '-n'], 0,
    '-c creates the branch and switches to it.',
    ['c stands for create.', 'A dash and one letter.']),
  ty(s(5), 8, 'Type the full Git command that lists the branches.', ['$ ____'],
    ['git branch'],
    'git branch lists the branches and marks the current one.',
    ['It starts with git.', 'The second word is branch.'],
    'Type the command'),
  dr(s(5), 9, 'Put the commands in order to build a feature on its own branch and merge it.',
    ['git switch -c feature', 'git add .', 'git commit -m "Add feature"', 'git switch main', 'git merge feature'],
    'Create the branch, commit on it, go back to main and merge.',
    ['Commit before you switch back.', 'Merge from main.']),
  gr(s(5), 10, 'Tap every statement that is true.',
    [
      ['A branch is an independent line of work', true],
      ['git switch changes the current branch', true],
      ['git merge combines branches', true],
      ['git branch feature switches to feature', false],
      ['The main branch is deleted when you create a new branch', false],
      ['git switch -c creates and switches', true],
    ],
    'git branch name only creates the branch, and main stays when you create another one.',
    ['branch does not switch.', 'main is not touched.']),
];

module.exports = { lessons, puzzles };
