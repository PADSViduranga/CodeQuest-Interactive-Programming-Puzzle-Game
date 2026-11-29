const { po, fb, ty, dr, gr } = require('../helpers');
const s = (n) => `sq_adv_s${n}`;

const lessons = {
  [s(1)]: {
    title: "Multi-table Joins",
    explanation:
      "A query can join more than two tables by adding another JOIN with its own ON. A linking table (such as enrollments) connects two tables in a many to many relationship. Give tables short aliases with AS. A self join joins a table to itself, using two different aliases, for example to match each employee with their boss. LEFT JOIN with IS NULL finds rows with no link.",
    example: ["SELECT s.name, c.title", "FROM students s", "JOIN enrollments e ON s.id = e.student_id", "JOIN courses c ON c.id = e.course_id;"],
    output: ["each student with each course they take"],
    tip: "Every JOIN needs its own ON condition.",
  },
};

const puzzles = [
  po(s(1), 1, "students (id, name): (1, Ann), (2, Bob), (3, Cy). courses (id, title): (1, Math), (2, Art). enrollments (student_id, course_id): (1, 1), (1, 2), (2, 1). What does this return?", ["SELECT name, title FROM students s", "JOIN enrollments e ON s.id = e.student_id", "JOIN courses c ON c.id = e.course_id", "ORDER BY name, title;"],
    ["Ann Art, Ann Math, Bob Math", "Ann Math, Bob Math", "Ann Art, Ann Math, Bob Math, Cy NULL", "Ann Math, Ann Art, Bob Math"], 0,
    "Each enrollment links a student to a course. Cy has none, so Cy is dropped.",
    ["Follow each enrollment row.", "Sort by name then title."]),
  po(s(1), 2, "Same tables. What does this return?", ["SELECT COUNT(*) FROM students s", "JOIN enrollments e ON s.id = e.student_id", "JOIN courses c ON c.id = e.course_id;"],
    ["2", "3", "4", "6"], 1,
    "There are three enrollment rows and each matches one student and one course.",
    ["Count the enrollment rows.", "Each row matches both tables."]),
  po(s(1), 3, "Same tables. What does this return?", ["SELECT title, COUNT(*) FROM courses c", "JOIN enrollments e ON c.id = e.course_id", "GROUP BY title ORDER BY title;"],
    ["Art 1, Math 2", "Art 2, Math 1", "Art 1, Math 1", "Math 3"], 0,
    "Math has two enrollments (Ann and Bob) and Art has one (Ann).",
    ["Count enrollments per course.", "Math has course_id 1."]),
  po(s(1), 4, "Same tables. What does this return?", ["SELECT name FROM students s", "LEFT JOIN enrollments e ON s.id = e.student_id", "WHERE e.student_id IS NULL;"],
    ["Ann", "Bob", "Cy", "No rows"], 2,
    "Cy has no enrollment, so the right side is NULL for her row.",
    ["Who has no enrollment?", "LEFT JOIN keeps unmatched rows."]),
  po(s(1), 5, "employees (id, name, boss_id): (1, Ann, NULL), (2, Bob, 1), (3, Cy, 1). What does this return?", ["SELECT e.name, b.name FROM employees e", "JOIN employees b ON e.boss_id = b.id", "ORDER BY e.name;"],
    ["Bob Ann, Cy Ann", "Ann NULL, Bob Ann, Cy Ann", "Ann Bob, Ann Cy", "Bob Ann"], 0,
    "A self join matches each employee with their boss. Ann has no boss, so she is dropped.",
    ["boss_id 1 points to Ann.", "NULL never matches."]),
  fb(s(1), 6, "Fill the blank to link enrollments to courses.", ["JOIN courses c ____ c.id = e.course_id"],
    ["ON", "IN", "BY", "AT"], 0,
    "ON gives the matching condition.",
    ["It states the link.", "A two letter word."]),
  fb(s(1), 7, "Fill the blank to add a third table to the query.", ["FROM students s", "JOIN enrollments e ON s.id = e.student_id", "____ courses c ON c.id = e.course_id"],
    ["JOIN", "ADD", "MERGE", "WITH"], 0,
    "Each extra table is added with another JOIN.",
    ["The same word as the line above.", "A four letter word."]),
  ty(s(1), 8, "Type the keyword that gives a table a short name.", ["FROM students ____ s"],
    ["AS", "as"],
    "AS creates an alias for a table or a column.",
    ["Two letters.", "It starts with A."],
    "Type the missing word"),
  dr(s(1), 9, "Put the lines in order to list each student with their courses.",
    ["SELECT s.name, c.title", "FROM students s", "JOIN enrollments e ON s.id = e.student_id", "JOIN courses c ON c.id = e.course_id;"],
    "SELECT, FROM, then the joins in order of how the tables connect.",
    ["The linking table comes before courses.", "SELECT is first."]),
  gr(s(1), 10, "Tap every statement that is true.",
    [
      ["A query can join more than two tables", true],
      ["A self join joins a table to itself", true],
      ["A self join needs two different aliases", true],
      ["Each JOIN needs its own ON", true],
      ["A table can only be joined once per query", false],
      ["A self join needs two different tables", false],
    ],
    "A table can be joined many times, and a self join uses one table with two aliases.",
    ["Think about aliases.", "A self join uses one table."]),
];

module.exports = { lessons, puzzles };
