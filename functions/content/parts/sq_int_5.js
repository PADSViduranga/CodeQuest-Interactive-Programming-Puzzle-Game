const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_int_s${n}`;

const lessons = {
  [s(5)]: {
    title: "LIKE, IN, BETWEEN",
    explanation:
      "LIKE searches text patterns. % matches any number of characters (even none) and _ matches exactly one character. IN checks a value against a list, so age IN (2, 5) means age is 2 or 5. BETWEEN a AND b includes both ends. Put NOT in front to flip the test, like NOT LIKE or NOT IN.",
    example: ["SELECT name FROM pets WHERE name LIKE 'M%';", "SELECT name FROM pets WHERE age IN (2, 5);", "SELECT name FROM pets WHERE age BETWEEN 3 AND 5;"],
    output: ["names starting with M", "pets aged 2 or 5", "pets aged 3 to 5"],
    tip: "BETWEEN 3 AND 5 includes 3 and 5.",
  },
};

const puzzles = [
  po(s(5), 1, "Table pets (name, age): (Rex, 3), (Mia, 5), (Bo, 2), (Max, 7). What does this return?", ["SELECT name FROM pets WHERE name LIKE 'M%'", "ORDER BY name;"],
    ["Max, Mia", "Mia", "Mia, Max", "Rex, Bo"], 0,
    "M% matches names that start with M, and sorted A to Z gives Max, Mia.",
    ["% means any characters.", "Names starting with M."]),
  po(s(5), 2, "Same pets table. What does this return?", ["SELECT name FROM pets WHERE name LIKE '_o';"],
    ["Bo", "Max", "Rex", "Mia"], 0,
    "_o means any single character followed by o, which matches Bo.",
    ["_ is exactly one character.", "The name must be two letters ending in o."]),
  po(s(5), 3, "Same pets table. What does this return?", ["SELECT name FROM pets WHERE age IN (2, 5)", "ORDER BY age;"],
    ["Bo, Mia", "Mia, Bo", "Rex, Max", "Bo, Rex"], 0,
    "Bo is 2 and Mia is 5. Sorted by age, Bo comes first.",
    ["IN checks a list.", "Sort by age."]),
  po(s(5), 4, "Same pets table. What does this return?", ["SELECT name FROM pets WHERE age BETWEEN 3 AND 5", "ORDER BY age;"],
    ["Rex, Mia", "Mia", "Rex", "Rex, Mia, Max"], 0,
    "BETWEEN includes both ends, so ages 3 and 5 count: Rex (3) and Mia (5).",
    ["BETWEEN is inclusive.", "Max is 7."]),
  po(s(5), 5, "Same pets table. What does this return?", ["SELECT name FROM pets WHERE name NOT LIKE '%x'", "ORDER BY name;"],
    ["Bo, Mia", "Max, Rex", "Bo, Mia, Rex", "Mia"], 0,
    "%x matches names that end in x (Rex and Max), and NOT LIKE excludes them.",
    ["%x means ends with x.", "NOT flips the test."]),
  fb(s(5), 6, "Fill the blank to find names starting with M.", ["SELECT name FROM pets WHERE name ____ 'M%';"],
    ["LIKE", "IN", "MATCH", "HAS"], 0,
    "LIKE searches for text patterns.",
    ["It matches a pattern.", "A four letter word."]),
  fb(s(5), 7, "Fill the blank so the age can be 2 or 5.", ["SELECT name FROM pets WHERE age ____ (2, 5);"],
    ["IN", "LIKE", "IS", "BETWEEN"], 0,
    "IN checks a value against a list.",
    ["It checks a list.", "A two letter word."]),
  ty(s(5), 8, "Type the wildcard that matches any number of characters.", ["SELECT name FROM pets WHERE name LIKE 'M____';"],
    ["%"],
    "The percent sign matches any number of characters, including none.",
    ["It is a symbol, not a letter.", "It is the percent sign."],
    "Type the symbol"),
  dr(s(5), 9, "Put the lines in order to find pets aged 3 to 5.",
    ["SELECT name", "FROM pets", "WHERE age BETWEEN 3 AND 5", "ORDER BY name;"],
    "SELECT, FROM, WHERE, then ORDER BY.",
    ["WHERE comes before ORDER BY.", "SELECT is first."]),
  gr(s(5), 10, "Tap every name that matches the pattern 'M%'.",
    [
      ["Mia", true],
      ["Max", true],
      ["Mo", true],
      ["Bo", false],
      ["Rex", false],
      ["Milo", true],
    ],
    "M% matches any name that starts with M.",
    ["Look at the first letter.", "% allows any ending."]),
];

module.exports = { lessons, puzzles };
