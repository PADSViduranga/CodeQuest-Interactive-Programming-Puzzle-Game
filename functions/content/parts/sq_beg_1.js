const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_beg_s${n}`;

const lessons = {
  [s(1)]: {
    title: "SELECT",
    explanation:
      "A database stores data in tables. A table has columns (the fields) and rows (the records). SELECT picks which columns to read and FROM says which table. SELECT * means every column. Put a comma between column names. SELECT DISTINCT removes repeated values. A statement ends with a semicolon, and keywords are not case sensitive.",
    example: ["-- pets: (1, Rex, 3) (2, Mia, 5) (3, Bo, 2)", "SELECT name FROM pets;", "SELECT * FROM pets;"],
    output: ["Rex, Mia, Bo", "every column of every row"],
    tip: "SELECT says what, FROM says where.",
  },
};

const puzzles = [
  po(s(1), 1, "Table pets has columns id, name, age with rows (1, Rex, 3), (2, Mia, 5), (3, Bo, 2). What does this return?", ["SELECT name FROM pets;"],
    ["Rex, Mia, Bo", "1, 2, 3", "3, 5, 2", "An error"], 0,
    "It reads only the name column from every row.",
    ["Which column is asked for?", "Every row is returned."]),
  po(s(1), 2, "Same pets table (Rex 3, Mia 5, Bo 2). What does this return?", ["SELECT age FROM pets;"],
    ["Rex, Mia, Bo", "3, 5, 2", "2, 3, 5", "An error"], 1,
    "It returns the age column for every row, in the order stored.",
    ["Read only the age column.", "The rows stay in their stored order."]),
  po(s(1), 3, "Same pets table. What does this return?", ["SELECT name, age FROM pets;"],
    ["Only the names", "Only the ages", "Two columns: name and age for every row", "An error"], 2,
    "A comma lets you pick several columns at once.",
    ["Two columns are listed.", "Rows are still all returned."]),
  po(s(1), 4, "Same pets table. What does this return?", ["SELECT * FROM pets;"],
    ["Only the first row", "Only the id column", "Every column of every row", "An error"], 2,
    "The star means all columns, and there is no filter, so all rows come back.",
    ["* means every column.", "There is no WHERE."]),
  po(s(1), 5, "Table items has a column color with values red, blue, red. What does this return?", ["SELECT DISTINCT color FROM items;"],
    ["red, blue, red", "red, blue", "red", "blue"], 1,
    "DISTINCT removes repeated values, so red appears once.",
    ["DISTINCT means different values only.", "red is repeated."]),
  fb(s(1), 6, "Fill the blank so the query reads from the pets table.", ["SELECT name ____ pets;"],
    ["FROM", "IN", "OF", "TABLE"], 0,
    "FROM says which table to read.",
    ["It names the table.", "A four letter word."]),
  fb(s(1), 7, "Fill the blank so the query returns every column.", ["SELECT ____ FROM pets;"],
    ["*", "ALL", "#", "%"], 0,
    "The star means every column.",
    ["It is a single symbol.", "It is an asterisk."]),
  ty(s(1), 8, "Type the keyword that starts a query that reads data.", ["____ name FROM pets;"],
    ["SELECT", "select"],
    "SELECT chooses the columns to read.",
    ["It is a six letter word.", "It starts with S."],
    "Type the missing word"),
  dr(s(1), 9, "Put the lines in order to make a working query.",
    ["SELECT name,", "       age", "FROM pets;"],
    "SELECT and the column list come first, then FROM and the table.",
    ["SELECT starts the query.", "The semicolon ends it."]),
  gr(s(1), 10, "Tap every valid query.",
    [
      ["SELECT name FROM pets;", true],
      ["SELECT * FROM pets;", true],
      ["SELECT name pets;", false],
      ["FROM pets SELECT name;", false],
      ["SELECT name, age FROM pets;", true],
      ["SELECT FROM pets;", false],
    ],
    "A query needs SELECT, then columns, then FROM, then the table, in that order.",
    ["Check the order of the keywords.", "Is a column listed?"]),
];

module.exports = { lessons, puzzles };
