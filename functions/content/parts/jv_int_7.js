const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_int_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: Data Wrangler',
    explanation:
      'Time to use everything from this level: arrays, ArrayLists, methods, loops, string methods and classes. Take it one line at a time and write down the value of each variable.',
    example: ['int total = 0;', 'for (int n : new int[]{1, 2, 3}) {', '  total = total + n;', '}', 'System.out.println(total);'],
    output: ['6'],
    tip: 'Break a hard question into small steps and work each one out.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['ArrayList<Integer> l = new ArrayList<>();', 'l.add(3);', 'l.add(1);', 'System.out.println(l);'],
    ['[3, 1]', '[1, 3]', '3 1', 'Error'], 0,
    'add puts items at the end, so the order stays 3 then 1.',
    ['add does not sort.', 'The first item added stays first.']),
  po(s(7), 2, 'What does this code print?', ['class A {', '  int v;', '  A(int v) {', '    this.v = v;', '  }', '  int dbl() {', '    return v * 2;', '  }', '}', 'System.out.println(new A(4).dbl());'],
    ['4', '8', 'A', 'Error'], 1,
    'The object stores 4 and dbl returns it doubled.',
    ['v is 4.', 'Double it.']),
  po(s(7), 3, 'What does this code print?', ['int total = 0;', 'for (int n : new int[]{1, 2, 3}) {', '  total = total + n;', '}', 'System.out.println(total);'],
    ['3', '6', '123', 'Error'], 1,
    '1 + 2 + 3 = 6.',
    ['n is each item in turn.', 'Add them up.']),
  po(s(7), 4, 'What does this code print?', ['System.out.println("red,green,blue".split(",").length);'],
    ['1', '3', '14', 'Error'], 1,
    'split(",") cuts the text into 3 words.',
    ['split makes an array.', 'Count the colours.']),
  po(s(7), 5, 'What does this code print?', ['static boolean even(int n) {', '  return n % 2 == 0;', '}', 'System.out.println(even(4));'],
    ['4', 'true', 'false', 'Error'], 1,
    '4 % 2 is 0, so the method returns true.',
    ['4 is an even number.', 'The method returns true or false.']),
  fb(s(7), 6, 'Fill the blank so the method gives back the bigger number.', ['static int bigger(int a, int b) {', '  if (a > b) {', '    ____ a;', '  }', '  return b;', '}'],
    ['return', 'print', 'break', 'continue'], 0,
    'return sends a back when it is bigger. Otherwise the last line returns b.',
    ['The method must give a value back.', 'Six letters.']),
  fb(s(7), 7, 'Fill the blank so the loop adds only the even numbers.', ['int total = 0;', 'for (int n : new int[]{1, 2, 3, 4}) {', '  if (n % 2 ____ 0) {', '    total = total + n;', '  }', '}', 'System.out.println(total);'],
    ['==', '!=', '=', '>'], 0,
    'n % 2 == 0 is true for even numbers, so total is 2 + 4 = 6.',
    ['Even numbers leave no remainder.', 'You are comparing two values.']),
  ty(s(7), 8, 'Type what the code prints.', ['int[] a = {2, 3};', 'System.out.println(a[0] * a[1]);'],
    ['6'],
    '2 * 3 = 6.',
    ['Read both items.', 'Multiply them.'],
    'Type the answer'),
  dr(s(7), 9, 'Put the lines in order so the code prints 9.',
    ['static int square(int n) {', '  return n * n;', '}', 'System.out.println(square(3));'],
    'Define the method first, then call it.',
    ['A method must exist before you call it.', 'The call comes last.']),
  gr(s(7), 10, 'Tap every line that is correct Java.',
    [
      ['int[] a = {1, 2, 3};', true],
      ['ArrayList<String> l = new ArrayList<>();', true],
      ['String s = "hi";', true],
      ['int[] a = [1, 2, 3];', false],
      ['ArrayList l = new ArrayList<String>;', false],
      ['String s = hi;', false],
    ],
    'Arrays use curly brackets, new needs brackets after the type, and text needs quotes.',
    ['Check the brackets.', 'Text needs double quotes.']),
];

module.exports = { lessons, puzzles };
