const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_int_s${n}`;

const lessons = {
  [s(7)]: {
    title: "Boss: Data Detective",
    explanation:
      "The boss mixes joins, grouping, HAVING, subqueries, NULL tests and pattern matching. Work out the joined rows first, then the filter, then the groups, then the sort. Remember: WHERE filters rows, HAVING filters groups, LEFT JOIN keeps unmatched rows as NULL.",
    example: ["SELECT name, SUM(price)", "FROM authors JOIN books ON authors.id = books.author_id", "GROUP BY name;"],
    output: ["each author with the total price of their books"],
    tip: "Join first, filter next, group, then sort.",
  },
};

const puzzles = [
  po(s(7), 1, "authors (id, name): (1, Ann), (2, Bob), (3, Cy). books (id, title, author_id, price): (1, Moon, 1, 10), (2, Sun, 1, 20), (3, Star, 2, 30). What does this return?", ["SELECT name, SUM(price) FROM authors", "JOIN books ON authors.id = books.author_id", "GROUP BY name ORDER BY name;"],
    ["Ann 30, Bob 30", "Ann 30, Bob 30, Cy 0", "Ann 60, Bob 30", "Ann 10, Bob 30"], 0,
    "Ann has 10 + 20 = 30 and Bob has 30. Cy has no books so the inner join drops her.",
    ["Inner join drops Cy.", "Add Ann prices 10 and 20."]),
  po(s(7), 2, "Same tables. What does this return?", ["SELECT name FROM authors", "LEFT JOIN books ON authors.id = books.author_id", "WHERE books.id IS NULL;"],
    ["Ann", "Bob", "Cy", "No rows"], 2,
    "Cy has no matching book, so books.id is NULL.",
    ["Which author has no books?", "LEFT JOIN keeps unmatched rows."]),
  po(s(7), 3, "Same tables. What does this return?", ["SELECT title FROM books", "WHERE price > (SELECT AVG(price) FROM books);"],
    ["Moon", "Sun", "Star", "Sun, Star"], 2,
    "The average price is 20, and only Star (30) is above it.",
    ["Work out the average first.", "Average is (10 + 20 + 30) / 3."]),
  po(s(7), 4, "Same tables. What does this return?", ["SELECT name FROM authors", "JOIN books ON authors.id = books.author_id", "GROUP BY name HAVING COUNT(*) > 1;"],
    ["Ann", "Bob", "Ann, Bob", "No rows"], 0,
    "Only Ann has more than one book.",
    ["Count the books per author.", "Ann has two."]),
  po(s(7), 5, "Same tables. What does this return?", ["SELECT title FROM books", "WHERE title LIKE 'S%' ORDER BY title;"],
    ["Star, Sun", "Sun, Star", "Star", "Moon, Sun"], 0,
    "Both Star and Sun start with S, and sorted A to Z gives Star first.",
    ["S% means starts with S.", "Sort alphabetically."]),
  fb(s(7), 6, "Fill the blank so unmatched authors are kept.", ["SELECT * FROM authors ____ JOIN books ON authors.id = books.author_id;"],
    ["LEFT", "INNER", "ONLY", "SAME"], 0,
    "LEFT JOIN keeps every row from the left table.",
    ["Keep the left table rows.", "A four letter word."]),
  fb(s(7), 7, "Fill the blank to filter groups.", ["SELECT name FROM authors JOIN books ON authors.id = books.author_id", "GROUP BY name ____ COUNT(*) > 1;"],
    ["HAVING", "WHERE", "FILTER", "WHEN"], 0,
    "HAVING filters groups after GROUP BY.",
    ["It works on groups.", "A six letter word."]),
  ty(s(7), 8, "Type the keyword that gives a column a new name.", ["SELECT SUM(price) ____ total FROM books;"],
    ["AS", "as"],
    "AS creates an alias.",
    ["Two letters.", "It starts with A."],
    "Type the missing word"),
  dr(s(7), 9, "Put the lines in order to total each author book prices.",
    ["SELECT name, SUM(price) AS total", "FROM authors", "JOIN books ON authors.id = books.author_id", "GROUP BY name", "ORDER BY total DESC;"],
    "SELECT, FROM, JOIN, GROUP BY, ORDER BY.",
    ["GROUP BY follows the join.", "ORDER BY is last."]),
  gr(s(7), 10, "Tap every valid query.",
    [
      ["SELECT name FROM authors LEFT JOIN books ON authors.id = books.author_id;", true],
      ["SELECT name FROM authors JOIN books authors.id = books.author_id;", false],
      ["SELECT name FROM authors GROUP BY name HAVING COUNT(*) > 1;", true],
      ["SELECT name FROM authors WHERE name LIKE 'A%';", true],
      ["SELECT name FROM authors WHERE id = NULL;", true],
      ["SELECT name authors;", false],
    ],
    "A JOIN needs ON, and SELECT needs FROM. A query with = NULL is valid, it just never matches any row.",
    ["Is ON present?", "Is FROM present?"]),
];

module.exports = { lessons, puzzles };
