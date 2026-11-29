const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_int_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Fetch and Pull Requests',
    explanation:
      'git fetch downloads new commits from the remote but does not change your files or branches, so it is safe. git pull is a fetch followed by a merge. git push -u origin feature pushes a new branch and links it to the remote (the upstream), so later you can just type git push. git branch -r lists remote branches. A pull request (PR) is a request on GitHub to merge your branch into another one, with a chance for others to review and comment first.',
    example: ['git fetch', 'git switch -c feature', 'git push -u origin feature', '(open a pull request on GitHub)'],
    output: ['your branch is on GitHub, ready for review'],
    tip: 'Fetch to look, pull to update.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this command do?', ['$ git fetch'],
    ['Downloads remote commits without merging them', 'Downloads and merges remote commits', 'Uploads your commits', 'Deletes remote branches'], 0,
    'fetch only brings the data down. Your branches and files stay as they are.',
    ['fetch does not merge.', 'It is the safe command.']),
  po(s(6), 2, 'What is git pull?', ['git pull'],
    ['A fetch followed by a merge', 'A push followed by a fetch', 'Only a fetch', 'Only a merge'], 0,
    'pull downloads the new commits and then merges them.',
    ['It does two steps.', 'One of them is fetch.']),
  po(s(6), 3, 'What does -u do here?', ['$ git push -u origin feature'],
    ['Sets feature upstream so a plain git push works later', 'Updates every branch', 'Undoes the push', 'Uploads untracked files'], 0,
    '-u links your local branch to the remote one for future pushes and pulls.',
    ['u stands for upstream.', 'It remembers the link.']),
  po(s(6), 4, 'What does this command show?', ['$ git branch -r'],
    ['The remote branches', 'The local branches', 'The recent commits', 'The tags'], 0,
    '-r lists the branches that exist on the remote.',
    ['r stands for remote.', 'It looks at remote branches.']),
  po(s(6), 5, 'What is a pull request?', ['(GitHub) feature -> main'],
    ['A request to merge your branch, which others can review first', 'A command that downloads code', 'A way to delete a repository', 'A kind of tag'], 0,
    'A pull request proposes your changes for merging and lets others review them.',
    ['It asks for a merge.', 'Review is the point.']),
  fb(s(6), 6, 'Fill the blank to download without merging.', ['$ git ____'],
    ['fetch', 'clone', 'pull', 'merge'], 0,
    'git fetch downloads without merging.',
    ['It is a five letter word.', 'The safe download.']),
  fb(s(6), 7, 'Fill the blank to set the upstream while pushing.', ['$ git push ____ origin feature'],
    ['-u', '-f', '-d', '-a'], 0,
    '-u sets the upstream branch.',
    ['u stands for upstream.', 'A dash and one letter.']),
  ty(s(6), 8, 'Type the full Git command that downloads without merging.', ['$ ____'],
    ['git fetch'],
    'git fetch downloads new commits and leaves your files alone.',
    ['It starts with git.', 'The second word is fetch.'],
    'Type the command'),
  dr(s(6), 9, 'Put the commands in order to publish a new branch for a pull request.',
    ['git switch -c feature', 'git add .', 'git commit -m "Add feature"', 'git push -u origin feature'],
    'Create the branch, stage, commit and then push it with upstream.',
    ['Commit before you push.', 'Push comes last.']),
  gr(s(6), 10, 'Tap every statement that is true.',
    [
      ['git fetch downloads without merging', true],
      ['git pull is fetch plus merge', true],
      ['git push -u sets the upstream branch', true],
      ['A pull request asks for your branch to be merged', true],
      ['git fetch changes your working files', false],
      ['git branch -r lists local branches', false],
    ],
    'fetch leaves your files alone, and -r lists remote branches.',
    ['fetch is safe.', 'r stands for remote.']),
];

module.exports = { lessons, puzzles };
