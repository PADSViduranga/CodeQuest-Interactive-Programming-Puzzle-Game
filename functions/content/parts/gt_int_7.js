const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_int_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Team Player',
    explanation:
      'The boss mixes .gitignore, merging, conflicts, stash, tags, fetch and pull requests. Think about what each command changes: files, the staging area, history, or only the remote.',
    example: ['git stash', 'git pull', 'git stash pop', 'git push'],
    output: ['up to date with the team and your work kept'],
    tip: 'Stash, pull, pop, push.',
  },
};

const puzzles = [
  po(s(7), 1, 'Does debug.log show up in git status?', ['.gitignore contains: *.log', '$ echo test > debug.log', '$ git status'],
    ['No, it is ignored', 'Yes, as untracked', 'Yes, as deleted', 'An error'], 0,
    'The pattern *.log matches debug.log, so Git ignores it.',
    ['The pattern matches the file.', 'Ignored files are hidden.']),
  po(s(7), 2, 'What is between ======= and >>>>>>> feature?', ['<<<<<<< HEAD', 'color: red;', '=======', 'color: blue;', '>>>>>>> feature'],
    ['The version from the incoming branch', 'The version from your current branch', 'A comment', 'The common ancestor'], 0,
    'The part after ======= is the incoming branch version.',
    ['The top part is HEAD.', 'The bottom part is the other branch.']),
  po(s(7), 3, 'What happens to your saved work?', ['$ git stash', '$ git pull', '$ git stash pop'],
    ['It comes back after the pull', 'It is deleted', 'It is committed', 'It is pushed'], 0,
    'The stash shelves your work, pull updates the branch and pop brings the work back.',
    ['pop reapplies the work.', 'Stash is only a shelf.']),
  po(s(7), 4, 'What does this create?', ['$ git tag -a v2.0 -m "Second release"'],
    ['An annotated tag on the current commit', 'A branch named v2.0', 'A remote', 'A merge commit'], 0,
    '-a makes an annotated tag with a message.',
    ['a stands for annotated.', 'It marks a commit.']),
  po(s(7), 5, 'Does this change your working files?', ['$ git fetch'],
    ['No, it only downloads commits', 'Yes, it merges them', 'Yes, it deletes files', 'Yes, it commits'], 0,
    'fetch only updates the remote tracking data.',
    ['fetch does not merge.', 'Your files stay the same.']),
  fb(s(7), 6, 'Fill the blank to cancel a conflicted merge.', ['$ git merge ____'],
    ['--abort', '--ignore', '--finish', '--keep'], 0,
    'git merge --abort cancels the merge.',
    ['It starts with two dashes.', 'abort means stop.']),
  fb(s(7), 7, 'Fill the blank to set the upstream while pushing.', ['$ git push ____ origin feature'],
    ['-u', '-t', '-w', '-y'], 0,
    '-u sets the upstream branch.',
    ['u stands for upstream.', 'A dash and one letter.']),
  ty(s(7), 8, 'Type the full Git command that saves uncommitted work temporarily.', ['$ ____'],
    ['git stash'],
    'git stash shelves your uncommitted changes.',
    ['It starts with git.', 'The second word is stash.'],
    'Type the command'),
  dr(s(7), 9, 'Put the commands in order to update your branch without losing unsaved work.',
    ['git stash', 'git pull', 'git stash pop', 'git status'],
    'Stash, pull, pop the stash and check the status.',
    ['Stash first.', 'Status is last.']),
  gr(s(7), 10, 'Tap every valid command.',
    [
      ['git stash pop', true],
      ['git tag -a v1 -m "x"', true],
      ['git fetch', true],
      ['git merge --abort', true],
      ['git tags', false],
      ['git merge --stop', false],
    ],
    'The command is git tag, not tags, and the merge flag is --abort, not --stop.',
    ['Check the singular and plural.', 'The flag that cancels is --abort.']),
];

module.exports = { lessons, puzzles };
