const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_beg_s${n}`;

const lessons = {
  [s(1)]: {
    title: 'First Repository',
    explanation:
      'Git is a tool that records the history of your project. A repository (repo) is a project folder that Git is tracking. git init turns the current folder into a repository by creating a hidden .git folder. git status tells you what is going on: which files are new (untracked), changed or ready to be saved. git --version shows which version of Git is installed.',
    example: ['mkdir myproject', 'cd myproject', 'git init', 'git status'],
    output: ['Initialized empty Git repository', 'On branch main', 'nothing to commit'],
    tip: 'Run git status often. It is the safest command.',
  },
};

const puzzles = [
  po(s(1), 1, 'What does this command do?', ['$ git init'],
    ['Creates a new empty repository in the current folder', 'Downloads a project from the internet', 'Saves your changes', 'Deletes the folder'], 0,
    'git init starts tracking the current folder by creating a hidden .git folder.',
    ['init is short for initialise.', 'It sets up Git here.']),
  po(s(1), 2, 'What does this command show?', ['$ git status'],
    ['Which files are new, changed or staged', 'The full history of commits', 'The list of branches', 'Nothing'], 0,
    'git status tells you the state of your files and what Git will do next.',
    ['Status means current situation.', 'It does not change anything.']),
  po(s(1), 3, 'You just created notes.txt in a repository. What does git status call it?', ['$ echo hello > notes.txt', '$ git status'],
    ['Untracked', 'Committed', 'Deleted', 'Ignored'], 0,
    'Git has never seen the file before, so it is untracked.',
    ['The file is new to Git.', 'It has not been added.']),
  po(s(1), 4, 'What is a repository?', ['myproject/', '  .git/'],
    ['A folder that Git tracks, with its history', 'A website', 'A single file', 'A programming language'], 0,
    'A repository is a project folder with a .git folder that stores the history.',
    ['The .git folder holds the history.', 'It is a tracked project.']),
  po(s(1), 5, 'What does this command show?', ['$ git --version'],
    ['The installed version of Git', 'The version of your project', 'The latest commit', 'The branch name'], 0,
    'git --version prints the version of Git on your computer.',
    ['It checks Git itself.', 'Handy to see if Git is installed.']),
  fb(s(1), 6, 'Fill the blank to start a new repository.', ['$ git ____'],
    ['init', 'start', 'new', 'create'], 0,
    'git init starts a repository.',
    ['It is a four letter word.', 'It stands for initialise.']),
  fb(s(1), 7, 'Fill the blank to see the state of your files.', ['$ git ____'],
    ['status', 'state', 'check', 'info'], 0,
    'git status shows the state of the working folder.',
    ['It is a six letter word.', 'It starts with s.']),
  ty(s(1), 8, 'Type the full Git command that starts a new repository.', ['$ ____'],
    ['git init'],
    'git init creates a new repository in the current folder.',
    ['It starts with git.', 'The second word is init.'],
    'Type the command'),
  dr(s(1), 9, 'Put the commands in order to start a new project with Git.',
    ['mkdir myproject', 'cd myproject', 'git init', 'git status'],
    'Make the folder, go into it, start Git there and then check the status.',
    ['The folder must exist first.', 'Check the status at the end.']),
  gr(s(1), 10, 'Tap every valid Git command.',
    [
      ['git init', true],
      ['git status', true],
      ['git --version', true],
      ['git start', false],
      ['git initialise', false],
      ['git state', false],
    ],
    'The real commands are init, status and --version.',
    ['Check the exact spelling.', 'Git commands are short.']),
];

module.exports = { lessons, puzzles };
