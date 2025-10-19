const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Basic health
app.get("/", (req, res) => res.json({ ok: true, message: "University Task Organizer API" }));

// Get all tasks
app.get("/tasks", (req, res) => {
  const tasks = db.prepare("SELECT * FROM tasks ORDER BY due_date IS NULL, due_date ASC").all();
  res.json(tasks);
});

// Create task
app.post("/tasks", (req, res) => {
  const { title, description, due_date, status, assignee, order_index } = req.body;
  const stmt = db.prepare(`INSERT INTO tasks (title, description, due_date, status, assignee, order_index)
    VALUES (?, ?, ?, ?, ?, ?)`); 
  const info = stmt.run(title, description || "", due_date || null, status || "todo", assignee || null, order_index || 0);
  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(info.lastInsertRowid);
  res.status(201).json(task);
});

// Update task
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, due_date, status, assignee, order_index } = req.body;
  const stmt = db.prepare(`UPDATE tasks SET title=?, description=?, due_date=?, status=?, assignee=?, order_index=? WHERE id=?`);
  stmt.run(title, description || "", due_date || null, status || "todo", assignee || null, order_index || 0, id);
  const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
  if (!task) return res.status(404).json({ error: "Not found" });
  res.json(task);
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const stmt = db.prepare("DELETE FROM tasks WHERE id = ?");
  const info = stmt.run(id);
  if (info.changes === 0) return res.status(404).json({ error: "Not found" });
  res.json({ ok: true });
});

// Reorder tasks (bulk update order_index)
app.post("/tasks/reorder", (req, res) => {
  const { orders } = req.body; // [{id, order_index}]
  const stmt = db.prepare("UPDATE tasks SET order_index = ? WHERE id = ?");
  const trans = db.transaction((list) => {
    for (const item of list) {
      stmt.run(item.order_index, item.id);
    }
  });
  trans(orders);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("Server running on port", PORT));
