const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_beg_s${n}`;

const lessons = {
  [s(4)]: {
    title: "Counting and Totals",
    explanation:
      "Aggregate functions turn many rows into one value. COUNT(*) counts rows, SUM() adds a column, AVG() gives the average, MAX() the biggest and MIN() the smallest. You can add WHERE to count or total only some rows. The result is a single row.",
    example: ["-- scores: (Ann, 80) (Bob, 60) (Cy, 100)", "SELECT COUNT(*) FROM scores;", "SELECT SUM(points) FROM scores;", "SELECT MAX(points) FROM scores;"],
    output: ["3", "240", "100"],
    tip: "Aggregates run after WHERE has filtered the rows.",
  },
};

const puzzles = [
  po(s(4), 1, "Table scores has rows (Ann, 80), (Bob, 60), (Cy, 100) as player and points. What does this return?", ["SELECT COUNT(*) FROM scores;"],
    ["1", "3", "240", "100"], 1,
    "COUNT(*) counts the rows, and there are 3.",
    ["Count the rows.", "It does not add the points."]),
  po(s(4), 2, "Same scores table. What does this return?", ["SELECT SUM(points) FROM scores;"],
    ["3", "100", "240", "80"], 2,
    "80 + 60 + 100 = 240.",
    ["SUM adds the column.", "Add the three numbers."]),
  po(s(4), 3, "Same scores table. What does this return?", ["SELECT AVG(points) FROM scores;"],
    ["60", "80", "100", "240"], 1,
    "The total is 240 and there are 3 rows, so the average is 80.",
    ["Divide the total by the count.", "240 / 3."]),
  po(s(4), 4, "Same scores table. What does this return?", ["SELECT MAX(points) FROM scores;"],
    ["60", "80", "100", "240"], 2,
    "MAX gives the biggest value in the column, which is 100.",
    ["Find the biggest points value.", "MAX means the largest."]),
  po(s(4), 5, "Same scores table. What does this return?", ["SELECT MIN(points) FROM scores WHERE points > 60;"],
    ["60", "80", "100", "0"], 1,
    "WHERE removes the 60 first, then MIN picks the smaller of 80 and 100.",
    ["Filter first.", "Only 80 and 100 remain."]),
  fb(s(4), 6, "Fill the blank so the query counts the rows.", ["SELECT ____(*) FROM scores;"],
    ["COUNT", "SUM", "TOTAL", "NUM"], 0,
    "COUNT(*) counts rows.",
    ["It counts.", "A five letter word."]),
  fb(s(4), 7, "Fill the blank so the query returns the biggest score.", ["SELECT ____(points) FROM scores;"],
    ["MAX", "MIN", "SUM", "AVG"], 0,
    "MAX gives the largest value.",
    ["You want the largest.", "A three letter word."]),
  ty(s(4), 8, "Type the function that gives the average.", ["SELECT ____(points) FROM scores;"],
    ["AVG", "avg"],
    "AVG returns the average of a column.",
    ["It is a three letter word.", "It starts with A."],
    "Type the missing word"),
  dr(s(4), 9, "Put the lines in order to total the points of players above 60.",
    ["SELECT SUM(points)", "FROM scores", "WHERE points > 60;"],
    "SELECT with the function, then FROM, then WHERE.",
    ["WHERE comes after FROM.", "The semicolon is last."]),
  gr(s(4), 10, "Tap every expression that equals 100 when used in a SELECT on the scores table.",
    [
      ["MAX(points)", true],
      ["SUM(points) - 140", true],
      ["MIN(points) + 40", true],
      ["AVG(points) + 20", true],
      ["COUNT(*)", false],
      ["SUM(points)", false],
    ],
    "COUNT(*) is 3 and SUM(points) is 240. The others all work out to 100.",
    ["Work each one out.", "Remember MAX 100, MIN 60, AVG 80, SUM 240."]),
];

module.exports = { lessons, puzzles };
