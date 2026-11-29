const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_int_s${n}`;

const lessons = {
  [s(3)]: {
    title: "INNER JOIN",
    explanation:
      "A JOIN combines rows from two tables. ON says which columns must match, usually a foreign key matching a primary key. JOIN on its own means INNER JOIN, which keeps only the rows that have a match in both tables. A row with no match is dropped. Table aliases shorten names, like FROM authors a JOIN books b ON a.id = b.author_id.",
    example: ["SELECT name, title", "FROM authors", "JOIN books ON authors.id = books.author_id;"],
    output: ["each author with their books"],
    tip: "No match in the other table means no row in the result.",
  },
};

const puzzles = [
  po(s(3), 1, "authors (id, name): (1, Ann), (2, Bob), (3, Cy). books (id, title, author_id): (1, Moon, 1), (2, Sun, 1), (3, Star, 2). What does this return?", ["SELECT name, title FROM authors", "JOIN books ON authors.id = books.author_id", "ORDER BY title;"],
    ["Ann Moon, Bob Star, Ann Sun", "Ann Moon, Ann Sun, Bob Star, Cy NULL", "Ann Moon, Ann Sun, Bob Star", "Ann Moon, Bob Star, Cy Sun"], 0,
    "Rows are matched on author id and then sorted by title: Moon, Star, Sun.",
    ["Match id with author_id.", "Sort by title A to Z."]),
  po(s(3), 2, "Same tables. What does this return?", ["SELECT COUNT(*) FROM authors", "JOIN books ON authors.id = books.author_id;"],
    ["2", "3", "4", "6"], 1,
    "There are three books and each matches one author, so 3 rows.",
    ["Each book finds its author.", "Count the matching pairs."]),
  po(s(3), 3, "Same tables. What does this return?", ["SELECT name FROM authors", "JOIN books ON authors.id = books.author_id", "WHERE name = 'Cy';"],
    ["Cy", "NULL", "No rows", "An error"], 2,
    "Cy has no books, so the inner join drops Cy and nothing is left to return.",
    ["Does Cy have a match?", "Inner joins keep matches only."]),
  po(s(3), 4, "Same tables. What does this return?", ["SELECT name FROM authors a", "JOIN books b ON a.id = b.author_id", "WHERE b.title = 'Star';"],
    ["Ann", "Bob", "Cy", "Star"], 1,
    "The book Star has author_id 2, which is Bob.",
    ["Find the book first.", "author_id 2 is Bob."]),
  po(s(3), 5, "Same tables. What does this return?", ["SELECT DISTINCT name FROM authors", "JOIN books ON authors.id = books.author_id", "ORDER BY name;"],
    ["Ann, Ann, Bob", "Ann, Bob", "Ann, Bob, Cy", "Bob"], 1,
    "Ann appears twice in the join, but DISTINCT keeps her once.",
    ["DISTINCT removes repeats.", "Cy has no books."]),
  fb(s(3), 6, "Fill the blank to say which columns must match.", ["SELECT * FROM authors JOIN books ____ authors.id = books.author_id;"],
    ["ON", "IN", "BY", "AT"], 0,
    "ON gives the matching condition for the join.",
    ["It states the link.", "A two letter word."]),
  fb(s(3), 7, "Fill the blank to combine the two tables.", ["SELECT * FROM authors ____ books ON authors.id = books.author_id;"],
    ["JOIN", "MERGE", "UNION", "ADD"], 0,
    "JOIN combines rows from two tables.",
    ["A four letter word.", "It starts with J."]),
  ty(s(3), 8, "Type the keyword that gives the matching condition of a join.", ["SELECT * FROM authors JOIN books ____ authors.id = books.author_id;"],
    ["ON", "on"],
    "ON says which columns must match.",
    ["Two letters.", "It starts with O."],
    "Type the missing word"),
  dr(s(3), 9, "Put the lines in order to list each author with their books.",
    ["SELECT name, title", "FROM authors", "JOIN books", "ON authors.id = books.author_id;"],
    "SELECT, FROM, JOIN, then ON.",
    ["ON follows JOIN.", "FROM comes before JOIN."]),
  gr(s(3), 10, "Tap every statement that is true.",
    [
      ["JOIN is the same as INNER JOIN", true],
      ["JOIN needs an ON condition", true],
      ["An inner join returns rows that have no match", false],
      ["A table alias can shorten the table name", true],
      ["ON compares columns from both tables", true],
      ["An inner join keeps unmatched rows as NULL", false],
    ],
    "An inner join keeps only the rows that have a match in both tables.",
    ["What happens to unmatched rows?", "Inner means matches only."]),
];

module.exports = { lessons, puzzles };
