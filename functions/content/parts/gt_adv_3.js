const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_adv_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Cherry-pick',
    explanation:
      'git cherry-pick id copies one specific commit onto the branch you are on. The copy is a new commit with a new id, and the original stays where it was. It is useful when you need one bug fix on another branch without merging everything. If it conflicts, fix the file, git add it and run git cherry-pick --continue, or cancel with git cherry-pick --abort. git cherry-pick -n id applies the changes without creating the commit.',
    example: ['git switch release', 'git cherry-pick a1b2c3', 'git status'],
    output: ['the fix from a1b2c3 is now also on release'],
    tip: 'Use cherry-pick for single fixes, merge for whole branches.',
  },
};

const puzzles = [
  po(s(3), 1, 'What does this command do?', ['$ git cherry-pick a1b2c3'],
    ['Copies commit a1b2c3 onto the current branch', 'Moves commit a1b2c3 and removes the original', 'Merges a whole branch', 'Deletes commit a1b2c3'], 0,
    'cherry-pick copies one commit and applies it on your current branch.',
    ['You pick one cherry.', 'It is copied, not moved.']),
  po(s(3), 2, 'Does the copied commit have the same id as the original?', ['$ git cherry-pick a1b2c3'],
    ['No, it is a new commit with a new id', 'Yes, exactly the same id', 'It has no id', 'It gets the id of HEAD'], 0,
    'The commit is recreated on a new parent, so it gets a new id.',
    ['It has a different parent.', 'The id depends on the history.']),
  po(s(3), 3, 'When is cherry-pick most useful?', ['bug fix commit on main, release branch needs it'],
    ['To bring one fix to another branch without merging everything', 'To delete old branches', 'To rename a commit', 'To clone a repository'], 0,
    'It lets you take a single commit from one branch to another.',
    ['One commit, not a whole branch.', 'Think of a hotfix.']),
  po(s(3), 4, 'The cherry-pick conflicted and you fixed the file. What next?', ['CONFLICT (content): notes.txt', '(you edit notes.txt)'],
    ['git add notes.txt, then git cherry-pick --continue', 'git push', 'git merge --abort', 'git init'], 0,
    'Stage the fixed file and continue the cherry-pick.',
    ['Mark it resolved first.', 'Then continue.']),
  po(s(3), 5, 'What does the -n flag do?', ['$ git cherry-pick -n a1b2c3'],
    ['Applies the changes without creating a commit', 'Names the commit', 'Cancels the pick', 'Pushes the commit'], 0,
    '-n (no commit) leaves the changes in your working folder and staging area.',
    ['n stands for no commit.', 'You commit it yourself.']),
  fb(s(3), 6, 'Fill the blank to copy a single commit onto this branch.', ['$ git ____ a1b2c3'],
    ['cherry-pick', 'copy', 'pick', 'transplant'], 0,
    'git cherry-pick copies one commit.',
    ['It is named after a fruit.', 'The word has a hyphen.']),
  fb(s(3), 7, 'Fill the blank to carry on after fixing a conflict.', ['$ git cherry-pick --____'],
    ['continue', 'finish', 'resume', 'go'], 0,
    'git cherry-pick --continue carries on.',
    ['It is an eight letter word.', 'It starts with c.']),
  ty(s(3), 8, 'Type the Git command that copies one commit onto the current branch.', ['$ ____ a1b2c3'],
    ['git cherry-pick'],
    'git cherry-pick copies a commit.',
    ['It starts with git.', 'The second word has a hyphen.'],
    'Type the command'),
  dr(s(3), 9, 'Put the commands in order to bring one fix onto the release branch.',
    ['git switch release', 'git cherry-pick a1b2c3', 'git status', 'git push'],
    'Switch to the target branch, cherry-pick, check and push.',
    ['Switch before you pick.', 'Push comes last.']),
  gr(s(3), 10, 'Tap every statement that is true.',
    [
      ['cherry-pick copies a commit to the current branch', true],
      ['The copied commit gets a new id', true],
      ['cherry-pick moves the original commit', false],
      ['cherry-pick can have conflicts', true],
      ['git cherry-pick --abort cancels it', true],
      ['cherry-pick merges a whole branch', false],
    ],
    'The original commit stays where it is, and cherry-pick handles one commit at a time.',
    ['It copies, not moves.', 'One commit at a time.']),
];

module.exports = { lessons, puzzles };
