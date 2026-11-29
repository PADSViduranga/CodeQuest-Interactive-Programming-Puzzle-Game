const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `dt_int_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Sets and Null Safety',
    explanation:
      'A Set holds unique items, so adding a duplicate changes nothing. toSet() turns a list into a set and removes the repeats. Dart has null safety: a normal type such as String can never be null. Add ? to allow null, like String? name. ?? gives a fallback when a value is null, and ?. calls a property only when the value is not null (otherwise the result is null).',
    example: ['print([1, 2, 2, 3].toSet().length);', 'String? n;', 'print(n ?? "none");', 'String? m = "Sam";', 'print(m?.length);'],
    output: ['3', 'none', '3'],
    tip: 'String? can hold text or null. String can only hold text.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['print([1, 2, 2, 3].toSet().length);'],
    ['2', '3', '4', 'Error'], 1,
    'A set keeps only unique items, so {1, 2, 3} has 3 items.',
    ['Sets remove repeats.', 'Count the unique items.']),
  po(s(6), 2, 'What does this code print?', ['var s = {1, 2};', 's.add(2);', 'print(s.length);'],
    ['1', '2', '3', 'Error'], 1,
    '2 is already in the set, so adding it again changes nothing.',
    ['Sets cannot hold duplicates.', 'Was 2 already there?']),
  po(s(6), 3, 'What does this code print?', ['String? n;', 'print(n);'],
    ['""', 'n', 'null', 'Error'], 2,
    'A nullable variable that has no value starts as null.',
    ['Nothing was stored in n.', 'The ? allows null.']),
  po(s(6), 4, 'What does this code print?', ['String? n;', 'print(n ?? "none");'],
    ['null', 'none', 'n', 'Error'], 1,
    '?? gives the fallback value when the left side is null.',
    ['Is n null?', 'The fallback is on the right.']),
  po(s(6), 5, 'What does this code print?', ['String? n;', 'print(n?.length);'],
    ['0', 'null', '1', 'Error'], 1,
    '?. skips the call when n is null and the result is null.',
    ['n is null.', 'The call is skipped.']),
  fb(s(6), 6, 'Fill the blank so the variable is allowed to hold null.', ['int____ age;'],
    ['?', '!', '*', '#'], 0,
    'A question mark after the type makes it nullable.',
    ['It goes straight after the type.', 'A question mark.']),
  fb(s(6), 7, 'Fill the blank so the code prints guest when name is null.', ['String? name;', 'print(name ____ "guest");'],
    ['??', '||', '&&', '?:'], 0,
    '?? gives the fallback when the value is null.',
    ['Two question marks.', 'It is the null fallback operator.']),
  ty(s(6), 8, 'Type the method that turns a list into a set.', ['print([1, 1, 2].____().length);'],
    ['toSet'],
    'toSet() turns a list into a set and removes the repeats.',
    ['It starts with to.', 'Camel case.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the code prints Hi, guest.',
    ['String? name;', 'String shown = name ?? "guest";', 'print("Hi, $shown");'],
    'Declare the variable, build the fallback value, then print.',
    ['name must exist first.', 'Print comes last.']),
  gr(s(6), 10, 'Tap every valid Dart declaration.',
    [
      ['int? a = null;', true],
      ['int b = null;', false],
      ['String? s = "x";', true],
      ['String t = null;', false],
      ['double? d;', true],
      ['var u = 5;', true],
    ],
    'int and String cannot be null unless they have a ? after the type.',
    ['Does the type have a ?', 'A normal type cannot be null.']),
];

module.exports = { lessons, puzzles };
