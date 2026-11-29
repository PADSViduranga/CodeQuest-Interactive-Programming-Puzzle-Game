const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_beg_s${n}`;

const lessons = {
  [s(3)]: {
    title: "ORDER BY and LIMIT",
    explanation:
      "ORDER BY sorts the rows. The default is ascending (smallest first, A to Z). Add DESC for descending. LIMIT keeps only the first rows of the result. ORDER BY comes after WHERE, and LIMIT comes last. To get the biggest value, sort descending and take LIMIT 1.",
    example: ["-- pets: (Rex, 3) (Mia, 5) (Bo, 2)", "SELECT name FROM pets ORDER BY age;", "SELECT name FROM pets ORDER BY age DESC LIMIT 1;"],
    output: ["Bo, Rex, Mia", "Mia"],
    tip: "ASC is the default, so you only write DESC.",
  },
};

const puzzles = [
  po(s(3), 1, "Table pets has rows (Rex, 3), (Mia, 5), (Bo, 2) as name and age. What does this return?", ["SELECT name FROM pets ORDER BY age;"],
    ["Rex, Mia, Bo", "Bo, Rex, Mia", "Mia, Rex, Bo", "Bo, Mia, Rex"], 1,
    "Sorted by age from smallest: Bo (2), Rex (3), Mia (5).",
    ["The default is smallest first.", "Compare the ages."]),
  po(s(3), 2, "Same pets table. What does this return?", ["SELECT name FROM pets ORDER BY age DESC;"],
    ["Bo, Rex, Mia", "Mia, Rex, Bo", "Rex, Mia, Bo", "Mia, Bo, Rex"], 1,
    "DESC sorts from the biggest: Mia (5), Rex (3), Bo (2).",
    ["DESC means biggest first.", "Start with the oldest."]),
  po(s(3), 3, "Same pets table. What does this return?", ["SELECT name FROM pets ORDER BY name;"],
    ["Rex, Mia, Bo", "Bo, Mia, Rex", "Mia, Bo, Rex", "Rex, Bo, Mia"], 1,
    "Text sorts alphabetically: Bo, Mia, Rex.",
    ["Alphabetical order.", "B comes before M."]),
  po(s(3), 4, "Same pets table. What does this return?", ["SELECT name FROM pets ORDER BY age DESC LIMIT 1;"],
    ["Rex", "Mia", "Bo", "Mia, Rex, Bo"], 1,
    "Sorted oldest first, then only the first row is kept, which is Mia.",
    ["Sort first, then cut.", "LIMIT 1 keeps one row."]),
  po(s(3), 5, "Same pets table. What does this return?", ["SELECT name FROM pets ORDER BY age LIMIT 2;"],
    ["Bo, Rex", "Mia, Rex", "Rex, Mia", "Bo, Mia"], 0,
    "Sorted youngest first gives Bo, Rex, Mia, and LIMIT 2 keeps the first two.",
    ["Sort youngest first.", "Keep two rows."]),
  fb(s(3), 6, "Fill the blank so the rows are sorted by age.", ["SELECT * FROM pets ORDER ____ age;"],
    ["BY", "ON", "WITH", "AS"], 0,
    "The keyword is ORDER BY.",
    ["It is two words.", "A two letter word."]),
  fb(s(3), 7, "Fill the blank so the oldest pet comes first.", ["SELECT * FROM pets ORDER BY age ____;"],
    ["DESC", "ASC", "DOWN", "BIG"], 0,
    "DESC sorts from biggest to smallest.",
    ["It means descending.", "ASC is the opposite."]),
  ty(s(3), 8, "Type the keyword that limits how many rows come back.", ["SELECT * FROM pets ____ 3;"],
    ["LIMIT", "limit"],
    "LIMIT keeps only the first rows of the result.",
    ["It is a five letter word.", "It starts with L."],
    "Type the missing word"),
  dr(s(3), 9, "Put the lines in order to find the youngest pet.",
    ["SELECT name", "FROM pets", "ORDER BY age", "LIMIT 1;"],
    "SELECT, FROM, ORDER BY, then LIMIT last.",
    ["LIMIT is last.", "Sorting comes before limiting."]),
  gr(s(3), 10, "Tap every query that returns Mia as the first row of pets (Rex 3, Mia 5, Bo 2).",
    [
      ["SELECT name FROM pets ORDER BY age DESC;", true],
      ["SELECT name FROM pets ORDER BY age DESC LIMIT 1;", true],
      ["SELECT name FROM pets ORDER BY age;", false],
      ["SELECT name FROM pets ORDER BY name;", false],
      ["SELECT name FROM pets WHERE age = 5;", true],
      ["SELECT name FROM pets ORDER BY name DESC;", false],
    ],
    "Sorting by age ascending gives Bo first, and sorting by name gives Bo or Rex first.",
    ["Who is oldest?", "Check the first row of each result."]),
];

module.exports = { lessons, puzzles };
