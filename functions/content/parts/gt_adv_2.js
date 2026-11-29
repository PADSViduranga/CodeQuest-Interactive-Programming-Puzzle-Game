const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_adv_s${n}`;

const lessons = {
  [s(2)]: {
    title: 'Interactive Rebase',
    explanation:
      'git rebase -i HEAD~3 opens an editor listing your last three commits, oldest at the top. Change the word at the start of each line: pick keeps the commit, reword keeps it and lets you change the message, squash melts it into the previous commit and lets you edit the combined message, fixup does the same but discards its message, and drop removes the commit. Use it to tidy your own history before sharing. Since it rewrites history, pushing afterwards needs git push --force-with-lease.',
    example: ['pick a1b2c3 Add login', 'squash d4e5f6 Fix typo', 'drop 789abc Debug code'],
    output: ['two commits become one and the debug commit disappears'],
    tip: 'Only rewrite commits you have not shared, or that only you use.',
  },
};

const puzzles = [
  po(s(2), 1, 'Which commits does this command list?', ['$ git rebase -i HEAD~3'],
    ['The last three commits, oldest at the top', 'The first three commits of the repository', 'Three branches', 'Three files'], 0,
    'HEAD~3 means the last three commits, and the editor shows the oldest first.',
    ['HEAD is the latest commit.', '~3 goes back three.']),
  po(s(2), 2, 'What does squash do?', ['pick a1b2c3 Add login', 'squash d4e5f6 Fix typo'],
    ['Combines the commit into the previous one and lets you edit the message', 'Deletes the commit', 'Splits the commit in two', 'Pushes the commit'], 0,
    'squash melts a commit into the one before it.',
    ['It joins commits.', 'The message can be edited.']),
  po(s(2), 3, 'What does fixup do?', ['pick a1b2c3 Add login', 'fixup d4e5f6 Fix typo'],
    ['Combines it into the previous commit and discards its message', 'Combines it and keeps both messages', 'Deletes it and its changes', 'Rewords it'], 0,
    'fixup is like squash but throws the extra message away.',
    ['It tidies without a new message.', 'A quiet squash.']),
  po(s(2), 4, 'What happens to the commit marked drop?', ['drop 789abc Debug code'],
    ['It is removed from the history', 'It is kept unchanged', 'It is combined with the next one', 'It is renamed'], 0,
    'drop removes the commit and its changes from the rewritten history.',
    ['drop means discard.', 'The commit disappears.']),
  po(s(2), 5, 'What does reword do?', ['reword a1b2c3 Add logn'],
    ['Keeps the changes and lets you edit the commit message', 'Deletes the commit', 'Combines it with the previous one', 'Moves the commit'], 0,
    'reword keeps the commit and opens the message for editing, useful for fixing a typo.',
    ['Re and word.', 'Only the message changes.']),
  fb(s(2), 6, 'Fill the blank to start an interactive rebase.', ['$ git rebase ____ HEAD~3'],
    ['-i', '-c', '-m', '-s'], 0,
    '-i means interactive.',
    ['i stands for interactive.', 'A dash and one letter.']),
  fb(s(2), 7, 'Fill the blank to combine this commit into the previous one and edit the message.', ['pick a1b2c3 Add login', '____ d4e5f6 Fix typo'],
    ['squash', 'pick', 'drop', 'reword'], 0,
    'squash combines a commit with the previous one and lets you edit the message.',
    ['It is a six letter word.', 'It squashes commits together.']),
  ty(s(2), 8, 'Type the word that removes a commit in the rebase editor.', ['____ 789abc Debug code'],
    ['drop'],
    'drop removes the commit from the history.',
    ['A four letter word.', 'It starts with d.'],
    'Type the word'),
  dr(s(2), 9, 'Put the commands in order to tidy your last commits and publish your own branch.',
    ['git log --oneline', 'git rebase -i HEAD~3', 'git log --oneline', 'git push --force-with-lease'],
    'Look at the history, rewrite it, check the result and then push with a safe force.',
    ['Check before and after.', 'Pushing comes last.']),
  gr(s(2), 10, 'Tap every statement that is true.',
    [
      ['git rebase -i lets you edit, combine or drop commits', true],
      ['squash combines a commit into the previous one', true],
      ['fixup throws away the commit message', true],
      ['drop keeps the commit', false],
      ['The oldest commit is listed first in the editor', true],
      ['Interactive rebase is safe on already shared commits', false],
    ],
    'drop removes the commit, and rewriting shared commits causes trouble for the team.',
    ['drop means remove.', 'Shared history must not be rewritten.']),
];

module.exports = { lessons, puzzles };
