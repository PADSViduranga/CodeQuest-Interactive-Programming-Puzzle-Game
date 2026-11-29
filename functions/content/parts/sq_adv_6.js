const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_adv_s${n}`;

const lessons = {
  [s(6)]: {
    title: "Transactions and Constraints",
    explanation:
      "A transaction groups statements so they all succeed together or not at all. BEGIN starts it, COMMIT makes the changes permanent and ROLLBACK undoes everything since BEGIN. Constraints protect data: UNIQUE stops repeated values, PRIMARY KEY is unique and not null, FOREIGN KEY forces a value to exist in another table, and CHECK rejects values that break a rule.",
    example: ["BEGIN;", "UPDATE accounts SET balance = balance - 50 WHERE id = 1;", "UPDATE accounts SET balance = balance + 50 WHERE id = 2;", "COMMIT;"],
    output: ["50 moves from account 1 to account 2, or nothing changes"],
    tip: "After COMMIT you cannot ROLLBACK.",
  },
};

const puzzles = [
  po(s(6), 1, "Table pets has 2 rows. What does the last query return?", ["BEGIN;", "INSERT INTO pets VALUES (3, 'Bo', 2);", "ROLLBACK;", "SELECT COUNT(*) FROM pets;"],
    ["2", "3", "0", "An error"], 0,
    "ROLLBACK undoes the insert, so the table is back to 2 rows.",
    ["ROLLBACK undoes changes.", "The insert was never kept."]),
  po(s(6), 2, "Table pets has 2 rows. What does the last query return?", ["BEGIN;", "INSERT INTO pets VALUES (3, 'Bo', 2);", "COMMIT;", "SELECT COUNT(*) FROM pets;"],
    ["2", "3", "0", "An error"], 1,
    "COMMIT makes the insert permanent, so there are 3 rows.",
    ["COMMIT keeps the changes.", "2 + 1."]),
  po(s(6), 3, "Column email is UNIQUE and already contains a@x.com. What happens?", ["INSERT INTO users (email) VALUES ('a@x.com');"],
    ["A second row is added", "An error because the value already exists", "The old row is replaced", "The table is deleted"], 1,
    "UNIQUE rejects a value that already exists in the column.",
    ["UNIQUE means no repeats.", "The email is already stored."]),
  po(s(6), 4, "books.author_id is a FOREIGN KEY to authors.id, with enforcement on. No author has id 99. What happens?", ["INSERT INTO books (title, author_id) VALUES ('Moon', 99);"],
    ["The row is added", "An error because author 99 does not exist", "author_id becomes NULL", "A new author 99 is created"], 1,
    "A foreign key requires the value to exist in the other table.",
    ["The link must point to a real row.", "Is there an author 99?"]),
  po(s(6), 5, "Column age has CHECK (age >= 0). What happens?", ["INSERT INTO pets (name, age) VALUES ('Bo', -1);"],
    ["The row is added", "An error because -1 breaks the CHECK rule", "age becomes 0", "age becomes 1"], 1,
    "CHECK rejects any value that breaks its rule.",
    ["Is -1 at least 0?", "CHECK enforces the rule."]),
  fb(s(6), 6, "Fill the blank to make the changes permanent.", ["BEGIN;", "UPDATE pets SET age = 4 WHERE id = 1;", "____;"],
    ["COMMIT", "SAVE", "END", "APPLY"], 0,
    "COMMIT makes the changes of a transaction permanent.",
    ["It confirms the changes.", "A six letter word."]),
  fb(s(6), 7, "Fill the blank to undo the changes.", ["BEGIN;", "DELETE FROM pets;", "____;"],
    ["ROLLBACK", "UNDO", "CANCEL", "REVERT"], 0,
    "ROLLBACK undoes all changes since BEGIN.",
    ["It rolls back.", "An eight letter word."]),
  ty(s(6), 8, "Type the constraint keyword that stops a column from having repeated values.", ["email TEXT ____"],
    ["UNIQUE", "unique"],
    "UNIQUE means every value in the column must be different.",
    ["Six letters.", "It starts with U."],
    "Type the missing word"),
  dr(s(6), 9, "Put the lines in order to move 50 from account 1 to account 2.",
    ["BEGIN;", "UPDATE accounts SET balance = balance - 50 WHERE id = 1;", "UPDATE accounts SET balance = balance + 50 WHERE id = 2;", "COMMIT;"],
    "BEGIN, the two updates, then COMMIT.",
    ["BEGIN starts it.", "COMMIT ends it."]),
  gr(s(6), 10, "Tap every statement that is true.",
    [
      ["A transaction makes statements succeed together or not at all", true],
      ["COMMIT saves the changes", true],
      ["ROLLBACK undoes uncommitted changes", true],
      ["After COMMIT you can still ROLLBACK", false],
      ["PRIMARY KEY values may repeat", false],
      ["A CHECK constraint rejects values that break its rule", true],
    ],
    "COMMIT is final, and PRIMARY KEY values must be unique.",
    ["COMMIT cannot be undone.", "A primary key is unique."]),
];

module.exports = { lessons, puzzles };
