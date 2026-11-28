# Student Task Planner — Backend

> **Air University · Full Stack Development Lab 12**
> Node.js + Express REST API with in-memory storage.

---

## 1. Overview

The backend exposes a JSON REST API consumed by the React/Vite frontend.
Tasks are stored in a plain JavaScript array — no database, no file I/O.
All data resets every time the Node.js process restarts.

---

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js v5 | HTTP server and routing |
| cors | Cross-Origin Resource Sharing |
| dotenv | Environment variable loading |
| nodemon *(dev)* | Auto-restart on file changes |

---

## 3. Folder Structure

```
backend/
├── server.js                  # App entry point
├── routes/
│   └── taskRoutes.js          # Maps HTTP methods + paths to controllers
├── controllers/
│   └── taskController.js      # Business logic, validation, response formatting
├── data/
│   └── tasks.js               # In-memory task array (35 demonstration records)
├── middleware/
│   └── errorMiddleware.js     # 404 and global error handlers
├── .env                       # PORT=5000
└── package.json
```

### Purpose of each folder

| Folder / File | Responsibility |
|---|---|
| `server.js` | Creates the Express app; registers CORS, JSON parser, routes and error middleware; starts the HTTP server. |
| `routes/` | Declares API endpoint definitions only — no logic, no data access. Static routes (`/stats`, `/upcoming`) are registered before the dynamic `/:id` route to prevent misrouting. |
| `controllers/` | Handles requests: validates input, reads/mutates the in-memory array, sends a JSON response, delegates unexpected errors via `next(err)`. |
| `data/` | Owns the shared in-memory array. All 35 sample tasks live here. Dates are generated dynamically relative to today using `dateOffset(n)`. |
| `middleware/` | Centralized `notFound` (404) and `errorHandler` (5xx / 4xx) handlers for consistent error responses, including malformed JSON detection. |

---

## 4. Task Data Model

```json
{
  "id":          1,
  "title":       "Implement Deadlock Detection Algorithm",
  "subject":     "Operating Systems",
  "description": "Implement Banker's Algorithm …",
  "priority":    "High",
  "dueDate":     "2026-11-18",
  "status":      "Pending",
  "createdAt":   "2026-11-03T09:00:00.000Z",
  "updatedAt":   "2026-11-03T09:00:00.000Z"
}
```

**Allowed values**

| Field | Allowed values |
|---|---|
| `priority` | `Low` · `Medium` · `High` |
| `status` | `Pending` · `In Progress` · `Completed` |
| `dueDate` | `YYYY-MM-DD` string (HTML date-input compatible, validated for real calendar dates) |
| `createdAt` / `updatedAt` | ISO-8601 string from `new Date().toISOString()` |

---

## 5. In-Memory Storage

Tasks are stored in a plain JavaScript array exported from `data/tasks.js`.
The controller imports the same module reference, so array mutations
(`push`, `splice`, index assignment) are immediately visible everywhere.

**Important**: Data is **not persisted**. The server resets to 35 demonstration
records on every restart.

---

## 6. Available API Endpoints

Base URL: `http://localhost:5000`

### Root

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/` | Health check — confirms the API is running |

### Task CRUD

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/tasks` | List tasks (supports search, filter, sort) |
| `GET` | `/api/tasks/:id` | Get a single task by ID |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update an existing task (partial update supported) |
| `DELETE` | `/api/tasks/:id` | Delete a task |

### Statistics and Discovery

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/tasks/stats` | Live dashboard statistics |
| `GET` | `/api/tasks/upcoming` | Upcoming incomplete tasks sorted by nearest due date |

---

## 7. Query Parameters — GET /api/tasks

All parameters are optional and may be combined freely.

### Search

| Parameter | Description | Example |
|---|---|---|
| `search` | Case-insensitive partial match on title, subject or description | `?search=react` |

### Filters

| Parameter | Allowed values | Example |
|---|---|---|
| `status` | `Pending` · `In Progress` · `Completed` | `?status=Pending` |
| `priority` | `Low` · `Medium` · `High` | `?priority=High` |
| `subject` | Any subject string (case-insensitive exact match) | `?subject=Operating%20Systems` |

An unknown `status` or `priority` value returns an empty array (`[]`) rather than an error.

### Sorting

| Parameter | Allowed values | Default |
|---|---|---|
| `sortBy` | `dueDate` · `createdAt` · `priority` · `title` | none (original insertion order) |
| `order` | `asc` · `desc` | `asc` |

Priority sort uses the logical order: Low → Medium → High (ascending).

An invalid `sortBy` or `order` value returns HTTP 400.

### Combined example

```
GET /api/tasks?status=Pending&priority=High&subject=Operating%20Systems&sortBy=dueDate&order=asc
```

---

## 8. Query Parameters — GET /api/tasks/upcoming

| Parameter | Description | Default | Maximum |
|---|---|---|---|
| `limit` | Maximum records to return | `10` | `100` |

A non-integer or non-positive limit returns HTTP 400.

---

## 9. Request and Response Examples

### GET /api/tasks — success

```json
{
  "success": true,
  "data": [ { "id": 1, "title": "...", ... }, ... ]
}
```

### POST /api/tasks — request body

```json
{
  "title":       "My Task",
  "subject":     "Full Stack Development",
  "description": "Optional description",
  "priority":    "High",
  "dueDate":     "2026-12-15",
  "status":      "Pending"
}
```

Required fields: `title`, `subject`, `priority`, `dueDate`.
`status` defaults to `"Pending"`. `description` defaults to `""`.
Supplying `id`, `createdAt` or `updatedAt` in the body is ignored.

### POST /api/tasks — success response

```json
{
  "success": true,
  "data": { "id": 36, "title": "My Task", ... }
}
```

### DELETE /api/tasks/:id — success response

```json
{
  "success": true,
  "message": "Task deleted successfully",
  "data": { "id": 36, ... }
}
```

### GET /api/tasks/stats — response

```json
{
  "success": true,
  "data": {
    "totalTasks": 35,
    "completedTasks": 10,
    "pendingTasks": 15,
    "inProgressTasks": 10,
    "overdueTasks": 6,
    "dueTodayTasks": 2,
    "upcomingTasks": 17,
    "priorityDistribution": { "high": 14, "medium": 14, "low": 7 },
    "subjectDistribution": [
      { "subject": "Full Stack Development", "count": 6 },
      { "subject": "Operating Systems",      "count": 5 }
    ]
  }
}
```

### Error response

```json
{ "success": false, "message": "Human-readable error message" }
```

---

## 10. HTTP Status Codes

| Code | Meaning |
|---|---|
| `200` | Successful GET, PUT or DELETE |
| `201` | Successful POST (task created) |
| `400` | Invalid request (bad field, bad ID, bad query param, malformed JSON) |
| `404` | Task or route not found |
| `500` | Unexpected server error |

---

## 11. Validation Rules

| Field | Rule |
|---|---|
| `title` | Required, non-empty string after trimming |
| `subject` | Required, non-empty string after trimming |
| `priority` | Must be exactly `Low`, `Medium` or `High` |
| `status` | Must be exactly `Pending`, `In Progress` or `Completed` (defaults to `Pending` on create) |
| `dueDate` | Required, must match `YYYY-MM-DD` and be a real calendar date (e.g. `2026-02-30` is rejected) |
| `description` | Optional, defaults to `""`, trimmed |
| `id` | Auto-assigned; cannot be supplied by client |
| `createdAt` | Auto-assigned on create; immutable |
| `updatedAt` | Auto-assigned on create; refreshed on every update |

---

## 12. Installation

```bash
cd backend
npm install
```

---

## 13. Running the Backend

```bash
# Development (auto-restart on file changes)
npm run dev

# Production / simple run
npm start
```

Server starts on **http://localhost:5000** (configure via `PORT` in `.env`).

---

## 14. Important Limitations

- **No persistence** — data resets to 35 demonstration records on every restart.
- **No authentication** — the API is open; suitable only for lab demonstration.
- **Single-process** — in-memory array is not shared across Node.js processes.
- **No pagination** — `GET /api/tasks` returns all matching records.
- **Integer IDs** — the controller assigns `max(existing ids) + 1` to new tasks.

---

## 15. Subjects in Demonstration Data

1. Operating Systems (5 tasks)
2. Full Stack Development (6 tasks)
3. Artificial Intelligence (5 tasks)
4. Database Systems (5 tasks)
5. Software Engineering (4 tasks)
6. Computer Networks (4 tasks)
7. Data Structures (4 tasks)
8. Mathematics (2 tasks)
