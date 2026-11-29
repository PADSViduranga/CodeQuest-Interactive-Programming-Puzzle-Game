const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_adv_s${n}`;

const lessons = {
  [s(5)]: {
    title: "Views and Indexes",
    explanation:
      "A view is a saved query that acts like a table. It does not store its own copy of the data, so it always shows the current rows of the base table. CREATE VIEW name AS SELECT ... makes one and DROP VIEW removes only the view. An index is a sorted lookup structure on a column that makes searches faster, at the cost of extra space and slower inserts. CREATE INDEX idx ON pets (name) makes one.",
    example: ["CREATE VIEW old_pets AS", "SELECT name FROM pets WHERE age > 4;", "SELECT * FROM old_pets;", "CREATE INDEX idx_name ON pets (name);"],
    output: ["only the old pets"],
    tip: "Dropping a view never deletes the base table data.",
  },
};

const puzzles = [
  po(s(5), 1, "pets (name, age): (Rex, 3), (Mia, 5), (Bo, 2), (Max, 7). What does the last query return?", ["CREATE VIEW old_pets AS", "SELECT name FROM pets WHERE age > 4;", "SELECT COUNT(*) FROM old_pets;"],
    ["2", "3", "4", "0"], 0,
    "The view holds pets older than 4, which are Mia and Max.",
    ["Which pets are above 4?", "The view is a saved query."]),
  po(s(5), 2, "Same pets table and the old_pets view. What does the last query return?", ["INSERT INTO pets VALUES ('Zed', 9);", "SELECT COUNT(*) FROM old_pets;"],
    ["2", "3", "4", "1"], 1,
    "A view always runs on the current data, so Zed (9) now appears too.",
    ["A view is not a copy.", "Zed is older than 4."]),
  po(s(5), 3, "What is a view?", ["CREATE VIEW v AS SELECT name FROM pets;"],
    ["A saved query that acts like a table", "A copy of the data in a new file", "A backup of the database", "A kind of index"], 0,
    "A view stores a query, not its own data.",
    ["It saves the SELECT.", "No separate copy of the data."]),
  po(s(5), 4, "What is the main reason for adding an index?", ["CREATE INDEX idx_name ON pets (name);"],
    ["To make searches on name faster", "To make the table smaller", "To stop duplicate names", "To delete old rows"], 0,
    "An index speeds up lookups on the column, but takes extra space.",
    ["Think about searching.", "It works like a book index."]),
  po(s(5), 5, "What happens on the last line?", ["DROP VIEW old_pets;", "SELECT * FROM old_pets;"],
    ["All pets are returned", "An error because the view no longer exists", "An empty result", "The pets table is deleted"], 1,
    "DROP VIEW removes the view, so it cannot be queried. The pets table is untouched.",
    ["The view is gone.", "Only the view is dropped."]),
  fb(s(5), 6, "Fill the blank to create a saved query.", ["CREATE ____ old_pets AS SELECT name FROM pets WHERE age > 4;"],
    ["VIEW", "TABLE", "QUERY", "INDEX"], 0,
    "CREATE VIEW saves a query under a name.",
    ["A four letter word.", "It starts with V."]),
  fb(s(5), 7, "Fill the blank to speed up searches on name.", ["CREATE ____ idx_name ON pets (name);"],
    ["INDEX", "VIEW", "KEY", "SORT"], 0,
    "CREATE INDEX builds a lookup structure on a column.",
    ["It speeds up lookups.", "A five letter word."]),
  ty(s(5), 8, "Type the keyword for the structure that makes lookups faster.", ["CREATE ____ idx_name ON pets (name);"],
    ["INDEX", "index"],
    "An index speeds up searches.",
    ["Five letters.", "It starts with I."],
    "Type the missing word"),
  dr(s(5), 9, "Put the lines in order to create a view and read from it.",
    ["CREATE VIEW old_pets AS", "SELECT name FROM pets WHERE age > 4;", "SELECT * FROM old_pets;"],
    "Create the view first, then query it.",
    ["The view must exist first.", "Querying is last."]),
  gr(s(5), 10, "Tap every statement that is true.",
    [
      ["A view is a saved query", true],
      ["An index can make searches faster", true],
      ["A view always copies the data into a new table", false],
      ["DROP VIEW deletes the data in the base table", false],
      ["Indexes take extra space", true],
      ["Too many indexes can slow down INSERT", true],
    ],
    "A view does not copy data and dropping it never touches the base table.",
    ["A view is only a query.", "Indexes must be kept up to date."]),
];

module.exports = { lessons, puzzles };
