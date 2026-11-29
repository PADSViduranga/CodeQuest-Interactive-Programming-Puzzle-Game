const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_beg_s${n}`;

const lessons = {
  [s(2)]: {
    title: "WHERE",
    explanation:
      "WHERE keeps only the rows that match a condition. Compare with = (equal), <> (not equal), > < >= <=. Text values go in single quotes, numbers do not. Join conditions with AND (both true) and OR (at least one true). Rows come back in their stored order unless you sort them.",
    example: ["-- pets: (Rex, 3) (Mia, 5) (Bo, 2)", "SELECT name FROM pets WHERE age > 2;", "SELECT age FROM pets WHERE name = 'Bo';"],
    output: ["Rex, Mia", "2"],
    tip: "Use a single = to compare in SQL, not ==.",
  },
};

const puzzles = [
  po(s(2), 1, "Table pets has rows (Rex, 3), (Mia, 5), (Bo, 2) as name and age. What does this return?", ["SELECT name FROM pets WHERE age > 2;"],
    ["Rex, Mia", "Mia, Bo", "Rex, Mia, Bo", "Bo"], 0,
    "Rex is 3 and Mia is 5. Both are above 2, but Bo is exactly 2.",
    ["Is 2 greater than 2?", "Check each row."]),
  po(s(2), 2, "Same pets table. What does this return?", ["SELECT name FROM pets WHERE age = 5;"],
    ["Rex", "Mia", "Bo", "Rex, Mia"], 1,
    "Only Mia has an age of exactly 5.",
    ["= means exactly equal.", "Look for age 5."]),
  po(s(2), 3, "Same pets table. What does this return?", ["SELECT age FROM pets WHERE name = 'Bo';"],
    ["2", "3", "5", "Bo"], 0,
    "The row where name is Bo has age 2, and the query reads the age column.",
    ["Find the Bo row.", "Then read its age."]),
  po(s(2), 4, "Same pets table. What does this return?", ["SELECT name FROM pets WHERE age >= 3 AND age < 5;"],
    ["Rex", "Mia", "Rex, Mia", "Bo"], 0,
    "AND needs both parts to be true. Only Rex (3) is at least 3 and below 5.",
    ["Both conditions must pass.", "Mia is 5, which is not below 5."]),
  po(s(2), 5, "Same pets table. What does this return?", ["SELECT name FROM pets WHERE age < 3 OR age > 4;"],
    ["Mia, Bo", "Rex", "Rex, Mia", "Rex, Bo"], 0,
    "OR needs only one part to be true. Mia (5) is above 4 and Bo (2) is below 3.",
    ["Check each row against both parts.", "Rex is 3, which fails both."]),
  fb(s(2), 6, "Fill the blank so the query finds the row where name is Rex.", ["SELECT * FROM pets WHERE name ____ 'Rex';"],
    ["=", "==", "IS", ":="], 0,
    "SQL uses a single = to compare.",
    ["Do not use two symbols.", "It is one character."]),
  fb(s(2), 7, "Fill the blank so both conditions must be true.", ["SELECT * FROM pets WHERE age > 2 ____ age < 5;"],
    ["AND", "OR", "NOT", "ALSO"], 0,
    "AND needs both conditions to be true.",
    ["Both must pass.", "A three letter word."]),
  ty(s(2), 8, "Type the keyword that filters rows.", ["SELECT * FROM pets ____ age > 2;"],
    ["WHERE", "where"],
    "WHERE keeps only the rows that match the condition.",
    ["It is a five letter word.", "It starts with W."],
    "Type the missing word"),
  dr(s(2), 9, "Put the lines in order to find the names of pets older than 2.",
    ["SELECT name", "FROM pets", "WHERE age > 2;"],
    "SELECT, then FROM, then WHERE.",
    ["WHERE comes after FROM.", "The semicolon ends it."]),
  gr(s(2), 10, "Mia is 5 years old. Tap every condition that is true for Mia.",
    [
      ["age = 5", true],
      ["age > 3", true],
      ["age < 5", false],
      ["age <> 5", false],
      ["age >= 5", true],
      ["name = 'Mia'", true],
    ],
    "age < 5 and age <> 5 are both false for age 5.",
    ["Put 5 in place of age.", "<> means not equal."]),
];

module.exports = { lessons, puzzles };
