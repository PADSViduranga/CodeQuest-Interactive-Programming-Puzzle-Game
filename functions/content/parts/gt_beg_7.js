const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_beg_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Git Basics',
    explanation:
      'The boss mixes everything: init, status, add, commit, log, restore, branches and remotes. A normal workflow is: check status, stage with add, commit with a message, and then pull and push. Remember that a commit only contains staged changes.',
    example: ['git status', 'git add .', 'git commit -m "Add login"', 'git pull', 'git push'],
    output: ['your work is saved and shared'],
    tip: 'Status, add, commit, pull, push.',
  },
};

const puzzles = [
  po(s(7), 1, 'How many commits does the log show?', ['$ git init', '$ echo hi > a.txt', '$ git add .', '$ git commit -m "First"', '$ git log --oneline'],
    ['0', '1', '2', '3'], 1,
    'Only one commit was made, so the log has one line.',
    ['Count the commit commands.', 'There is one.']),
  po(s(7), 2, 'a.txt and b.txt both changed. What is committed?', ['$ git add a.txt', '$ git commit -m "Update a"'],
    ['Only a.txt', 'Only b.txt', 'Both files', 'Nothing'], 0,
    'Only staged changes are committed, and only a.txt was staged.',
    ['Check what was staged.', 'b.txt was never added.']),
  po(s(7), 3, 'Which branch are you on after this?', ['$ git switch -c fix'],
    ['main', 'fix', 'origin', 'none'], 1,
    '-c creates the branch and switches to it.',
    ['c creates and switches.', 'The name is fix.']),
  po(s(7), 4, 'What happens to your edits in a.txt?', ['$ git restore a.txt'],
    ['They are discarded', 'They are staged', 'They are committed', 'They are pushed'], 0,
    'git restore brings the file back to the last commit, so the edits are lost.',
    ['restore goes back.', 'It is dangerous for edits.']),
  po(s(7), 5, 'What does this command do?', ['$ git push origin main'],
    ['Uploads local commits to the remote', 'Downloads remote commits', 'Creates a branch', 'Deletes the remote'], 0,
    'git push sends your commits to the remote branch.',
    ['push sends up.', 'origin is the remote.']),
  fb(s(7), 6, 'Fill the blank to save the staged changes.', ['$ git ____ -m "Done"'],
    ['commit', 'save', 'push', 'add'], 0,
    'git commit -m saves the staged changes with a message.',
    ['It takes a message.', 'It is a six letter word.']),
  fb(s(7), 7, 'Fill the blank to create a branch and switch to it.', ['$ git switch ____ fix'],
    ['-c', '-m', '-n', '-s'], 0,
    '-c creates the branch and switches to it.',
    ['c stands for create.', 'A dash and one letter.']),
  ty(s(7), 8, 'Type the full Git command that shows the state of your files.', ['$ ____'],
    ['git status'],
    'git status shows new, changed and staged files.',
    ['It starts with git.', 'The second word is status.'],
    'Type the command'),
  dr(s(7), 9, 'Put the commands in order for a normal workflow.',
    ['git status', 'git add .', 'git commit -m "Add login"', 'git push'],
    'Check, stage, commit and push.',
    ['Check first.', 'Push last.']),
  gr(s(7), 10, 'Tap every valid command.',
    [
      ['git add .', true],
      ['git commit -m "msg"', true],
      ['git push origin main', true],
      ['git switch -c x', true],
      ['git commit "msg"', false],
      ['git push -m "msg"', false],
    ],
    'A commit message needs -m, and push does not take a message.',
    ['Is -m used with commit?', 'Push has no message.']),
];

module.exports = { lessons, puzzles };
