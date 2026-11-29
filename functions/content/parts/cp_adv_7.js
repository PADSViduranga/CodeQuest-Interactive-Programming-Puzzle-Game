const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_adv_s${n}`;

const lessons = {
  [s(7)]: {
    title: 'Boss: C++ Master',
    explanation:
      'The final boss uses everything from this level: virtual functions, templates, map and set, lambdas, smart pointers and exceptions. Read slowly, trace each variable and take the questions one step at a time.',
    example: ['set<int> s = {1, 2, 2, 3};', 'cout << s.size() << endl;'],
    output: ['3'],
    tip: 'Break each question into small steps and work out the inside parts first.',
  },
};

const puzzles = [
  po(s(7), 1, 'What does this code print?', ['vector<int> v = {5, 2, 9};', 'sort(v.begin(), v.end());', 'cout << v.back() << endl;'],
    ['2', '5', '9', 'Error'], 2,
    'After sorting from small to big the last item is the biggest, 9.',
    ['sort puts the biggest last.', 'back reads the last item.']),
  po(s(7), 2, 'What does this code print?', ['class Animal {', 'public:', '  virtual string speak() { return "..."; }', '};', 'class Dog : public Animal {', 'public:', '  string speak() override { return "Woof"; }', '};', 'Dog d;', 'Animal* a = &d;', 'cout << a->speak() << endl;'],
    ['...', 'Woof', 'Animal', 'Error'], 1,
    'speak is virtual, so the Dog version runs.',
    ['virtual picks the real object type.', 'The object is a Dog.']),
  po(s(7), 3, 'What does this code print?', ['template <typename T>', 'T twice(T x) {', '  return x + x;', '}', 'cout << twice(5) << endl;'],
    ['5', '10', '55', 'Error'], 1,
    'T becomes int and 5 + 5 is 10.',
    ['T is int here.', 'x + x.']),
  po(s(7), 4, 'What does this code print?', ['map<string, int> m;', 'm["a"] = 1;', 'm["b"] = 2;', 'm["a"] = 3;', 'cout << m.size() << endl;'],
    ['2', '3', '1', 'Error'], 0,
    'The key a was used twice, so there are only two keys.',
    ['Count the different keys.', 'a was reused.']),
  po(s(7), 5, 'What does this code print?', ['shared_ptr<int> a = make_shared<int>(1);', 'shared_ptr<int> b = a;', 'cout << a.use_count() << endl;'],
    ['1', '2', '3', 'Error'], 1,
    'Both a and b own the value, so use_count is 2.',
    ['b is a copy of a.', 'Count the owners.']),
  fb(s(7), 6, 'Fill the blank so the child function replaces the virtual one.', ['string speak() ____ {', '  return "Woof";', '}'],
    ['override', 'virtual', 'final', 'new'], 0,
    'override says that this function replaces a virtual function.',
    ['The parent function is virtual.', 'Eight letters.']),
  fb(s(7), 7, 'Fill the blank to start a template.', ['____ <typename T>', 'T id(T x) { return x; }'],
    ['template', 'generic', 'typename', 'class'], 0,
    'A template starts with the word template.',
    ['It is a keyword.', 'Eight letters.']),
  ty(s(7), 8, 'Type what the code prints.', ['set<int> s = {1, 2, 2, 3};', 'cout << s.size() << endl;'],
    ['3'],
    'The set keeps only 1, 2 and 3.',
    ['Sets remove duplicates.', 'Count the different values.'],
    'Type the answer'),
  dr(s(7), 9, 'Put the lines in order so the code prints 15.',
    ['int k = 10;', 'auto add = [k](int n) { return n + k; };', 'cout << add(5) << endl;'],
    'Create k, build the lambda that captures it, then call it.',
    ['k must exist before the lambda.', 'The call comes last.']),
  gr(s(7), 10, 'Tap every line that is correct C++.',
    [
      ['auto f = [](int n) { return n + 1; };', true],
      ['unique_ptr<int> p = make_unique<int>(1);', true],
      ['try { run(); } catch (...) {}', true],
      ['auto f = (int n) { return n; };', false],
      ['unique_ptr<int> p = new int(1);', false],
      ['try { run(); }', false],
    ],
    'A lambda needs square brackets, a unique_ptr is made with make_unique, and try needs a catch.',
    ['Check how the lambda starts.', 'try needs a catch.']),
];

module.exports = { lessons, puzzles };
