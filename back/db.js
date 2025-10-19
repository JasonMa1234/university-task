const Database = require("better-sqlite3");
const path = require("path");
const db = new Database(path.join(__dirname, "tasks.db"));

// Initialize table
const init = `
CREATE TABLE IF NOT EXISTS tasks (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  due_date TEXT,
  status TEXT,
  assignee TEXT,
  order_index INTEGER
);
`;

// Use UUIDs for ids via SQL function? We'll handle ids from Node code.
db.exec(init);

module.exports = db;
