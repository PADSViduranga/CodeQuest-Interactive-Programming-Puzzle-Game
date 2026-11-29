const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_beg_s${n}`;

const lessons = {
  [s(7)]: {
    title: "Boss: Query Basics",
    explanation:
      "The boss mixes SELECT, WHERE, ORDER BY, LIMIT, aggregates and data changes. The order of a query is always SELECT, FROM, WHERE, ORDER BY, LIMIT. Work out which rows WHERE keeps first, then sort them, then apply LIMIT.",
    example: ["SELECT name FROM pets", "WHERE age > 2", "ORDER BY name", "LIMIT 1;"],
    output: ["the first name alphabetically among pets older than 2"],
    tip: "Filter first, then sort, then limit.",
  },
};

const puzzles = [
  po(s(7), 1, "Table pets has rows (1, Rex, 3), (2, Mia, 5), (3, Bo, 2), (4, Zed, 5) as id, name, age. What does this return?", ["SELECT name FROM pets WHERE age = 5 ORDER BY name;"],
    ["Mia, Zed", "Zed, Mia", "Mia", "Rex, Mia"], 0,
    "Mia and Zed are 5, and sorted alphabetically Mia comes first.",
    ["Filter age 5 first.", "Then sort A to Z."]),
  po(s(7), 2, "Same pets table. What does this return?", ["SELECT COUNT(*) FROM pets WHERE age > 2;"],
    ["2", "3", "4", "1"], 1,
    "Rex (3), Mia (5) and Zed (5) are above 2, so the count is 3.",
    ["Which rows pass the filter?", "Bo is 2, so not included."]),
  po(s(7), 3, "Same pets table. What does this return?", ["SELECT name FROM pets ORDER BY age DESC, name LIMIT 2;"],
    ["Mia, Zed", "Zed, Mia", "Mia, Rex", "Mia, Bo"], 0,
    "Age 5 comes first. Mia and Zed tie, so they sort by name, and LIMIT 2 keeps both.",
    ["Sort by age first, then name.", "Two rows are kept."]),
  po(s(7), 4, "Same pets table. What does this return?", ["SELECT SUM(age) FROM pets;"],
    ["13", "15", "5", "4"], 1,
    "3 + 5 + 2 + 5 = 15.",
    ["Add all four ages.", "SUM adds the column."]),
  po(s(7), 5, "Same pets table. What does the last query return?", ["UPDATE pets SET age = 6 WHERE name = 'Bo';", "SELECT MAX(age) FROM pets;"],
    ["5", "6", "2", "15"], 1,
    "Bo is now 6, which is the biggest age.",
    ["Bo changed first.", "MAX gives the biggest."]),
  fb(s(7), 6, "Fill the blank so the rows are sorted.", ["SELECT name FROM pets ____ BY age;"],
    ["ORDER", "SORT", "GROUP", "ARRANGE"], 0,
    "The clause is ORDER BY.",
    ["It is a two word clause.", "Five letters."]),
  fb(s(7), 7, "Fill the blank so the query counts the rows.", ["SELECT ____(*) FROM pets;"],
    ["COUNT", "SUM", "MAX", "AVG"], 0,
    "COUNT(*) counts rows.",
    ["It counts rows.", "A five letter word."]),
  ty(s(7), 8, "Type the keyword that removes rows from a table.", ["____ FROM pets WHERE id = 1;"],
    ["DELETE", "delete"],
    "DELETE FROM removes the matching rows.",
    ["Six letters.", "It starts with D."],
    "Type the missing word"),
  dr(s(7), 9, "Put the lines in order to get the oldest pet name.",
    ["SELECT name", "FROM pets", "ORDER BY age DESC", "LIMIT 1;"],
    "SELECT, FROM, ORDER BY, LIMIT.",
    ["LIMIT is last.", "SELECT is first."]),
  gr(s(7), 10, "Tap every valid statement.",
    [
      ["SELECT name FROM pets WHERE age > 2;", true],
      ["SELECT * FROM pets ORDER BY age DESC LIMIT 1;", true],
      ["SELECT name pets;", false],
      ["DELETE FROM pets WHERE id = 1;", true],
      ["UPDATE pets age = 3;", false],
      ["INSERT pets VALUES (1);", false],
    ],
    "UPDATE needs SET, INSERT needs INTO and SELECT needs FROM.",
    ["Check each keyword is present.", "UPDATE uses SET."]),
];

module.exports = { lessons, puzzles };
