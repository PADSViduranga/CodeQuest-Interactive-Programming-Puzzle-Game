const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_int_s${n}`;

const lessons = {
  [s(1)]: {
    title: '.gitignore',
    explanation:
      'A file called .gitignore lists patterns of files that Git should not track, such as node_modules/, *.log (every file ending in .log) or secret.env. Ignored files do not show up in git status. A negation like !keep.log makes an exception. If a file was already committed, adding it to .gitignore is not enough: run git rm --cached file to stop tracking it while keeping it on disk. Never commit secrets such as passwords or keys.',
    example: ['node_modules/', '*.log', '.env', '!keep.log'],
    output: ['those files no longer appear in git status'],
    tip: 'Commit .gitignore itself so the whole team shares it.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this line in .gitignore do?', ['node_modules/'],
    ['Git ignores the node_modules folder', 'Git deletes the node_modules folder', 'Git only tracks node_modules', 'It does nothing'], 0,
    'A folder name in .gitignore tells Git not to track that folder.',
    ['Ignore means not tracked.', 'The slash marks a folder.']),
  po(s(1), 2, 'Which files does this pattern ignore?', ['*.log'],
    ['Every file ending in .log', 'Only a file called log', 'Every file starting with log', 'Every folder'], 0,
    'The star matches any name, so every file that ends in .log is ignored.',
    ['* matches anything.', 'Look at the ending.']),
  po(s(1), 3, 'secret.env is listed in .gitignore. What does git status show for it?', ['$ echo "secret.env" > .gitignore', '$ echo "KEY=1" > secret.env', '$ git status'],
    ['It lists secret.env as untracked', 'It does not list secret.env', 'It lists secret.env as deleted', 'An error'], 1,
    'Ignored files do not appear in git status. Only .gitignore itself shows as untracked.',
    ['Ignored means hidden from status.', '.gitignore is a new file though.']),
  po(s(1), 4, 'config.txt was already committed. You now add it to .gitignore. Is it still tracked?', ['$ echo "config.txt" >> .gitignore'],
    ['Yes, it stays tracked until you run git rm --cached', 'No, it is untracked immediately', 'No, it is deleted', 'Git shows an error'], 0,
    '.gitignore only affects untracked files. A file Git already tracks stays tracked.',
    ['Tracked files are not affected.', 'You must stop tracking it.']),
  po(s(1), 5, 'Which of these is ignored?', ['*.log', '!keep.log', '', 'files: debug.log, keep.log'],
    ['Only debug.log', 'Only keep.log', 'Both', 'Neither'], 0,
    '*.log ignores both, but !keep.log makes an exception, so only debug.log is ignored.',
    ['The ! is an exception.', 'It brings keep.log back.']),
  fb(s(1), 6, 'Fill the blank to ignore all log files.', ['*.____'],
    ['log', 'txt', 'git', 'ignore'], 0,
    'The pattern *.log matches every file ending in .log.',
    ['It is the file ending.', 'A three letter word.']),
  fb(s(1), 7, 'Fill the blank to stop tracking secret.env but keep it on disk.', ['$ git rm ____ secret.env'],
    ['--cached', '--force', '--all', '--hard'], 0,
    'git rm --cached removes the file from Git but leaves it on your disk.',
    ['It touches the index only.', 'It starts with two dashes.']),
  ty(s(1), 8, 'Type the name of the file that lists patterns Git should ignore.', ['$ echo "*.log" >> ____'],
    ['.gitignore'],
    'The file is called .gitignore.',
    ['It starts with a dot.', 'It has git and ignore in the name.'],
    'Type the file name'),
  dr(s(1), 9, 'Put the commands in order to ignore node_modules and commit that rule.',
    ['echo node_modules/ > .gitignore', 'git add .gitignore', 'git commit -m "Ignore node_modules"', 'git status'],
    'Create the rule, stage the file, commit it and check the status.',
    ['The file must exist first.', 'Status is last.']),
  gr(s(1), 10, 'Tap every statement that is true.',
    [
      ['.gitignore lists patterns Git should ignore', true],
      ['*.log matches every file ending in .log', true],
      ['Adding a file to .gitignore untracks files already committed', false],
      ['git rm --cached stops tracking but keeps the file', true],
      ['node_modules/ in .gitignore ignores only one file', false],
      ['Secrets such as passwords should never be committed', true],
    ],
    'A tracked file stays tracked, and a folder entry ignores the whole folder.',
    ['Tracked files need git rm --cached.', 'A folder contains many files.']),
];

module.exports = { lessons, puzzles };
