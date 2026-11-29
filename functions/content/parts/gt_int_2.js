const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_int_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Merging',
    explanation:
      'If main has not moved since you branched, git merge simply moves main forward to your latest commit. This is a fast forward and makes no new commit. If both branches have new commits, Git creates a merge commit with two parents. git merge --no-ff always creates a merge commit. After merging, git branch -d name deletes the branch label (the commits stay). git log --oneline --graph draws the branch structure.',
    example: ['git switch main', 'git merge feature', 'git branch -d feature', 'git log --oneline --graph'],
    output: ['feature is merged and its branch name deleted'],
    tip: 'You merge into the branch you are on.',
  },
};

const puzzles = [
  po(s(2), 1, 'main has not changed since feature branched off. What kind of merge is this?', ['$ git switch main', '$ git merge feature'],
    ['A fast forward that makes no merge commit', 'A merge with a conflict', 'A merge commit with two parents', 'Nothing happens'], 0,
    'Main is simply moved forward to feature latest commit.',
    ['Main did not move.', 'Git just slides the pointer.']),
  po(s(2), 2, 'Both main and feature have new commits. What does the merge create?', ['$ git switch main', '$ git merge feature'],
    ['A merge commit with two parents', 'A fast forward', 'A new branch', 'Nothing'], 0,
    'When both branches have moved, Git makes a merge commit that joins them.',
    ['Both lines of work are joined.', 'The commit has two parents.']),
  po(s(2), 3, 'What does the flag do?', ['$ git merge --no-ff feature'],
    ['Always creates a merge commit, even if a fast forward is possible', 'Cancels the merge', 'Deletes feature', 'Forces a push'], 0,
    '--no-ff means no fast forward, so a merge commit is always made.',
    ['ff stands for fast forward.', 'no means do not.']),
  po(s(2), 4, 'What does this delete?', ['$ git branch -d feature'],
    ['The branch name only, the commits stay in history if merged', 'All commits of feature', 'The whole repository', 'The main branch'], 0,
    '-d removes the branch label. Merged commits are still reachable from the branch you merged into.',
    ['A branch is a label.', 'Merged commits are safe.']),
  po(s(2), 5, 'What does this command show?', ['$ git log --oneline --graph'],
    ['A drawing of the branches and merges', 'Only the latest commit', 'The staged files', 'The remote branches'], 0,
    '--graph draws the branch structure next to the commits.',
    ['graph means drawing.', 'It shows how branches join.']),
  fb(s(2), 6, 'Fill the blank so a merge commit is always created.', ['$ git merge ____ feature'],
    ['--no-ff', '--force', '--abort', '--squash'], 0,
    '--no-ff prevents a fast forward.',
    ['ff means fast forward.', 'It starts with two dashes.']),
  fb(s(2), 7, 'Fill the blank to delete a merged branch.', ['$ git branch ____ feature'],
    ['-d', '-c', '-m', '-v'], 0,
    'git branch -d deletes a branch that has been merged.',
    ['d stands for delete.', 'A dash and one letter.']),
  ty(s(2), 8, 'Type the flag that draws the branch structure in the log.', ['$ git log --oneline ____'],
    ['--graph'],
    '--graph draws the commit graph.',
    ['It starts with two dashes.', 'A graph is a drawing.'],
    'Type the flag'),
  dr(s(2), 9, 'Put the commands in order to merge a finished feature and clean up.',
    ['git switch main', 'git merge feature', 'git branch -d feature', 'git log --oneline --graph'],
    'Go to main, merge, delete the branch and look at the result.',
    ['Switch before you merge.', 'Delete after merging.']),
  gr(s(2), 10, 'Tap every statement that is true.',
    [
      ['A fast forward merge makes no new commit', true],
      ['Merging diverged branches creates a merge commit', true],
      ['--no-ff always creates a merge commit', true],
      ['git branch -d deletes the commits', false],
      ['git log --graph shows branches', true],
      ['A fast forward is only possible when both branches changed', false],
    ],
    '-d deletes the branch name only, and a fast forward needs the target branch to be unchanged.',
    ['A branch is only a label.', 'Fast forward needs no divergence.']),
];

module.exports = { lessons, puzzles };
