// helper to insert sample tasks
const db = require("./db");
const { v4: uuidv4 } = require("uuid");

const insert = db.prepare(`INSERT INTO tasks (id, title, description, due_date, status, assignee, order_index)
  VALUES (?, ?, ?, ?, ?, ?, ?)`);

function seed() {
  const tasks = [
    { title: "Math assignment 1", due_date: "2025-10-20", status: "todo", assignee: "Alice", order_index: 1 },
    { title: "Physics lab report", due_date: "2025-10-22", status: "in-progress", assignee: "Bob", order_index: 2 },
    { title: "Group meeting", due_date: null, status: "todo", assignee: "Team", order_index: 3 }
  ];
  for (const t of tasks) {
    insert.run(uuidv4(), t.title, t.title + " details", t.due_date, t.status, t.assignee, t.order_index);
  }
  console.log("Seeded sample tasks.");
}

seed();
