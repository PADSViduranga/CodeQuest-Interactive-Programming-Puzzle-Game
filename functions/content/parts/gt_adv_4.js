const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_adv_s${n}`;

const lessons = {
  [s(4)]: {
    title: 'Reset and Reflog',
    explanation:
      'git reset moves the current branch back to an earlier commit. There are three modes. --soft undoes the commits but keeps the changes staged. --mixed (the default) undoes the commits and keeps the changes in your files, unstaged. --hard undoes the commits and throws away the changes too. git reflog records every place HEAD has pointed, even after a reset, so you can find the id of a lost commit and go back to it with git reset --hard id. Only reset commits that you have not pushed.',
    example: ['git reset --soft HEAD~1', 'git reset HEAD~1', 'git reset --hard HEAD~1', 'git reflog'],
    output: ['the last commit is undone in three different ways'],
    tip: 'Reflog is your safety net.',
  },
};

const puzzles = [
  po(s(4), 1, 'What happens to the last commit and its changes?', ['$ git reset --soft HEAD~1'],
    ['The commit is undone and the changes stay staged', 'The commit and the changes are deleted', 'The commit is undone and the changes are unstaged', 'Nothing changes'], 0,
    '--soft only moves the branch back. The changes remain in the staging area.',
    ['soft is gentle.', 'The staging area is untouched.']),
  po(s(4), 2, 'What happens to the last commit and its changes?', ['$ git reset HEAD~1'],
    ['The commit is undone and the changes stay in your files, unstaged', 'The commit and the changes are deleted', 'The changes stay staged', 'Nothing changes'], 0,
    'The default mode is --mixed, which unstages the changes but keeps your edits.',
    ['The default is mixed.', 'Edits remain in the files.']),
  po(s(4), 3, 'What happens to the last commit and its changes?', ['$ git reset --hard HEAD~1'],
    ['The commit and its changes are thrown away', 'The changes stay staged', 'The changes stay unstaged', 'Nothing changes'], 0,
    '--hard resets the files too, so the work is discarded from the working folder.',
    ['hard is destructive.', 'Your files are overwritten.']),
  po(s(4), 4, 'What does this command show?', ['$ git reflog'],
    ['Every place HEAD has pointed, even after a reset', 'Only the current branch commits', 'The remote branches', 'The tags'], 0,
    'The reflog is a local record of where HEAD has been.',
    ['It logs the movements of HEAD.', 'It survives resets.']),
  po(s(4), 5, 'You ran git reset --hard HEAD~1 by mistake. How can you get the commit back?', ['$ git reflog', 'a1b2c3 HEAD@{1}: commit: Add login'],
    ['Find its id in git reflog and run git reset --hard a1b2c3', 'It is gone forever', 'Run git init again', 'Run git stash'], 0,
    'The old commit is still stored. The reflog shows its id so you can reset back to it.',
    ['The commit was not deleted yet.', 'The reflog remembers the id.']),
  fb(s(4), 6, 'Fill the blank to undo the last commit but keep the changes staged.', ['$ git reset ____ HEAD~1'],
    ['--soft', '--hard', '--mixed', '--keep'], 0,
    '--soft keeps the changes staged.',
    ['It is the gentlest mode.', 'It starts with two dashes.']),
  fb(s(4), 7, 'Fill the blank to see where HEAD has been.', ['$ git ____'],
    ['reflog', 'log', 'history', 'status'], 0,
    'git reflog lists the positions of HEAD.',
    ['It is a six letter word.', 'It is a reference log.']),
  ty(s(4), 8, 'Type the full Git command that shows past positions of HEAD.', ['$ ____'],
    ['git reflog'],
    'git reflog records every move of HEAD.',
    ['It starts with git.', 'The second word is reflog.'],
    'Type the command'),
  dr(s(4), 9, 'Put the commands in order to recover from a mistaken hard reset.',
    ['git log --oneline', 'git reset --hard HEAD~1', 'git reflog', 'git reset --hard a1b2c3'],
    'Look at the log, make the mistake, find the old id in the reflog and reset back to it.',
    ['The reflog comes after the mistake.', 'The final reset uses the old id.']),
  gr(s(4), 10, 'Tap every statement that is true.',
    [
      ['--soft keeps the changes staged', true],
      ['--mixed keeps the changes but unstages them', true],
      ['--hard discards the changes', true],
      ['git reflog records where HEAD has been', true],
      ['reset --hard commits can never be recovered', false],
      ['git reset --soft deletes your file edits', false],
    ],
    'A hard reset can often be undone through the reflog, and --soft never touches your files.',
    ['The reflog keeps old ids.', 'soft is the gentlest mode.']),
];

module.exports = { lessons, puzzles };
