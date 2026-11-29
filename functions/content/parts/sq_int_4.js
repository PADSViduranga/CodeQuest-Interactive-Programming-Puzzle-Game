const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_int_s${n}`;

const lessons = {
  [s(4)]: {
    title: "LEFT JOIN",
    explanation:
      "LEFT JOIN keeps every row from the left table, even when there is no match on the right. The missing right side columns are filled with NULL. To find rows with no match, add WHERE right_table.column IS NULL. COUNT(column) ignores NULL values, so COUNT(books.id) gives 0 for an author with no books.",
    example: ["SELECT name, title", "FROM authors", "LEFT JOIN books ON authors.id = books.author_id;"],
    output: ["every author, with NULL as the title when there is no book"],
    tip: "Use IS NULL, never = NULL, to test for missing values.",
  },
};

const puzzles = [
  po(s(4), 1, "authors (id, name): (1, Ann), (2, Bob), (3, Cy). books (id, title, author_id): (1, Moon, 1), (2, Sun, 1), (3, Star, 2). What does this return?", ["SELECT name, title FROM authors", "LEFT JOIN books ON authors.id = books.author_id", "ORDER BY name, title;"],
    ["Ann Moon, Ann Sun, Bob Star", "Ann Moon, Ann Sun, Bob Star, Cy NULL", "Ann Moon, Bob Star, Cy NULL", "Cy NULL"], 1,
    "Every author is kept. Cy has no books, so Cy appears with a NULL title.",
    ["LEFT keeps all authors.", "Cy is not matched."]),
  po(s(4), 2, "Same tables. What does this return?", ["SELECT COUNT(*) FROM authors", "LEFT JOIN books ON authors.id = books.author_id;"],
    ["3", "4", "5", "6"], 1,
    "Ann gives 2 rows, Bob gives 1 and Cy gives 1 row with NULL, so 4 rows.",
    ["Ann has two books.", "Cy still counts as one row."]),
  po(s(4), 3, "Same tables. What does this return for Cy?", ["SELECT title FROM authors", "LEFT JOIN books ON authors.id = books.author_id", "WHERE name = 'Cy';"],
    ["Cy", "NULL", "No rows", "An error"], 1,
    "Cy has no book, so the title column is NULL.",
    ["There is a row for Cy.", "Missing values show as NULL."]),
  po(s(4), 4, "Same tables. What does this return?", ["SELECT name FROM authors", "LEFT JOIN books ON authors.id = books.author_id", "WHERE books.id IS NULL;"],
    ["Ann", "Bob", "Cy", "No rows"], 2,
    "Only Cy has no matching book, so books.id is NULL for that row.",
    ["Which author has no book?", "IS NULL finds the unmatched rows."]),
  po(s(4), 5, "Same tables. What does this return?", ["SELECT name, COUNT(books.id) FROM authors", "LEFT JOIN books ON authors.id = books.author_id", "GROUP BY name ORDER BY name;"],
    ["Ann 2, Bob 1, Cy 1", "Ann 2, Bob 1, Cy 0", "Ann 2, Bob 1", "Ann 1, Bob 1, Cy 0"], 1,
    "COUNT(books.id) ignores NULL, so Cy counts 0.",
    ["COUNT(column) skips NULL.", "Cy has no books."]),
  fb(s(4), 6, "Fill the blank so every author is kept even without books.", ["SELECT * FROM authors ____ JOIN books ON authors.id = books.author_id;"],
    ["LEFT", "RIGHT", "INNER", "OUTER"], 0,
    "LEFT JOIN keeps all rows from the left table.",
    ["The authors table is on the left.", "A four letter word."]),
  fb(s(4), 7, "Fill the blank to find authors with no books.", ["... LEFT JOIN books ON authors.id = books.author_id", "WHERE books.id IS ____;"],
    ["NULL", "ZERO", "EMPTY", "NONE"], 0,
    "A missing match shows as NULL.",
    ["The missing value word.", "A four letter word."]),
  ty(s(4), 8, "Type the word SQL uses for a missing value.", ["WHERE books.id IS ____;"],
    ["NULL", "null"],
    "NULL means there is no value.",
    ["Four letters.", "It starts with N."],
    "Type the missing word"),
  dr(s(4), 9, "Put the lines in order to list every author and their books.",
    ["SELECT name, title", "FROM authors", "LEFT JOIN books", "ON authors.id = books.author_id;"],
    "SELECT, FROM, LEFT JOIN, then ON.",
    ["ON follows the join.", "FROM comes before JOIN."]),
  gr(s(4), 10, "Tap every statement that is true.",
    [
      ["LEFT JOIN keeps all rows from the left table", true],
      ["Unmatched right columns become NULL", true],
      ["LEFT JOIN drops rows with no match", false],
      ["IS NULL finds missing values", true],
      ["= NULL finds missing values", false],
      ["COUNT(column) ignores NULL values", true],
    ],
    "LEFT JOIN never drops left rows, and NULL must be tested with IS NULL.",
    ["Which side is kept?", "How do you test for NULL?"]),
];

module.exports = { lessons, puzzles };
