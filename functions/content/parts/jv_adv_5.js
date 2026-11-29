const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `jv_adv_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'HashMap and HashSet',
    explanation:
      'A HashMap stores pairs of key and value: HashMap<String, Integer> m = new HashMap<>(); put(key, value) adds or replaces, get(key) reads, containsKey(key) checks a key, size() counts the pairs and getOrDefault(key, 0) gives a default when the key is missing. A HashSet keeps only unique items: add() ignores duplicates and size() counts what is left. Import both from java.util.',
    example: ['HashMap<String, Integer> m = new HashMap<>();', 'm.put("a", 1);', 'm.put("a", 2);', 'System.out.println(m.get("a"));', 'System.out.println(m.getOrDefault("z", 0));'],
    output: ['2', '0'],
    tip: 'Putting a key that already exists replaces its value.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['HashMap<String, Integer> m = new HashMap<>();', 'm.put("a", 1);', 'm.put("b", 2);', 'System.out.println(m.get("b"));'],
    ['1', '2', 'b', 'null'], 1,
    'get("b") looks up the key b and gives its value, 2.',
    ['Use the key to find the value.', 'b is paired with 2.']),
  po(s(5), 2, 'What does this code print?', ['HashMap<String, Integer> m = new HashMap<>();', 'm.put("hp", 10);', 'm.put("hp", 15);', 'System.out.println(m.get("hp"));'],
    ['10', '15', '25', 'Error'], 1,
    'Putting an existing key replaces its value.',
    ['The second put replaces the first.', 'The old value is gone.']),
  po(s(5), 3, 'What does this code print?', ['HashMap<String, Integer> m = new HashMap<>();', 'm.put("x", 1);', 'm.put("y", 2);', 'm.put("x", 3);', 'System.out.println(m.size());'],
    ['2', '3', '1', 'Error'], 0,
    'The second x replaced the first, so there are only two keys.',
    ['Count the different keys.', 'x was used twice.']),
  po(s(5), 4, 'What does this code print?', ['HashMap<String, Integer> m = new HashMap<>();', 'm.put("a", 1);', 'System.out.println(m.containsKey("a"));'],
    ['true', 'false', '1', 'Error'], 0,
    'containsKey checks the keys, and a is a key.',
    ['It looks at the keys.', 'Was a put in the map?']),
  po(s(5), 5, 'What does this code print?', ['HashMap<String, Integer> m = new HashMap<>();', 'System.out.println(m.getOrDefault("z", 0));'],
    ['0', 'null', 'z', 'Error'], 0,
    'The key z is missing, so the default 0 is returned.',
    ['The second value is the default.', 'z was never put.']),
  fb(s(5), 6, 'Fill the blank to store a pair in the map.', ['HashMap<String, Integer> m = new HashMap<>();', 'm.____("a", 1);'],
    ['put', 'add', 'set', 'insert'], 0,
    'put stores a key and a value in a map.',
    ['It is the map method.', 'Three letters.']),
  fb(s(5), 7, 'Fill the blank so the code prints 1.', ['HashSet<Integer> s = new HashSet<>();', 's.add(1);', 's.add(1);', 'System.out.println(s.____());'],
    ['size', 'length', 'count', 'len'], 0,
    'A set ignores the duplicate, so its size is 1.',
    ['Sets use size().', 'Four letters.']),
  ty(s(5), 8, 'Type the method that reads a value by its key.', ['System.out.println(m.____("a"));'],
    ['get'],
    'get(key) returns the value stored under the key.',
    ['Three letters.', 'It is the opposite of put.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints 2.',
    ['HashMap<String, Integer> m = new HashMap<>();', 'm.put("a", 1);', 'm.put("a", 2);', 'System.out.println(m.get("a"));'],
    'Create the map, put the values, then read the result.',
    ['The map must exist first.', 'The last put wins.']),
  gr(s(5), 10, 'Tap every true statement.',
    [
      ['A HashMap stores key and value pairs', true],
      ['put with an existing key replaces the value', true],
      ['A HashSet keeps only unique items', true],
      ['A HashMap can hold two values for the same key', false],
      ['get returns the value for a key', true],
      ['A HashSet keeps duplicates', false],
    ],
    'A key can only appear once in a HashMap, and a HashSet removes duplicates.',
    ['Keys are unique.', 'Sets remove duplicates.']),
];

module.exports = { lessons, puzzles };
