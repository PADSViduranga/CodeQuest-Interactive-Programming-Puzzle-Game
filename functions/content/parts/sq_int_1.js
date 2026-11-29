const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_int_s${n}`;

const lessons = {
  [s(1)]: {
    title: "GROUP BY",
    explanation:
      "GROUP BY puts rows with the same value into a group and gives one result row per group. It is used with aggregate functions such as COUNT, SUM, MAX and MIN. Every column in SELECT must either be in the GROUP BY or be inside an aggregate. COUNT(DISTINCT col) counts the different values of a column.",
    example: ["-- orders: (Ann, 10) (Bob, 20) (Ann, 30)", "SELECT customer, SUM(amount)", "FROM orders", "GROUP BY customer;"],
    output: ["Ann 40", "Bob 20"],
    tip: "GROUP BY gives one row per different value.",
  },
};

const puzzles = [
  po(s(1), 1, "Table orders (id, customer, amount) has rows (1, Ann, 10), (2, Bob, 20), (3, Ann, 30), (4, Cy, 20), (5, Bob, 40). What does this return?", ["SELECT customer, COUNT(*) FROM orders", "GROUP BY customer ORDER BY customer;"],
    ["Ann 2, Bob 2, Cy 1", "Ann 1, Bob 1, Cy 1", "Ann 3, Bob 3, Cy 3", "5"], 0,
    "Ann and Bob each have 2 orders and Cy has 1.",
    ["Count the rows in each group.", "Ann has ids 1 and 3."]),
  po(s(1), 2, "Same orders table. What does this return?", ["SELECT customer, SUM(amount) FROM orders", "GROUP BY customer ORDER BY customer;"],
    ["Ann 40, Bob 60, Cy 20", "Ann 10, Bob 20, Cy 20", "Ann 30, Bob 40, Cy 20", "Ann 40, Bob 20, Cy 60"], 0,
    "Ann has 10 + 30 = 40, Bob has 20 + 40 = 60 and Cy has 20.",
    ["Add the amounts in each group.", "Bob has 20 and 40."]),
  po(s(1), 3, "Same orders table. What does this return?", ["SELECT COUNT(DISTINCT customer) FROM orders;"],
    ["3", "5", "2", "1"], 0,
    "There are three different customers: Ann, Bob and Cy.",
    ["DISTINCT counts each name once.", "How many different names?"]),
  po(s(1), 4, "Same orders table. What does this return?", ["SELECT customer, MAX(amount) FROM orders", "GROUP BY customer ORDER BY customer;"],
    ["Ann 30, Bob 40, Cy 20", "Ann 10, Bob 20, Cy 20", "Ann 40, Bob 60, Cy 20", "Ann 30, Bob 20, Cy 20"], 0,
    "MAX picks the biggest amount in each group: Ann 30, Bob 40, Cy 20.",
    ["Look at each customer separately.", "Pick the biggest in each group."]),
  po(s(1), 5, "Same orders table. What does this return?", ["SELECT customer FROM orders", "GROUP BY customer", "ORDER BY SUM(amount) DESC LIMIT 1;"],
    ["Ann", "Bob", "Cy", "Bob and Ann"], 1,
    "Bob has the biggest total (60), so he comes first when sorted from the biggest.",
    ["Work out each total first.", "Totals: Ann 40, Bob 60, Cy 20."]),
  fb(s(1), 6, "Fill the blank to make one row per customer.", ["SELECT customer, COUNT(*) FROM orders GROUP ____ customer;"],
    ["BY", "ON", "IN", "WITH"], 0,
    "The clause is GROUP BY.",
    ["It is two words.", "A two letter word."]),
  fb(s(1), 7, "Fill the blank so the query adds up each customer total.", ["SELECT customer, ____(amount) FROM orders GROUP BY customer;"],
    ["SUM", "COUNT", "MAX", "AVG"], 0,
    "SUM adds up the values in each group.",
    ["You want a total.", "A three letter word."]),
  ty(s(1), 8, "Type the two words that make one result row per group.", ["SELECT customer, COUNT(*) FROM orders ____ customer;"],
    ["GROUP BY", "group by"],
    "GROUP BY makes one row per different value.",
    ["The second word is BY.", "The first word is GROUP."],
    "Type the missing words"),
  dr(s(1), 9, "Put the lines in order to total the orders per customer.",
    ["SELECT customer, SUM(amount)", "FROM orders", "GROUP BY customer", "ORDER BY customer;"],
    "SELECT, FROM, GROUP BY, then ORDER BY.",
    ["GROUP BY comes after FROM.", "ORDER BY is last."]),
  gr(s(1), 10, "Tap every valid query.",
    [
      ["SELECT customer, COUNT(*) FROM orders GROUP BY customer;", true],
      ["SELECT customer COUNT(*) FROM orders GROUP BY customer;", false],
      ["SELECT customer, SUM(amount) FROM orders GROUP BY customer;", true],
      ["GROUP BY customer SELECT customer FROM orders;", false],
      ["SELECT customer FROM orders GROUP BY customer ORDER BY customer;", true],
      ["SELECT customer FROM orders GROUP customer;", false],
    ],
    "A comma is needed between columns, GROUP BY comes after FROM, and the words must be GROUP BY.",
    ["Check the commas.", "Check the order and the words."]),
];

module.exports = { lessons, puzzles };
