const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_beg_s${n}`;

const lessons = {
  [s(6)]: {
    title: "Creating Tables",
    explanation:
      "CREATE TABLE makes a new table with its columns and their types. Common types are INTEGER (whole numbers), REAL (decimals) and TEXT (words). PRIMARY KEY marks the column that uniquely identifies each row. NOT NULL means a value is required. ALTER TABLE ... ADD COLUMN adds a column and DROP TABLE deletes the whole table.",
    example: ["CREATE TABLE pets (", "  id INTEGER PRIMARY KEY,", "  name TEXT NOT NULL,", "  age INTEGER", ");"],
    output: ["a table with 3 columns"],
    tip: "Columns inside the brackets are separated by commas.",
  },
};

const puzzles = [
  po(s(6), 1, "How many columns does this table have?", ["CREATE TABLE pets (", "  id INTEGER PRIMARY KEY,", "  name TEXT", ");"],
    ["1", "2", "3", "0"], 1,
    "It defines two columns: id and name.",
    ["Count the column lines.", "PRIMARY KEY is not a column."]),
  po(s(6), 2, "Which column uniquely identifies each row?", ["CREATE TABLE pets (", "  id INTEGER PRIMARY KEY,", "  name TEXT", ");"],
    ["id", "name", "pets", "TEXT"], 0,
    "PRIMARY KEY is on the id column.",
    ["Look for PRIMARY KEY.", "It is on the first column."]),
  po(s(6), 3, "What happens when this runs, with name defined as TEXT NOT NULL?", ["INSERT INTO pets (id) VALUES (1);"],
    ["A row is added with an empty name", "An error because name needs a value", "name becomes 0", "The table is deleted"], 1,
    "NOT NULL means a value is required, and no name was given.",
    ["Which column is required?", "Was a name supplied?"]),
  po(s(6), 4, "What happens on the last line?", ["DROP TABLE pets;", "SELECT * FROM pets;"],
    ["All rows are returned", "An error because the table no longer exists", "An empty table is returned", "Nothing happens"], 1,
    "DROP TABLE deletes the table itself, so it cannot be queried afterwards.",
    ["DROP removes the whole table.", "Can you read a table that is gone?"]),
  po(s(6), 5, "A table pets has columns id and name. How many columns does it have after this?", ["ALTER TABLE pets ADD COLUMN age INTEGER;"],
    ["2", "3", "1", "4"], 1,
    "A third column, age, was added to the existing two.",
    ["ADD COLUMN adds one.", "2 + 1."]),
  fb(s(6), 6, "Fill the blank to create a table.", ["CREATE ____ pets (id INTEGER);"],
    ["TABLE", "DATABASE", "ROW", "COLUMN"], 0,
    "The statement is CREATE TABLE.",
    ["You are making a table.", "A five letter word."]),
  fb(s(6), 7, "Fill the blank to mark the id column as the primary key.", ["id INTEGER PRIMARY ____"],
    ["KEY", "ID", "COLUMN", "ROW"], 0,
    "PRIMARY KEY marks the unique column.",
    ["It is PRIMARY and what?", "A three letter word."]),
  ty(s(6), 8, "Type the data type used for words and text.", ["name ____"],
    ["TEXT", "text"],
    "TEXT stores words and sentences.",
    ["A four letter word.", "It starts with T."],
    "Type the missing word"),
  dr(s(6), 9, "Put the lines in order to create a table with three columns.",
    ["CREATE TABLE pets (", "  id INTEGER PRIMARY KEY,", "  name TEXT,", "  age INTEGER", ");"],
    "The CREATE line opens it, the columns follow separated by commas, and the bracket closes it.",
    ["The CREATE line starts.", "The last column has no comma."]),
  gr(s(6), 10, "Tap every valid statement.",
    [
      ["CREATE TABLE a (id INTEGER);", true],
      ["CREATE a (id INTEGER);", false],
      ["DROP TABLE a;", true],
      ["DROP a;", false],
      ["CREATE TABLE b (id INTEGER PRIMARY KEY, name TEXT);", true],
      ["CREATE TABLE c id INTEGER;", false],
    ],
    "CREATE and DROP need the word TABLE, and the columns must be inside brackets.",
    ["Is TABLE included?", "Are the columns in brackets?"]),
];

module.exports = { lessons, puzzles };
