const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_int_s${n}`;

const lessons = {
  [s(3)]: {
    title: 'Merge Conflicts',
    explanation:
      'A conflict happens when both branches changed the same lines and Git cannot choose. Git pauses the merge and writes markers into the file: <<<<<<< HEAD (your current branch version), =======, and >>>>>>> feature (the incoming version). Edit the file to keep what you want and delete all three marker lines, then git add the file and git commit. git merge --abort cancels the merge and returns to the state before it.',
    example: ['<<<<<<< HEAD', 'color: red;', '=======', 'color: blue;', '>>>>>>> feature'],
    output: ['you choose the final line and remove the markers'],
    tip: 'Search the file for <<<<<<< to find every conflict.',
  },
};

const puzzles = [
  po(s(3), 1, 'What is between <<<<<<< HEAD and =======?', ['<<<<<<< HEAD', 'color: red;', '=======', 'color: blue;', '>>>>>>> feature'],
    ['The version from your current branch', 'The version from the incoming branch', 'A comment', 'The old deleted version'], 0,
    'The top part is HEAD, the branch you are on. The bottom part is the incoming branch.',
    ['HEAD is where you are.', 'The top part is yours.']),
  po(s(3), 2, 'You fixed the file by hand. What are the next commands?', ['$ git merge feature', 'CONFLICT in notes.txt', '(you edit notes.txt and remove the markers)'],
    ['git add notes.txt, then git commit', 'git push, then git pull', 'git restore notes.txt', 'git init'], 0,
    'Stage the resolved file with git add and then commit to finish the merge.',
    ['Tell Git the file is resolved.', 'Then finish with a commit.']),
  po(s(3), 3, 'When does a conflict happen?', ['main and feature both edited line 5 of notes.txt'],
    ['When both branches change the same lines', 'When a branch has more than one commit', 'When a file is ignored', 'When you run git status'], 0,
    'Git cannot choose between two different edits of the same lines.',
    ['Same lines, different changes.', 'Git needs your decision.']),
  po(s(3), 4, 'What does this command do during a conflicted merge?', ['$ git merge --abort'],
    ['Cancels the merge and returns to the state before it', 'Resolves the conflict automatically', 'Deletes the branch', 'Pushes the merge'], 0,
    '--abort stops the merge and restores the earlier state.',
    ['abort means give up.', 'It undoes the merge attempt.']),
  po(s(3), 5, 'What does git status report for the conflicted file?', ['$ git status', '...', 'Unmerged paths:', '  both modified: notes.txt'],
    ['The file was changed on both sides and needs resolving', 'The file is clean', 'The file is ignored', 'The file was deleted'], 0,
    'both modified means both branches changed the file and it needs your attention.',
    ['both means both sides.', 'Unmerged means not finished.']),
  fb(s(3), 6, 'Fill the blank to complete the first marker line.', ['<<<<<<< ____'],
    ['HEAD', 'ORIGIN', 'FIRST', 'START'], 0,
    'The first marker shows HEAD, the current branch version.',
    ['It names the current position.', 'Four letters.']),
  fb(s(3), 7, 'Fill the blank to cancel the merge.', ['$ git merge ____'],
    ['--abort', '--cancel', '--undo', '--stop'], 0,
    'git merge --abort cancels a merge in progress.',
    ['It starts with two dashes.', 'abort means stop and go back.']),
  ty(s(3), 8, 'Type the Git command (two words) that marks a file as resolved.', ['$ ____ notes.txt'],
    ['git add'],
    'git add stages the file, which tells Git the conflict is resolved.',
    ['It is also used to stage.', 'It starts with git.'],
    'Type the command'),
  dr(s(3), 9, 'Put the commands in order to resolve a conflict.',
    ['git merge feature', 'git status', 'git add notes.txt', 'git commit -m "Resolve conflict"'],
    'Merge, check the status, stage the fixed file and commit.',
    ['Fix the file before staging.', 'Commit finishes the merge.']),
  gr(s(3), 10, 'Tap every statement that is true.',
    [
      ['A conflict happens when both branches change the same lines', true],
      ['Conflict markers must be removed before committing', true],
      ['git merge --abort cancels the merge', true],
      ['Git picks the right version automatically in a conflict', false],
      ['After fixing, stage the file with git add', true],
      ['Conflict markers can stay in the committed file', false],
    ],
    'You must decide the right version, and the markers must be removed.',
    ['Git needs a human decision.', 'Markers are not code.']),
];

module.exports = { lessons, puzzles };
