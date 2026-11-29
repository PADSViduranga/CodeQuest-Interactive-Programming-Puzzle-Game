const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_adv_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Git Master',
    explanation:
      'The final boss mixes rebase, interactive rebase, cherry-pick, reset and reflog, bisect and blame. Before running any command that rewrites history, ask: have I shared these commits? If yes, prefer merge or revert. If something goes wrong, git reflog can usually save you.',
    example: ['git rebase -i HEAD~3', 'git reflog', 'git reset --hard a1b2c3'],
    output: ['history tidied, and a safety net when needed'],
    tip: 'Rewrite only what is yours, and keep the reflog in mind.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does a rebase give you compared with a merge?', ['git rebase main'],
    ['A straight line history', 'An extra merge commit', 'A deleted branch', 'A new remote'], 0,
    'Rebase replays commits in a line, so there is no merge commit.',
    ['Rebase tidies history.', 'No commit joins two parents.']),
  po(s(7), 2, 'What does squash do in the rebase editor?', ['pick a1b2c3 Add login', 'squash d4e5f6 Fix typo'],
    ['Combines the commit into the previous one', 'Deletes the commit', 'Renames the branch', 'Pushes the commit'], 0,
    'squash melts a commit into the one before it.',
    ['It joins commits.', 'It works on the previous line.']),
  po(s(7), 3, 'The cherry-picked commit compared with the original has what id?', ['$ git cherry-pick a1b2c3'],
    ['A new id', 'The same id', 'No id', 'The id of main'], 0,
    'The copy is a new commit, so it has a new id.',
    ['It has a different parent.', 'It is a copy.']),
  po(s(7), 4, 'You ran git reset --hard HEAD~1 by mistake. Which command helps you find the lost commit?', ['git status', 'git reflog', 'git blame', 'git tag'],
    ['git status', 'git reflog', 'git blame', 'git tag'], 1,
    'The reflog records where HEAD has been, including the lost commit id.',
    ['One command remembers HEAD moves.', 'It has ref in its name.']),
  po(s(7), 5, 'What does git bisect find?', ['$ git bisect start'],
    ['The first commit that introduced a bug', 'The author of a line', 'The biggest file', 'The oldest branch'], 0,
    'Bisect uses binary search to find the first bad commit.',
    ['It hunts for a bug.', 'It halves the range.']),
  fb(s(7), 6, 'Fill the blank to start an interactive rebase.', ['$ git rebase ____ HEAD~3'],
    ['-i', '-c', '-m', '-s'], 0,
    '-i means interactive.',
    ['i stands for interactive.', 'A dash and one letter.']),
  fb(s(7), 7, 'Fill the blank to undo a commit but keep the changes staged.', ['$ git reset ____ HEAD~1'],
    ['--soft', '--hard', '--mixed', '--keep'], 0,
    '--soft keeps the changes staged.',
    ['It is the gentlest mode.', 'It starts with two dashes.']),
  ty(s(7), 8, 'Type the full Git command that shows past positions of HEAD.', ['$ ____'],
    ['git reflog'],
    'git reflog is your safety net.',
    ['It starts with git.', 'The second word is reflog.'],
    'Type the command'),
  dr(s(7), 9, 'Put the commands in order to tidy your own branch and publish it.',
    ['git rebase -i HEAD~3', 'git log --oneline', 'git push --force-with-lease'],
    'Rewrite the commits, check the result and then push safely.',
    ['Check before you push.', 'Push comes last.']),
  gr(s(7), 10, 'Tap every valid command.',
    [
      ['git rebase -i HEAD~3', true],
      ['git cherry-pick a1b2c3', true],
      ['git reset --soft HEAD~1', true],
      ['git bisect start', true],
      ['git rebase --stop', false],
      ['git cherry-pick --cancel', false],
    ],
    'The flags that stop these are --abort, not --stop or --cancel.',
    ['Which flag cancels a rebase?', 'The same flag works for cherry-pick.']),
];

module.exports = { lessons, puzzles };
