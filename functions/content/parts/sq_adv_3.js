const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_adv_s${n}`;

const lessons = {
  [s(3)]: {
    title: "Window Functions",
    explanation:
      "A window function calculates across related rows but keeps every row, unlike GROUP BY which collapses them. OVER defines the window. ROW_NUMBER() numbers rows, RANK() ranks them (ties share a rank and leave a gap after), and SUM() OVER (ORDER BY ...) gives a running total. PARTITION BY splits the rows into separate groups for the window, so numbering restarts in each group.",
    example: ["SELECT rep,", "  ROW_NUMBER() OVER (ORDER BY amount DESC) AS rn", "FROM sales;"],
    output: ["each rep with a number, biggest amount first"],
    tip: "OVER () with nothing inside means the whole table is one window.",
  },
};

const puzzles = [
  po(s(3), 1, "sales (rep, amount): (Ann, 10), (Bob, 30), (Cy, 20). What does this return?", ["SELECT rep, ROW_NUMBER() OVER (ORDER BY amount DESC) AS rn", "FROM sales ORDER BY rn;"],
    ["Bob 1, Cy 2, Ann 3", "Ann 1, Cy 2, Bob 3", "Bob 1, Ann 2, Cy 3", "Ann 1, Bob 2, Cy 3"], 0,
    "Sorted by amount from the biggest: Bob 30, Cy 20, Ann 10, numbered 1 to 3.",
    ["DESC puts the biggest first.", "Number in that order."]),
  po(s(3), 2, "Same sales table. What does this return?", ["SELECT rep, SUM(amount) OVER () AS total", "FROM sales WHERE rep = 'Ann';"],
    ["Ann 10", "Ann 60", "Ann 30", "Ann 20"], 1,
    "Window functions run before the final filter shows the row, and the window is the whole table, which totals 60.",
    ["OVER () is the whole table.", "10 + 30 + 20."]),
  po(s(3), 3, "Same sales table. Cy has amount 20. What running total does Cy get?", ["SELECT rep, SUM(amount) OVER (ORDER BY amount) AS running", "FROM sales;"],
    ["20", "30", "60", "10"], 1,
    "Sorted by amount: Ann 10, Cy 20, Bob 30. Cy running total is 10 + 20 = 30.",
    ["A running total adds the rows so far.", "Ann comes before Cy."]),
  po(s(3), 4, "scores (name, pts): (Ann, 10), (Bob, 20), (Cy, 20), (Di, 5). What rank does Ann get?", ["SELECT name, RANK() OVER (ORDER BY pts DESC) AS r", "FROM scores;"],
    ["2", "3", "4", "1"], 1,
    "Bob and Cy tie at rank 1, so the next rank skips to 3, which is Ann.",
    ["RANK leaves a gap after ties.", "Two people are ahead of Ann."]),
  po(s(3), 5, "emp (name, dept, pay): (Ann, A, 10), (Bob, A, 30), (Cy, B, 20). What number does Cy get?", ["SELECT name,", "  ROW_NUMBER() OVER (PARTITION BY dept ORDER BY pay DESC) AS n", "FROM emp;"],
    ["1", "2", "3", "NULL"], 0,
    "PARTITION BY restarts the numbering in each department, and Cy is the only one in B.",
    ["Numbering restarts per department.", "Cy is alone in department B."]),
  fb(s(3), 6, "Fill the blank so the window is defined.", ["SELECT rep, ROW_NUMBER() ____ (ORDER BY amount) FROM sales;"],
    ["OVER", "WITH", "BY", "IN"], 0,
    "OVER defines the window for a window function.",
    ["A four letter word.", "It starts with O."]),
  fb(s(3), 7, "Fill the blank so numbering restarts for each department.", ["ROW_NUMBER() OVER (____ BY dept ORDER BY pay)"],
    ["PARTITION", "GROUP", "SPLIT", "DIVIDE"], 0,
    "PARTITION BY splits rows into separate windows.",
    ["It splits the rows.", "It starts with PART."]),
  ty(s(3), 8, "Type the keyword that defines a window.", ["SUM(amount) ____ (ORDER BY amount)"],
    ["OVER", "over"],
    "OVER turns an aggregate into a window function.",
    ["Four letters.", "It starts with O."],
    "Type the missing word"),
  dr(s(3), 9, "Put the lines in order to number reps from the biggest amount.",
    ["SELECT rep,", "  ROW_NUMBER() OVER (ORDER BY amount DESC) AS rn", "FROM sales", "ORDER BY rn;"],
    "SELECT with the window function, then FROM, then ORDER BY.",
    ["The window function is in SELECT.", "ORDER BY is last."]),
  gr(s(3), 10, "Tap every statement that is true.",
    [
      ["Window functions keep every row", true],
      ["GROUP BY collapses rows to one per group", true],
      ["OVER defines the window", true],
      ["PARTITION BY splits rows into groups for the window", true],
      ["RANK never leaves gaps after ties", false],
      ["ROW_NUMBER gives tied rows the same number", false],
    ],
    "RANK leaves a gap after ties, and ROW_NUMBER always gives unique numbers.",
    ["Which function repeats numbers?", "ROW_NUMBER is always unique."]),
];

module.exports = { lessons, puzzles };
