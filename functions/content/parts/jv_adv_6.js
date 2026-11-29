const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_adv_s${n}`;

const lessons = {
  [s(6)]: {
    title: 'Lambdas and Streams',
    explanation:
      'A lambda is a short anonymous function written with an arrow: n -> n * 2. Function<Integer, Integer> f = n -> n * 2; then f.apply(4) is 8. list.forEach(n -> ...) runs code for every item. A stream processes a list step by step: list.stream().filter(n -> n > 1) keeps items that pass, .map(n -> n * 2) changes each item, .mapToInt(n -> n).sum() adds them, .count() counts them and .toList() collects them. A stream never changes the original list.',
    example: ['List<Integer> l = List.of(1, 2, 3);', 'System.out.println(l.stream().filter(n -> n > 1).count());', 'System.out.println(l.stream().map(n -> n * 2).toList());'],
    output: ['2', '[2, 4, 6]'],
    tip: 'Import java.util.List, java.util.function.Function and so on.',
  },
};

const puzzles = [
  po(s(6), 1, 'What does this code print?', ['Function<Integer, Integer> dbl = n -> n * 2;', 'System.out.println(dbl.apply(4));'],
    ['4', '8', 'n * 2', 'Error'], 1,
    'apply(4) runs the lambda with n = 4, so the result is 8.',
    ['n is 4.', 'The lambda doubles it.']),
  po(s(6), 2, 'What do these lines print?', ['List<Integer> l = List.of(1, 2, 3);', 'l.forEach(n -> System.out.println(n * 10));'],
    ['10 20 30, one per line', '60', '[10, 20, 30]', 'Error'], 0,
    'forEach runs the lambda for each item and every call prints a line.',
    ['forEach does not build a new list.', 'Each item is printed.']),
  po(s(6), 3, 'What does this code print?', ['List<Integer> l = List.of(1, 2, 3);', 'System.out.println(l.stream().filter(n -> n > 1).count());'],
    ['1', '2', '3', 'Error'], 1,
    'filter keeps 2 and 3, and count gives 2.',
    ['Which numbers are above 1?', 'count counts what is left.']),
  po(s(6), 4, 'What does this code print?', ['List<Integer> l = List.of(1, 2, 3);', 'System.out.println(l.stream().mapToInt(n -> n).sum());'],
    ['3', '6', '123', 'Error'], 1,
    'sum adds the items: 1 + 2 + 3 = 6.',
    ['sum adds everything.', '1 + 2 + 3.']),
  po(s(6), 5, 'What does this code print?', ['List<Integer> l = List.of(1, 2, 3);', 'System.out.println(l.stream().map(n -> n * 2).toList());'],
    ['[2, 4, 6]', '[1, 2, 3]', '6', 'Error'], 0,
    'map doubles every item and toList collects the results.',
    ['map changes every item.', 'The result is a list.']),
  fb(s(6), 6, 'Fill the blank with the arrow of a lambda.', ['Function<Integer, Integer> f = n ____ n + 1;'],
    ['->', '=>', '>>', '=='], 0,
    'Java lambdas use the arrow ->.',
    ['JavaScript uses =>, Java does not.', 'A dash and a greater-than sign.']),
  fb(s(6), 7, 'Fill the blank to keep only the items that pass the test.', ['long c = list.stream().____(n -> n > 1).count();'],
    ['filter', 'map', 'find', 'keep'], 0,
    'filter keeps the items that pass the test.',
    ['You want to keep some items.', 'Six letters.']),
  ty(s(6), 8, 'Type the method that runs code for each item in a list.', ['list.____(n -> System.out.println(n));'],
    ['forEach'],
    'forEach runs the lambda for every item.',
    ['It is written in camelCase.', 'It starts with for.'],
    'Type the missing word'),
  dr(s(6), 9, 'Put the lines in order so the code prints 6.',
    ['List<Integer> l = List.of(1, 2, 3);', 'int sum = l.stream().mapToInt(n -> n).sum();', 'System.out.println(sum);'],
    'Create the list, add it up, then print.',
    ['The list comes first.', 'Print comes last.']),
  gr(s(6), 10, 'Tap every true statement.',
    [
      ['A lambda is a short anonymous function', true],
      ['The lambda arrow is ->', true],
      ['filter keeps items that pass a test', true],
      ['map keeps only the first item', false],
      ['A stream changes the original list', false],
      ['count() counts the items in a stream', true],
    ],
    'map changes every item and a stream never changes the original list.',
    ['map transforms items.', 'The original list stays the same.']),
];

module.exports = { lessons, puzzles };
