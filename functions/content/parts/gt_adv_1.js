const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_adv_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'Rebase',
    explanation:
      'git rebase main, run on your feature branch, takes your commits and replays them on top of the latest main. The result is a straight line history with no merge commit. Because the commits are recreated they get new ids, so never rebase commits that other people have already pulled. If a conflict appears, fix the file, git add it and run git rebase --continue. git rebase --abort cancels the whole rebase. After rebasing a branch you already pushed, you need git push --force-with-lease.',
    example: ['git switch feature', 'git rebase main', 'git switch main', 'git merge feature'],
    output: ['a straight line history'],
    tip: 'Rebase your own work, merge shared work.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this do?', ['$ git switch feature', '$ git rebase main'],
    ['Replays the feature commits on top of the latest main', 'Merges main into feature with a merge commit', 'Deletes feature', 'Copies main to feature'], 0,
    'Rebase moves your commits so they start from the tip of main.',
    ['Your commits are replayed.', 'They end up after main.']),
  po(s(1), 2, 'Compared with a merge, what does a rebase give you?', ['merge -> merge commit', 'rebase -> ?'],
    ['A straight line history without a merge commit', 'A history with extra merge commits', 'A deleted branch', 'A copy of the repository'], 0,
    'Rebase rewrites the commits in a line, so there is no merge commit.',
    ['Rebase tidies the history.', 'No commit joins two parents.']),
  po(s(1), 3, 'Why should you avoid rebasing commits that teammates already pulled?', ['git rebase main'],
    ['It rewrites the commits with new ids, so their copies no longer match', 'It deletes the remote', 'It is too slow', 'It only works on main'], 0,
    'Rebased commits are new commits, so shared history diverges and causes confusion.',
    ['The commit ids change.', 'Shared history must stay stable.']),
  po(s(1), 4, 'A conflict stopped the rebase and you fixed the file. What next?', ['CONFLICT (content): notes.txt', '(you edit notes.txt)'],
    ['git add notes.txt, then git rebase --continue', 'git commit, then git push', 'git merge --abort', 'git init'], 0,
    'Stage the fixed file and tell the rebase to carry on.',
    ['Mark it resolved first.', 'Then continue the rebase.']),
  po(s(1), 5, 'What does this command do?', ['$ git rebase --abort'],
    ['Cancels the rebase and returns to the original state', 'Finishes the rebase', 'Deletes your commits', 'Pushes the branch'], 0,
    '--abort stops the rebase and restores the branch as it was.',
    ['abort means give up.', 'Nothing is changed.']),
  fb(s(1), 6, 'Fill the blank to put your commits on top of main.', ['$ git ____ main'],
    ['rebase', 'merge', 'pull', 'clone'], 0,
    'git rebase main replays your commits on top of main.',
    ['It is a six letter word.', 'It re-bases your work.']),
  fb(s(1), 7, 'Fill the blank to carry on after fixing a conflict.', ['$ git rebase --____'],
    ['continue', 'finish', 'resume', 'next'], 0,
    'git rebase --continue carries on with the rebase.',
    ['It is an eight letter word.', 'It starts with c.']),
  ty(s(1), 8, 'Type the flag that cancels a rebase in progress.', ['$ git rebase ____'],
    ['--abort'],
    '--abort cancels the rebase.',
    ['It starts with two dashes.', 'It means to stop and go back.'],
    'Type the flag'),
  dr(s(1), 9, 'Put the commands in order to rebase a feature and then merge it neatly.',
    ['git switch feature', 'git rebase main', 'git switch main', 'git merge feature'],
    'Rebase while on feature, then switch to main and merge, which is a fast forward.',
    ['Rebase from the feature branch.', 'Merge from main.']),
  gr(s(1), 10, 'Tap every statement that is true.',
    [
      ['Rebase replays commits on top of another branch', true],
      ['Rebase can make history a straight line', true],
      ['Rebase keeps the original commit ids', false],
      ['Avoid rebasing commits others already pulled', true],
      ['git rebase --abort cancels a rebase', true],
      ['Rebase never causes conflicts', false],
    ],
    'Rebased commits get new ids, and conflicts can still happen.',
    ['Rewritten commits are new.', 'Conflicts can appear in a rebase.']),
];

module.exports = { lessons, puzzles };
