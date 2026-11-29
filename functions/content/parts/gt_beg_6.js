const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_beg_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Remotes',
    explanation:
      'A remote is a copy of your repository on a server, such as GitHub. git clone url copies a remote repository, with all its history, into a new folder. The remote you cloned from is called origin. git push origin main uploads your local commits to the remote branch main. git pull downloads new commits and merges them. git remote -v lists your remotes and their addresses.',
    example: ['git clone https://github.com/user/repo.git', 'git pull', 'git push origin main'],
    output: ['a local copy', 'latest changes downloaded', 'your commits uploaded'],
    tip: 'Pull before you push to avoid conflicts.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this command do?', ['$ git clone https://github.com/user/repo.git'],
    ['Copies the repository and its history to your computer', 'Uploads your work to GitHub', 'Creates a new branch', 'Deletes the repository'], 0,
    'git clone downloads a full copy of the remote repository.',
    ['clone means copy.', 'It brings history too.']),
  po(s(6), 2, 'What does this command do?', ['$ git push origin main'],
    ['Uploads your local commits to the remote branch main', 'Downloads changes', 'Creates a branch', 'Deletes main'], 0,
    'git push sends your commits to the remote.',
    ['push sends up.', 'origin is the remote.']),
  po(s(6), 3, 'What does this command do?', ['$ git pull'],
    ['Downloads new commits from the remote and merges them', 'Uploads your commits', 'Deletes your branch', 'Shows the history'], 0,
    'git pull fetches the latest commits and merges them into your branch.',
    ['pull brings down.', 'It updates your local copy.']),
  po(s(6), 4, 'What does this command show?', ['$ git remote -v'],
    ['The remotes and their addresses', 'The local branches', 'The staged files', 'The commit history'], 0,
    'git remote -v lists remote names and URLs.',
    ['remote is about servers.', '-v means verbose.']),
  po(s(6), 5, 'What is origin?', ['$ git push origin main'],
    ['The usual name of the remote you cloned from', 'The first commit', 'A file in the project', 'The name of the main branch'], 0,
    'origin is the default name Git gives to the remote you cloned.',
    ['It is a short name for the address.', 'It is not a branch.']),
  fb(s(6), 6, 'Fill the blank to copy a remote repository.', ['$ git ____ https://github.com/user/repo.git'],
    ['clone', 'copy', 'get', 'download'], 0,
    'git clone copies a remote repository.',
    ['It is a five letter word.', 'A clone is a copy.']),
  fb(s(6), 7, 'Fill the blank to upload your commits.', ['$ git ____ origin main'],
    ['push', 'send', 'upload', 'put'], 0,
    'git push uploads commits to the remote.',
    ['It is a four letter word.', 'The opposite of pull.']),
  ty(s(6), 8, 'Type the full Git command that downloads and merges remote changes.', ['$ ____'],
    ['git pull'],
    'git pull downloads and merges the latest changes.',
    ['It starts with git.', 'The second word is pull.'],
    'Type the command'),
  dr(s(6), 9, 'Put the commands in order to share your work safely.',
    ['git add .', 'git commit -m "Update"', 'git pull', 'git push'],
    'Stage, commit, pull the latest changes and then push.',
    ['Commit before you pull.', 'Push comes last.']),
  gr(s(6), 10, 'Tap every statement that is true.',
    [
      ['git clone copies a remote repository', true],
      ['git push uploads commits', true],
      ['git pull downloads and merges', true],
      ['origin is the usual name of the remote', true],
      ['git push downloads changes', false],
      ['git clone only copies one file', false],
    ],
    'Push uploads and clone copies the whole repository.',
    ['Push goes up.', 'Clone copies everything.']),
];

module.exports = { lessons, puzzles };
