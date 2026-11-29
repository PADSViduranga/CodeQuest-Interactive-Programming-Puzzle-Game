const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_adv_s${n}`;

const lessons = {
  [s(4)]: {
    title: "CASE and Functions",
    explanation:
      "CASE works like if and else inside a query: CASE WHEN test THEN value ... ELSE other END. The first test that is true wins. Handy text functions are UPPER, LOWER, LENGTH and SUBSTR(text, start, count) where the start position begins at 1. The || operator joins text. ROUND(number, places) rounds a number.",
    example: ["SELECT name,", "  CASE WHEN age >= 5 THEN 'old' ELSE 'young' END", "FROM pets;"],
    output: ["each pet labelled old or young"],
    tip: "Always finish a CASE with END.",
  },
};

const puzzles = [
  po(s(4), 1, "pets (name, age): (Rex, 3), (Mia, 5), (Bo, 2). What does this return?", ["SELECT CASE WHEN age >= 5 THEN 'old' ELSE 'young' END", "FROM pets WHERE name = 'Mia';"],
    ["old", "young", "5", "NULL"], 0,
    "Mia is 5, so the test age >= 5 is true and the result is old.",
    ["Is 5 at least 5?", "The first true WHEN wins."]),
  po(s(4), 2, "Same pets table. What does this return?", ["SELECT CASE", "  WHEN age < 3 THEN 'baby'", "  WHEN age < 5 THEN 'mid'", "  ELSE 'old' END", "FROM pets WHERE name = 'Bo';"],
    ["baby", "mid", "old", "NULL"], 0,
    "Bo is 2, so the first test age < 3 is true and the result is baby.",
    ["Check the tests from the top.", "2 is less than 3."]),
  po(s(4), 3, "What does this return?", ["SELECT UPPER('sql') || LENGTH('sql');"],
    ["sql3", "SQL3", "SQL", "6"], 1,
    "UPPER gives SQL, LENGTH gives 3, and || joins them into SQL3.",
    ["|| joins text.", "sql has three letters."]),
  po(s(4), 4, "What does this return?", ["SELECT SUBSTR('hello', 2, 3);"],
    ["hel", "ell", "ello", "llo"], 1,
    "It starts at position 2 (the e) and takes 3 characters: ell.",
    ["Positions start at 1.", "Take 3 characters from the e."]),
  po(s(4), 5, "What does this return?", ["SELECT ROUND(3.14159, 2);"],
    ["3", "3.1", "3.14", "3.15"], 2,
    "ROUND with 2 places keeps two digits after the decimal point: 3.14.",
    ["Two decimal places.", "The next digit is 1, so it rounds down."]),
  fb(s(4), 6, "Fill the blank to add a test to the CASE.", ["CASE ____ age > 4 THEN 'old' ELSE 'young' END"],
    ["WHEN", "IF", "WHERE", "ON"], 0,
    "Each test in a CASE starts with WHEN.",
    ["It is not IF.", "A four letter word."]),
  fb(s(4), 7, "Fill the blank for the default value.", ["CASE WHEN age > 4 THEN 'old' ____ 'young' END"],
    ["ELSE", "OTHER", "DEFAULT", "ALSO"], 0,
    "ELSE gives the value when no WHEN matches.",
    ["The same word as in other languages.", "A four letter word."]),
  ty(s(4), 8, "Type the keyword that finishes a CASE expression.", ["CASE WHEN age > 4 THEN 'old' ELSE 'young' ____"],
    ["END", "end"],
    "A CASE expression always finishes with END.",
    ["Three letters.", "It starts with E."],
    "Type the missing word"),
  dr(s(4), 9, "Put the lines in order to label each pet.",
    ["SELECT name,", "  CASE WHEN age >= 5 THEN 'old'", "       ELSE 'young' END AS label", "FROM pets;"],
    "SELECT, then the CASE with its WHEN and ELSE, then FROM.",
    ["WHEN comes before ELSE.", "FROM is last."]),
  gr(s(4), 10, "Tap every expression that equals the text ab.",
    [
      ["'a' || 'b'", true],
      ["LOWER('AB')", true],
      ["SUBSTR('xab', 2)", true],
      ["UPPER('ab')", false],
      ["SUBSTR('abc', 1, 1)", false],
      ["LENGTH('ab')", false],
    ],
    "UPPER gives AB, SUBSTR('abc', 1, 1) gives a, and LENGTH gives the number 2.",
    ["Work each one out.", "Watch the case and the length."]),
];

module.exports = { lessons, puzzles };
