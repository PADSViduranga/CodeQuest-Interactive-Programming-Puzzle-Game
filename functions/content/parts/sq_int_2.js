const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_int_s${n}`;

const lessons = {
  [s(2)]: {
    title: "HAVING and Aliases",
    explanation:
      "WHERE filters rows before they are grouped. HAVING filters the groups after GROUP BY, so it can use aggregates like COUNT(*) or SUM(amount). AS gives a column or result a new name (an alias), like SUM(amount) AS total. The order is SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.",
    example: ["SELECT customer, SUM(amount) AS total", "FROM orders", "GROUP BY customer", "HAVING SUM(amount) > 30;"],
    output: ["customers whose total is above 30"],
    tip: "WHERE cannot use COUNT(*), HAVING can.",
  },
};

const puzzles = [
  po(s(2), 1, "Table orders (id, customer, amount) has rows (1, Ann, 10), (2, Bob, 20), (3, Ann, 30), (4, Cy, 20), (5, Bob, 40). What does this return?", ["SELECT customer FROM orders", "GROUP BY customer HAVING COUNT(*) > 1", "ORDER BY customer;"],
    ["Ann, Bob", "Ann, Bob, Cy", "Cy", "Bob"], 0,
    "Ann and Bob each have 2 orders. Cy only has 1.",
    ["Count the rows per customer.", "HAVING keeps groups with more than 1."]),
  po(s(2), 2, "Same orders table. What does this return?", ["SELECT customer FROM orders", "GROUP BY customer HAVING SUM(amount) >= 60;"],
    ["Ann", "Bob", "Cy", "Ann, Bob"], 1,
    "Only Bob has a total of 60 or more.",
    ["Totals: Ann 40, Bob 60, Cy 20.", ">= includes 60."]),
  po(s(2), 3, "Same orders table. What is the name of the result column?", ["SELECT SUM(amount) AS total FROM orders;"],
    ["SUM", "amount", "total", "orders"], 2,
    "AS gives the result column the name total, and its value is 120.",
    ["AS gives a new name.", "Look after AS."]),
  po(s(2), 4, "Same orders table. What does this return?", ["SELECT customer, SUM(amount) FROM orders", "WHERE amount > 15", "GROUP BY customer ORDER BY customer;"],
    ["Ann 30, Bob 60, Cy 20", "Ann 40, Bob 60, Cy 20", "Ann 30, Bob 40, Cy 20", "Bob 60"], 0,
    "WHERE removes the amount 10 before grouping, so Ann only has 30.",
    ["WHERE filters rows first.", "Ann loses her 10."]),
  po(s(2), 5, "Same orders table. What does this return?", ["SELECT customer, COUNT(*) FROM orders", "GROUP BY customer HAVING COUNT(*) = 1;"],
    ["Cy 1", "Ann 1", "Bob 1", "No rows"], 0,
    "Only Cy has exactly one order.",
    ["Which customer has one order?", "Ann and Bob have two."]),
  fb(s(2), 6, "Fill the blank so only groups with more than one row are kept.", ["SELECT customer FROM orders GROUP BY customer ____ COUNT(*) > 1;"],
    ["HAVING", "WHERE", "FILTER", "WHEN"], 0,
    "HAVING filters groups after GROUP BY.",
    ["It filters groups.", "A six letter word."]),
  fb(s(2), 7, "Fill the blank to name the result total.", ["SELECT SUM(amount) ____ total FROM orders;"],
    ["AS", "IS", "TO", "BY"], 0,
    "AS gives a column a new name.",
    ["A two letter word.", "It gives an alias."]),
  ty(s(2), 8, "Type the keyword that filters groups.", ["SELECT customer FROM orders GROUP BY customer ____ SUM(amount) > 30;"],
    ["HAVING", "having"],
    "HAVING keeps only the groups that pass the test.",
    ["Six letters.", "It starts with H."],
    "Type the missing word"),
  dr(s(2), 9, "Put the lines in order to find customers whose total is above 30.",
    ["SELECT customer, SUM(amount) AS total", "FROM orders", "GROUP BY customer", "HAVING SUM(amount) > 30;"],
    "SELECT, FROM, GROUP BY, then HAVING.",
    ["HAVING comes after GROUP BY.", "SELECT is first."]),
  gr(s(2), 10, "Tap every statement that is true.",
    [
      ["WHERE filters rows before grouping", true],
      ["HAVING filters groups after grouping", true],
      ["HAVING runs before GROUP BY", false],
      ["AS gives a column a new name", true],
      ["WHERE can use COUNT(*)", false],
      ["HAVING can use SUM(amount)", true],
    ],
    "HAVING runs after GROUP BY, and WHERE cannot use aggregates.",
    ["Think about the order of steps.", "Aggregates need groups."]),
];

module.exports = { lessons, puzzles };
