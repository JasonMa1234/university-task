# University Task Organizer — Starter

A collaborative task organizer for students built with **React** (frontend) and **Node.js (Express)** backend using **SQLite**. Includes drag-and-drop scheduling using `react-beautiful-dnd`.

## Features
- Create, update, delete tasks
- Drag-and-drop between status columns (To Do, In Progress, Done)
- Lightweight SQLite DB shipped with the backend
- Simple API endpoints for task management

## Quickstart

### Backend
1. Open a terminal:
```bash
cd back
npm install
# optional: seed sample tasks
node init_sample.js
npm start
```
Backend runs by default on: `http://localhost:4000`

### Frontend
1. In another terminal:
```bash
cd gui
# initialize a Vite React project if desired (or use these files directly)
npm install
npm run dev
```
Frontend runs on `http://localhost:5173` by default.

## API Endpoints
- `GET /tasks` — list tasks
- `POST /tasks` — create task (body: { id, title, description, due_date, status, assignee, order_index })
- `PUT /tasks/:id` — update task
- `DELETE /tasks/:id` — delete task
- `POST /tasks/reorder` — bulk reorder tasks (body: { orders: [{id, order_index}] })

## Notes & Next Steps
- Add authentication for multiple users and permissions
- Add real-time collaboration with WebSockets (Socket.io)
- Add calendar view and notifications
- Add persistence for task order when dragging across columns

MIT License
