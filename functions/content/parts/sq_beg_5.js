const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_beg_s${n}`;

const lessons = {
  [s(5)]: {
    title: "INSERT, UPDATE, DELETE",
    explanation:
      "INSERT INTO adds a new row: INSERT INTO pets (id, name, age) VALUES (3, 'Bo', 2). UPDATE changes values in existing rows with SET. DELETE FROM removes rows. Always add WHERE to UPDATE and DELETE, otherwise every row is changed or removed.",
    example: ["INSERT INTO pets (id, name, age) VALUES (3, 'Bo', 2);", "UPDATE pets SET age = 4 WHERE name = 'Rex';", "DELETE FROM pets WHERE name = 'Mia';"],
    output: ["a row added", "Rex is now 4", "Mia removed"],
    tip: "No WHERE means every row is affected.",
  },
};

const puzzles = [
  po(s(5), 1, "Table pets has 2 rows. After these statements, what does the last query return?", ["INSERT INTO pets (id, name, age) VALUES (3, 'Bo', 2);", "SELECT COUNT(*) FROM pets;"],
    ["2", "3", "1", "An error"], 1,
    "The insert adds one row, so there are now 3.",
    ["INSERT adds a row.", "2 + 1."]),
  po(s(5), 2, "Table pets has (Rex, 3) and (Mia, 5) as name and age. What does the last query return?", ["UPDATE pets SET age = 4 WHERE name = 'Rex';", "SELECT age FROM pets WHERE name = 'Rex';"],
    ["3", "4", "5", "Rex"], 1,
    "The update changes Rex age from 3 to 4.",
    ["Only the Rex row changes.", "SET gives the new value."]),
  po(s(5), 3, "Table pets has (Rex, 3) and (Mia, 5). What does the last query return?", ["DELETE FROM pets WHERE name = 'Mia';", "SELECT COUNT(*) FROM pets;"],
    ["0", "1", "2", "An error"], 1,
    "Mia is removed, leaving one row.",
    ["DELETE removes the matching row.", "2 - 1."]),
  po(s(5), 4, "Table pets has (Rex, 3) and (Mia, 5). What does the last query return, in the stored order?", ["UPDATE pets SET age = age + 1;", "SELECT age FROM pets;"],
    ["3, 5", "4, 6", "4, 5", "1, 1"], 1,
    "There is no WHERE, so every row gets 1 added: 4 and 6.",
    ["No WHERE affects every row.", "Add 1 to each age."]),
  po(s(5), 5, "Table pets has 2 rows. What does the last query return?", ["DELETE FROM pets;", "SELECT COUNT(*) FROM pets;"],
    ["0", "1", "2", "An error"], 0,
    "DELETE with no WHERE removes every row, so the count is 0.",
    ["There is no WHERE.", "Every row is removed."]),
  fb(s(5), 6, "Fill the blank to add a new row.", ["INSERT ____ pets (id, name) VALUES (1, 'Rex');"],
    ["INTO", "IN", "TO", "ADD"], 0,
    "The syntax is INSERT INTO.",
    ["INSERT is followed by INTO.", "A four letter word."]),
  fb(s(5), 7, "Fill the blank so the age is changed.", ["UPDATE pets ____ age = 6 WHERE id = 1;"],
    ["SET", "TO", "CHANGE", "PUT"], 0,
    "UPDATE uses SET to give the new value.",
    ["It sets a value.", "A three letter word."]),
  ty(s(5), 8, "Type the keyword that removes rows.", ["____ FROM pets WHERE id = 1;"],
    ["DELETE", "delete"],
    "DELETE FROM removes the matching rows.",
    ["It is a six letter word.", "It starts with D."],
    "Type the missing word"),
  dr(s(5), 9, "Put the lines in order to change Rex age and check it.",
    ["UPDATE pets", "SET age = 4", "WHERE name = 'Rex';", "SELECT age FROM pets WHERE name = 'Rex';"],
    "UPDATE, SET, WHERE, then the SELECT to check.",
    ["WHERE ends the update.", "The check is last."]),
  gr(s(5), 10, "Tap every statement that changes the data in a table.",
    [
      ["INSERT INTO pets VALUES (3, 'Bo', 2);", true],
      ["SELECT * FROM pets;", false],
      ["UPDATE pets SET age = 9;", true],
      ["DELETE FROM pets WHERE id = 1;", true],
      ["SELECT COUNT(*) FROM pets;", false],
      ["SELECT name FROM pets ORDER BY name;", false],
    ],
    "SELECT only reads data. INSERT, UPDATE and DELETE change it.",
    ["Which statements only read?", "Which add, change or remove?"]),
];

module.exports = { lessons, puzzles };
