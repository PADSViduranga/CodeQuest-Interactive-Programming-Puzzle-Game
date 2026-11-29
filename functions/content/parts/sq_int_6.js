const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_int_s${n}`;

const lessons = {
  [s(6)]: {
    title: "Subqueries and NULL",
    explanation:
      "A subquery is a query inside brackets that gives a value to another query, like WHERE age > (SELECT AVG(age) FROM pets). NULL means a missing value. Comparing with = NULL is never true, so use IS NULL or IS NOT NULL. COUNT(*) counts all rows but COUNT(column) skips NULL. COALESCE(column, fallback) replaces NULL with a fallback value.",
    example: ["SELECT name FROM pets", "WHERE age > (SELECT AVG(age) FROM pets);", "SELECT COALESCE(age, 0) FROM pets;"],
    output: ["pets older than the average", "age with NULL shown as 0"],
    tip: "Always use IS NULL, never = NULL.",
  },
};

const puzzles = [
  po(s(6), 1, "Table pets (name, age): (Rex, 3), (Mia, 5), (Bo, 2), (Max, 7). What does this return?", ["SELECT name FROM pets", "WHERE age > (SELECT AVG(age) FROM pets)", "ORDER BY name;"],
    ["Max, Mia", "Max", "Mia", "Max, Mia, Rex"], 0,
    "The average age is 17 / 4 = 4.25. Mia (5) and Max (7) are above it.",
    ["Work out the average first.", "4.25 is the cut off."]),
  po(s(6), 2, "Same pets table. What does this return?", ["SELECT name FROM pets", "WHERE age = (SELECT MAX(age) FROM pets);"],
    ["Mia", "Max", "Bo", "Rex"], 1,
    "The subquery returns 7, and Max is the pet with age 7.",
    ["The inner query runs first.", "MAX age is 7."]),
  po(s(6), 3, "Table pets2 (name, age) has rows (Rex, 3) and (Mia, NULL). What does this return?", ["SELECT COUNT(*) FROM pets2 WHERE age = NULL;"],
    ["0", "1", "2", "NULL"], 0,
    "Comparing with = NULL is never true, so no rows match and the count is 0.",
    ["NULL is not equal to anything.", "IS NULL is the right test."]),
  po(s(6), 4, "Same pets2 table. What does this return?", ["SELECT COUNT(age) FROM pets2;"],
    ["0", "1", "2", "NULL"], 1,
    "COUNT(age) skips NULL values, so only Rex is counted.",
    ["COUNT(column) ignores NULL.", "Mia age is missing."]),
  po(s(6), 5, "Same pets2 table. What does this return?", ["SELECT COALESCE(age, 0) FROM pets2", "WHERE name = 'Mia';"],
    ["NULL", "0", "3", "Mia"], 1,
    "Mia age is NULL, so COALESCE gives the fallback 0.",
    ["COALESCE replaces NULL.", "The fallback is 0."]),
  fb(s(6), 6, "Fill the blank to find rows with a missing age.", ["SELECT * FROM pets2 WHERE age IS ____;"],
    ["NULL", "EMPTY", "ZERO", "NONE"], 0,
    "IS NULL finds missing values.",
    ["The missing value word.", "Four letters."]),
  fb(s(6), 7, "Fill the blank to replace NULL with 0.", ["SELECT ____(age, 0) FROM pets2;"],
    ["COALESCE", "REPLACE", "NVL_TEXT", "FALLBACK"], 0,
    "COALESCE gives the first value that is not NULL.",
    ["It picks the first non missing value.", "It starts with CO."]),
  ty(s(6), 8, "Type the word SQL uses for a missing value.", ["SELECT * FROM pets2 WHERE age IS ____;"],
    ["NULL", "null"],
    "NULL means there is no value.",
    ["Four letters.", "It starts with N."],
    "Type the missing word"),
  dr(s(6), 9, "Put the lines in order to find pets older than the average.",
    ["SELECT name", "FROM pets", "WHERE age >", "  (SELECT AVG(age) FROM pets);"],
    "SELECT, FROM, WHERE, then the subquery in brackets.",
    ["The subquery goes last.", "It sits inside brackets."]),
  gr(s(6), 10, "Tap every statement that is true.",
    [
      ["age = NULL is never true", true],
      ["age IS NULL finds missing values", true],
      ["COUNT(*) counts rows that have NULL", true],
      ["COUNT(age) counts NULL values", false],
      ["COALESCE gives a fallback for NULL", true],
      ["NULL is the same as 0", false],
    ],
    "COUNT(age) skips NULL, and NULL is not the same as 0.",
    ["NULL means nothing is stored.", "Which count skips NULL?"]),
];

module.exports = { lessons, puzzles };
