const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_adv_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Workflows and Hooks',
    explanation:
      'A Git hook is a script in the folder .git/hooks that Git runs at certain moments. A pre-commit hook runs before a commit is created, and if it exits with an error the commit is stopped, which is good for running tests or a formatter. git commit --no-verify skips the hooks. Hooks are local: they are not shared when someone clones, so teams often keep them in the project and install them. git config --global user.name "Sam" sets a value for every repository on your computer. In the feature branch workflow, each feature gets its own branch and is merged through a pull request.',
    example: ['#!/bin/sh', 'npm test'],
    output: ['the commit only happens if the tests pass'],
    tip: 'Hooks live in .git/hooks and are not copied by git clone.',
  },
};

const puzzles = [
  po(s(6), 1, 'When does a pre-commit hook run?', ['.git/hooks/pre-commit'],
    ['Before the commit is created', 'After the push', 'When you clone', 'When you create a branch'], 0,
    'pre-commit runs just before Git records a commit.',
    ['pre means before.', 'It is part of committing.']),
  po(s(6), 2, 'The pre-commit script exits with an error. What happens?', ['#!/bin/sh', 'npm test', '(tests fail)'],
    ['The commit is stopped', 'The commit continues anyway', 'The branch is deleted', 'The remote is updated'], 0,
    'A non zero exit status from a pre-commit hook aborts the commit.',
    ['The hook acts as a gate.', 'Failing tests block the commit.']),
  po(s(6), 3, 'Where do hook scripts live?', ['myproject/', '  .git/', '    ?/'],
    ['.git/hooks', 'src/hooks', '.gitignore', 'node_modules'], 0,
    'Each repository keeps its hooks in .git/hooks.',
    ['It is inside the .git folder.', 'The folder has the same name as the topic.']),
  po(s(6), 4, 'What does this flag do?', ['$ git commit --no-verify'],
    ['Skips the pre-commit and commit-msg hooks', 'Signs the commit', 'Verifies the remote', 'Cancels the commit'], 0,
    '--no-verify tells Git not to run those hooks.',
    ['no verify means no checks.', 'It bypasses the hooks.']),
  po(s(6), 5, 'What does this command do?', ['$ git config --global user.name "Sam"'],
    ['Sets the name for every repository on this computer', 'Sets the name only for the current repository', 'Renames the branch', 'Creates a user account on GitHub'], 0,
    '--global stores the setting in your user level config file.',
    ['global means everywhere.', 'It is your personal setting.']),
  fb(s(6), 6, 'Fill the blank to set a name for all repositories.', ['$ git config --____ user.name "Sam"'],
    ['global', 'all', 'system2', 'every'], 0,
    '--global applies to every repository for your user.',
    ['It is a six letter word.', 'It means everywhere.']),
  fb(s(6), 7, 'Fill the blank to skip the hooks for one commit.', ['$ git commit ____ -m "Quick fix"'],
    ['--no-verify', '--skip', '--force', '--quiet'], 0,
    '--no-verify bypasses the commit hooks.',
    ['It starts with two dashes.', 'It says not to verify.']),
  ty(s(6), 8, 'Type the folder (inside the repository) that holds hook scripts.', ['$ ls ____'],
    ['.git/hooks'],
    'Hooks live in .git/hooks.',
    ['It starts with a dot.', 'It is inside .git.'],
    'Type the folder'),
  dr(s(6), 9, 'Put the lines in order to write a pre-commit script that runs the tests.',
    ['#!/bin/sh', 'echo "Running tests"', 'npm test'],
    'The shebang line comes first, then the message, then the test command whose result decides the exit status.',
    ['The first line names the shell.', 'The test command comes last.']),
  gr(s(6), 10, 'Tap every statement that is true.',
    [
      ['A pre-commit hook runs before a commit is created', true],
      ['If a hook exits with an error the commit is stopped', true],
      ['Hooks are stored in .git/hooks', true],
      ['--no-verify skips hooks', true],
      ['Local hooks are shared automatically when someone clones', false],
      ['git config --global applies only to one repository', false],
    ],
    'Hooks are not copied by clone, and --global applies to every repository for your user.',
    ['.git is not copied to clones.', 'global means everywhere.']),
];

module.exports = { lessons, puzzles };
