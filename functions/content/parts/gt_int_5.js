const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `gt_int_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Tags',
    explanation:
      'A tag is a permanent name for one specific commit, most often used to mark release versions such as v1.0. git tag v1.0 makes a simple (lightweight) tag on the current commit. git tag -a v1.0 -m "Release 1.0" makes an annotated tag that stores a message, the author and a date. git tag lists tags and git tag -d v1.0 deletes a local tag. Tags are not pushed by default, so use git push origin v1.0 to share one.',
    example: ['git tag -a v1.0 -m "Release 1.0"', 'git tag', 'git push origin v1.0'],
    output: ['v1.0', 'the tag is shared with the remote'],
    tip: 'Unlike a branch, a tag never moves.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this command do?', ['$ git tag v1.0'],
    ['Marks the current commit with the name v1.0', 'Creates a branch called v1.0', 'Uploads v1.0 to GitHub', 'Deletes v1.0'], 0,
    'A tag is a fixed name for a commit.',
    ['A tag labels a commit.', 'Nothing is uploaded.']),
  po(s(5), 2, 'What does the -a flag add?', ['$ git tag -a v1.0 -m "Release 1.0"'],
    ['An annotated tag that stores a message', 'A tag on every commit', 'An automatic push', 'A branch'], 0,
    '-a makes an annotated tag with a message, author and date.',
    ['a stands for annotated.', 'The -m is the message.']),
  po(s(5), 3, 'What does this command show?', ['$ git tag'],
    ['The list of tags', 'The list of branches', 'The latest commit', 'The staged files'], 0,
    'git tag with no arguments lists the existing tags.',
    ['No name means list.', 'It lists tags.']),
  po(s(5), 4, 'You made a tag locally. Is it on the remote after a normal git push?', ['$ git tag v1.0', '$ git push'],
    ['No, tags must be pushed explicitly', 'Yes, always', 'Only if it is annotated', 'Only on main'], 0,
    'A normal push does not send tags. You push one with git push origin v1.0.',
    ['Tags are not included.', 'You must name the tag.']),
  po(s(5), 5, 'What does this command do?', ['$ git tag -d v1.0'],
    ['Deletes the local tag v1.0', 'Describes the tag', 'Deletes the commit it points to', 'Pushes the tag'], 0,
    '-d deletes the tag only. The commit stays.',
    ['d stands for delete.', 'Only the label goes.']),
  fb(s(5), 6, 'Fill the blank to create an annotated tag.', ['$ git tag ____ v1.0 -m "Release"'],
    ['-a', '-d', '-l', '-f'], 0,
    '-a creates an annotated tag.',
    ['a stands for annotated.', 'A dash and one letter.']),
  fb(s(5), 7, 'Fill the blank to delete a tag.', ['$ git tag ____ v1.0'],
    ['-d', '-a', '-m', '-n'], 0,
    '-d deletes a local tag.',
    ['d stands for delete.', 'A dash and one letter.']),
  ty(s(5), 8, 'Type the full Git command that lists tags.', ['$ ____'],
    ['git tag'],
    'git tag lists the tags in the repository.',
    ['It starts with git.', 'The second word is tag.'],
    'Type the command'),
  dr(s(5), 9, 'Put the commands in order to publish a release.',
    ['git commit -m "Finish release"', 'git tag -a v1.0 -m "Release 1.0"', 'git push origin main', 'git push origin v1.0'],
    'Commit, tag that commit, push the branch and then push the tag.',
    ['Tag after the commit.', 'The tag is pushed last.']),
  gr(s(5), 10, 'Tap every statement that is true.',
    [
      ['A tag marks a specific commit', true],
      ['Tags are often used for release versions', true],
      ['git push sends tags automatically', false],
      ['git tag -a creates an annotated tag', true],
      ['git tag -d removes a local tag', true],
      ['A tag moves forward with every new commit', false],
    ],
    'Tags must be pushed explicitly, and a tag stays on its commit.',
    ['Tags do not move.', 'Push needs the tag name.']),
];

module.exports = { lessons, puzzles };
