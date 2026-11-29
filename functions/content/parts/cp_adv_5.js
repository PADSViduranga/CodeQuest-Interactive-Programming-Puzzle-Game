const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `cp_adv_s${n}`;

const lessons = {
  [s(5)]: {
    title: 'Smart Pointers',
    explanation:
      'A raw pointer made with new must be freed by hand with delete. Smart pointers free memory for you. With #include <memory>, make_unique<int>(5) makes a unique_ptr, which has exactly one owner and cannot be copied. make_shared<int>(7) makes a shared_ptr, which can have many owners, and use_count() tells how many. You use *p to read the value, just like a normal pointer.',
    example: ['unique_ptr<int> p = make_unique<int>(4);', '*p = *p + 1;', 'cout << *p << endl;'],
    output: ['5'],
    tip: 'Prefer smart pointers over new and delete.',
  },
};

const puzzles = [
  po(s(5), 1, 'What does this code print?', ['unique_ptr<int> p = make_unique<int>(5);', 'cout << *p << endl;'],
    ['5', 'an address', 'p', 'Error'], 0,
    '*p reads the value the smart pointer owns, which is 5.',
    ['The star reads the value.', 'make_unique<int>(5) stores 5.']),
  po(s(5), 2, 'What does this code print?', ['unique_ptr<int> p = make_unique<int>(5);', '*p = 9;', 'cout << *p << endl;'],
    ['5', '9', '14', 'Error'], 1,
    'Writing through *p changes the stored value to 9.',
    ['The star also writes.', 'The last value wins.']),
  po(s(5), 3, 'What does this code print?', ['shared_ptr<int> a = make_shared<int>(7);', 'shared_ptr<int> b = a;', 'cout << a.use_count() << endl;'],
    ['1', '2', '7', 'Error'], 1,
    'Both a and b own the value, so use_count is 2.',
    ['b is a copy of a.', 'Count the owners.']),
  po(s(5), 4, 'What does this code print?', ['shared_ptr<int> a = make_shared<int>(7);', 'shared_ptr<int> b = a;', '*b = 8;', 'cout << *a << endl;'],
    ['7', '8', '15', 'Error'], 1,
    'a and b point to the same value, so changing it through b changes it for a too.',
    ['They share one value.', 'Both point to the same place.']),
  po(s(5), 5, 'What happens when this code is compiled?', ['unique_ptr<int> a = make_unique<int>(1);', 'unique_ptr<int> b = a;'],
    ['b copies the value', 'It works and both point to 1', 'A compile error because a unique_ptr cannot be copied', 'b becomes null'], 2,
    'A unique_ptr has exactly one owner, so copying it is not allowed.',
    ['unique means one owner.', 'Use shared_ptr to share.']),
  fb(s(5), 6, 'Fill the blank to create a unique_ptr.', ['unique_ptr<int> p = ____<int>(5);'],
    ['make_unique', 'new_unique', 'create', 'make_ptr'], 0,
    'make_unique creates a unique_ptr.',
    ['It has an underscore.', 'make plus unique.']),
  fb(s(5), 7, 'Fill the blank to count the owners.', ['shared_ptr<int> a = make_shared<int>(1);', 'cout << a.____() << endl;'],
    ['use_count', 'count', 'owners', 'size'], 0,
    'use_count tells how many shared_ptr objects share the value.',
    ['It has an underscore.', 'Think use and count.']),
  ty(s(5), 8, 'Type the keyword that frees memory made with new.', ['int* p = new int(5);', '____ p;'],
    ['delete'],
    'delete frees memory that was created with new.',
    ['It is the opposite of new.', 'Six letters.'],
    'Type the missing word'),
  dr(s(5), 9, 'Put the lines in order so the code prints 5.',
    ['unique_ptr<int> p = make_unique<int>(4);', '*p = *p + 1;', 'cout << *p << endl;'],
    'Create the pointer, change the value, then print it.',
    ['The pointer must exist first.', 'Print comes last.']),
  gr(s(5), 10, 'Tap every true statement.',
    [
      ['A unique_ptr has one owner', true],
      ['A shared_ptr can have many owners', true],
      ['Smart pointers free memory automatically', true],
      ['A unique_ptr can be copied', false],
      ['You must call delete on a unique_ptr', false],
      ['make_shared creates a shared_ptr', true],
    ],
    'A unique_ptr cannot be copied and frees its memory without delete.',
    ['unique means one owner.', 'Smart pointers clean up for you.']),
];

module.exports = { lessons, puzzles };
