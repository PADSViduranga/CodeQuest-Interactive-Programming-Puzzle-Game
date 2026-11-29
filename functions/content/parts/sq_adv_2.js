const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_adv_s${n}`;

const lessons = {
  [s(2)]: {
    title: "UNION and Sets",
    explanation:
      "Set operators combine the results of two queries. UNION joins them and removes duplicates, UNION ALL joins them and keeps duplicates, INTERSECT keeps only rows in both results and EXCEPT keeps rows from the first result that are not in the second. Both queries must return the same number of columns with compatible types. ORDER BY goes once, at the very end.",
    example: ["-- a: 1,2,3   b: 3,4", "SELECT x FROM a UNION SELECT x FROM b;", "SELECT x FROM a INTERSECT SELECT x FROM b;", "SELECT x FROM a EXCEPT SELECT x FROM b;"],
    output: ["1, 2, 3, 4", "3", "1, 2"],
    tip: "UNION ALL is faster because it skips removing duplicates.",
  },
};

const puzzles = [
  po(s(2), 1, "Table a has x values 1, 2, 3 and table b has x values 3, 4. What does this return?", ["SELECT x FROM a", "UNION SELECT x FROM b", "ORDER BY x;"],
    ["1, 2, 3, 4", "1, 2, 3, 3, 4", "3", "1, 2"], 0,
    "UNION combines the results and removes the duplicate 3.",
    ["UNION removes duplicates.", "3 is in both tables."]),
  po(s(2), 2, "Same tables. What does this return?", ["SELECT COUNT(*) FROM (", "  SELECT x FROM a UNION ALL SELECT x FROM b", ");"],
    ["4", "5", "3", "2"], 1,
    "UNION ALL keeps duplicates, so 3 + 2 = 5 rows.",
    ["ALL keeps every row.", "Add the sizes of both tables."]),
  po(s(2), 3, "Same tables. What does this return?", ["SELECT x FROM a", "INTERSECT SELECT x FROM b;"],
    ["1", "3", "4", "1, 2, 3, 4"], 1,
    "INTERSECT keeps only values found in both tables, which is 3.",
    ["Which value is in both?", "Both tables have 3."]),
  po(s(2), 4, "Same tables. What does this return?", ["SELECT x FROM a", "EXCEPT SELECT x FROM b", "ORDER BY x;"],
    ["1, 2", "1, 2, 3", "3", "4"], 0,
    "EXCEPT keeps rows of a that are not in b, so 3 is removed.",
    ["Take a, then remove b.", "3 appears in b."]),
  po(s(2), 5, "What happens when this runs?", ["SELECT x FROM a", "UNION SELECT x, y FROM b;"],
    ["It works and fills missing values with NULL", "An error because the column counts differ", "It returns only table a", "It returns only table b"], 1,
    "Both queries must return the same number of columns.",
    ["Count the columns in each query.", "One query has two columns."]),
  fb(s(2), 6, "Fill the blank to combine the results and remove duplicates.", ["SELECT x FROM a ____ SELECT x FROM b;"],
    ["UNION", "JOIN", "MERGE", "ADD"], 0,
    "UNION combines results and removes duplicates.",
    ["It starts with U.", "A five letter word."]),
  fb(s(2), 7, "Fill the blank to keep duplicate rows.", ["SELECT x FROM a UNION ____ SELECT x FROM b;"],
    ["ALL", "EVERY", "KEEP", "FULL"], 0,
    "UNION ALL keeps every row, including duplicates.",
    ["A three letter word.", "It means keep everything."]),
  ty(s(2), 8, "Type the keyword that returns only rows found in both queries.", ["SELECT x FROM a ____ SELECT x FROM b;"],
    ["INTERSECT", "intersect"],
    "INTERSECT keeps only rows that appear in both results.",
    ["It starts with INTER.", "Nine letters."],
    "Type the missing word"),
  dr(s(2), 9, "Put the lines in order to list values that are in a but not in b, sorted.",
    ["SELECT x FROM a", "EXCEPT", "SELECT x FROM b", "ORDER BY x;"],
    "First query, EXCEPT, second query, then ORDER BY once at the end.",
    ["ORDER BY goes last.", "EXCEPT sits between the queries."]),
  gr(s(2), 10, "Tap every statement that is true.",
    [
      ["UNION removes duplicates", true],
      ["UNION ALL keeps duplicates", true],
      ["Both queries need the same number of columns", true],
      ["INTERSECT returns rows from either query", false],
      ["EXCEPT returns rows in the first query but not the second", true],
      ["Column names must match exactly", false],
    ],
    "INTERSECT needs rows in both queries, and only the column count and types need to be compatible.",
    ["INTERSECT means in both.", "Names do not have to match."]),
];

module.exports = { lessons, puzzles };
