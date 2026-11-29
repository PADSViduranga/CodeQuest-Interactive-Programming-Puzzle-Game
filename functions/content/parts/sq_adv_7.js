const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_adv_s${n}`;

const lessons = {
  [s(7)]: {
    title: "Boss: SQL Master",
    explanation:
      "The boss mixes grouping, window functions, CASE, subqueries, set operators and transactions. Work out the rows step by step: filter with WHERE, group, filter groups with HAVING, then apply window functions, then sort. Remember that UNION removes duplicates and ROLLBACK undoes uncommitted work.",
    example: ["SELECT dept, SUM(pay)", "FROM emp", "GROUP BY dept", "HAVING SUM(pay) > 50;"],
    output: ["departments whose total pay is above 50"],
    tip: "WHERE filters rows, HAVING filters groups.",
  },
};

const puzzles = [
  po(s(7), 1, "emp (name, dept, pay): (Ann, A, 10), (Bob, A, 30), (Cy, B, 20), (Di, B, 40). What does this return?", ["SELECT dept, SUM(pay) FROM emp", "GROUP BY dept ORDER BY dept;"],
    ["A 40, B 60", "A 10, B 20", "A 60, B 40", "A 40, B 40"], 0,
    "Department A has 10 + 30 = 40 and department B has 20 + 40 = 60.",
    ["Add pay in each department.", "A has Ann and Bob."]),
  po(s(7), 2, "Same emp table. What number does Di get?", ["SELECT name,", "  ROW_NUMBER() OVER (PARTITION BY dept ORDER BY pay DESC) AS n", "FROM emp;"],
    ["1", "2", "3", "4"], 0,
    "In department B, Di has the highest pay (40), so Di is number 1.",
    ["Numbering restarts per department.", "Di earns more than Cy."]),
  po(s(7), 3, "Same emp table. What does this return?", ["SELECT CASE WHEN pay >= 30 THEN 'high' ELSE 'low' END", "FROM emp WHERE name = 'Bob';"],
    ["high", "low", "30", "NULL"], 0,
    "Bob has pay 30, which meets pay >= 30.",
    ["Is 30 at least 30?", "The first true WHEN wins."]),
  po(s(7), 4, "Same emp table. What does this return?", ["SELECT name FROM emp", "WHERE pay > (SELECT AVG(pay) FROM emp)", "ORDER BY name;"],
    ["Bob, Di", "Di", "Bob, Cy, Di", "Ann, Cy"], 0,
    "The average pay is 100 / 4 = 25. Bob (30) and Di (40) are above it.",
    ["Work out the average first.", "Cy has 20, below 25."]),
  po(s(7), 5, "Same emp table. What does this return?", ["SELECT name FROM emp WHERE dept = 'A'", "UNION", "SELECT name FROM emp WHERE pay > 25", "ORDER BY name;"],
    ["Ann, Bob, Di", "Ann, Bob, Bob, Di", "Bob", "Ann, Di"], 0,
    "The first query gives Ann and Bob, the second gives Bob and Di, and UNION removes the duplicate Bob.",
    ["Run each query on its own.", "UNION removes duplicates."]),
  fb(s(7), 6, "Fill the blank to define the window.", ["SELECT name, RANK() ____ (ORDER BY pay DESC) FROM emp;"],
    ["OVER", "WITH", "BY", "ON"], 0,
    "OVER defines the window for RANK.",
    ["A four letter word.", "It starts with O."]),
  fb(s(7), 7, "Fill the blank to combine two queries and remove duplicates.", ["SELECT name FROM emp WHERE dept = 'A'", "____", "SELECT name FROM emp WHERE pay > 25;"],
    ["UNION", "JOIN", "MERGE", "ADD"], 0,
    "UNION combines results and removes duplicates.",
    ["It starts with U.", "A five letter word."]),
  ty(s(7), 8, "Type the keyword that undoes the changes of a transaction.", ["BEGIN;", "DELETE FROM emp;", "____;"],
    ["ROLLBACK", "rollback"],
    "ROLLBACK undoes everything since BEGIN.",
    ["Eight letters.", "It starts with R."],
    "Type the missing word"),
  dr(s(7), 9, "Put the lines in order to find departments with a total above 50.",
    ["SELECT dept, SUM(pay) AS total", "FROM emp", "GROUP BY dept", "HAVING SUM(pay) > 50", "ORDER BY total DESC;"],
    "SELECT, FROM, GROUP BY, HAVING, ORDER BY.",
    ["HAVING follows GROUP BY.", "ORDER BY is last."]),
  gr(s(7), 10, "Tap every valid statement.",
    [
      ["SELECT dept, SUM(pay) FROM emp GROUP BY dept HAVING SUM(pay) > 50;", true],
      ["SELECT name, ROW_NUMBER() OVER (ORDER BY pay) FROM emp;", true],
      ["SELECT name FROM emp UNION SELECT name, pay FROM emp;", false],
      ["CREATE VIEW v AS SELECT name FROM emp;", true],
      ["SELECT name FROM emp HAVING pay > 5 GROUP BY name;", false],
      ["COMMIT BEGIN;", false],
    ],
    "UNION needs the same number of columns, GROUP BY must come before HAVING and BEGIN must come before COMMIT.",
    ["Check column counts.", "Check the order of the keywords."]),
];

module.exports = { lessons, puzzles };
