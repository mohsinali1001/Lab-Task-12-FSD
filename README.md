# Student Task Planner

> **Air University · Department of Computer Science**  
> **Course:** Full Stack Development (FSD) — Lab 12  
> **Application:** Academic Task & Assignment Management System  
> **Architecture:** Decoupled Full-Stack Web Application (React 19 + Express 5)

---

## 1. Project Overview

The **Student Task Planner** is a full-stack academic productivity web application designed specifically for university students to organize, track, and prioritize coursework, lab tasks, projects, and assignments. 

It provides an interactive, real-time dashboard with key completion metrics, server-side search and filtering across subjects and priorities, comprehensive task lifecycle management (CRUD), and an accessible feedback and notification system.

---

## 2. Problem Statement

University students take multiple demanding courses concurrently (e.g., Operating Systems, Full Stack Development, Artificial Intelligence, Database Systems). Traditional to-do apps lack academic context such as course/subject categorization, assignment priority rankings, and deadline-relative overdue tracking.

The **Student Task Planner** solves this by providing:
- Course-specific categorization and distribution.
- Real-time tracking of pending, in-progress, completed, due-today, and overdue academic tasks.
- Centralized filtering and multi-attribute sorting for deadline management.
- Zero-friction task creation and updating.

---

## 3. Main Features

- **Interactive Dashboard**:
  - Live metric cards (Total, Completed, Pending, In Progress, Overdue, Due Today).
  - Dynamic completion progress bar with percentage indicator.
  - Priority breakdown visualization (High, Medium, Low).
  - Subject distribution breakdown.
  - Nearest upcoming incomplete tasks list.
  - Recently added tasks feed.
- **Task Management (`/tasks`)**:
  - Server-side search across Title, Subject, and Description with 350ms debouncing.
  - Multi-attribute filtering (Status, Priority, Dynamic Subject).
  - Server-side sorting (Due Date, Creation Date, Priority, Title; Ascending/Descending).
  - One-click filter reset with active counter badge.
  - Visual overdue tags and due-today indicators.
- **Add Task (`/tasks/new`)**:
  - Form validation with academic subject autocomplete (`<datalist>`).
  - Loading feedback, duplicate submission prevention, and direct navigation.
- **Task Details & In-Place Editing (`/tasks/:id`)**:
  - Dedicated view showing full descriptions and ISO date formatting.
  - Prepopulated in-place editing form.
  - Safe deletion with a custom `ConfirmModal` dialog.
- **Toast Feedback System**:
  - Accessible, non-blocking toast notifications for all CRUD operations.

---

## 4. Technology Stack

### Frontend
- **React 19** — Functional components, React Hooks, and Virtual DOM.
- **Vite 8** — Next-generation frontend build tool and dev server.
- **Tailwind CSS v4** — Modern utility-first styling with custom design tokens.
- **React Router v7** — Client-side declarative routing.
- **Axios** — Promise-based HTTP client for API communication.
- **Lucide React** — Minimalist SVG icon set.

### Backend
- **Node.js** — JavaScript runtime environment.
- **Express.js v5** — Fast, unopinionated REST API framework.
- **CORS** — Cross-Origin Resource Sharing middleware.
- **Dotenv** — Environment variable management.
- **In-Memory JavaScript Array** — Volatile, zero-setup storage for laboratory demonstration.

---

## 5. Project Architecture

The project follows a clean, decoupled client-server architecture:

```
[ Browser / Client ]
      │
      ▼  (HTTP / JSON via Axios on port 5173)
[ Express REST API (port 5000) ]
      │
  ├── server.js               (Express initialization, CORS, global error handling)
  ├── routes/taskRoutes.js    (Route definitions & parameter mapping)
  ├── controllers/taskController.js (Validation, business logic, array mutations)
  └── data/tasks.js           (In-memory task collection with 35 realistic academic tasks)
```

- **Separation of Concerns**: The frontend has no direct access to data; all operations travel over HTTP JSON contracts.
- **In-Memory Data Store**: Tasks are stored in a JavaScript array in `backend/data/tasks.js`. Array mutations (`push`, `splice`, index assignment) persist while the Node process is running.
- **Dynamic Date Offset**: Sample tasks use relative date calculations (`dateOffset(n)`) so the demo always features an accurate spread of overdue, due-today, and upcoming tasks regardless of the calendar day.

---

## 6. Folder Structure

```
Student-Task-Planner/
├── backend/
│   ├── controllers/
│   │   └── taskController.js      # API request handlers and business logic
│   ├── data/
│   │   └── tasks.js               # 35 academic demo tasks with dynamic dates
│   ├── middleware/
│   │   └── errorMiddleware.js     # 404 notFound and 500 errorHandler
│   ├── routes/
│   │   └── taskRoutes.js          # REST endpoint declarations
│   ├── .env                       # Backend port configuration (PORT=5000)
│   ├── .env.example               # Template environment configuration
│   ├── package.json               # Backend dependencies and scripts
│   ├── README.md                  # Backend technical documentation
│   └── server.js                  # Entry point for Express application
│
├── frontend/
│   ├── docs/                      # Phase-specific documentation
│   │   ├── prompt-03-dashboard.md
│   │   └── prompt-04-task-management.md
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/            # Navbar, Sidebar, PageHeader, ConfirmModal
│   │   │   ├── dashboard/         # StatCard, ProgressOverview, Distributions
│   │   │   └── tasks/             # TaskCard, TaskList, TaskForm
│   │   ├── context/
│   │   │   ├── TaskContext.jsx    # Shared task state & operations
│   │   │   └── ToastContext.jsx   # Global toast notifications
│   │   ├── hooks/
│   │   │   └── useTasks.js        # Custom hook for TaskContext
│   │   ├── pages/
│   │   │   ├── AddTask.jsx        # Task creation page
│   │   │   ├── Dashboard.jsx      # Overview dashboard
│   │   │   ├── TaskDetails.jsx    # Task inspection & editing
│   │   │   └── Tasks.jsx          # Filterable all-tasks catalog
│   │   ├── services/
│   │   │   └── taskService.js     # Axios API service layer
│   │   ├── App.jsx                # Layout wrapper & route table
│   │   ├── index.css              # Tailwind CSS imports & global styles
│   │   └── main.jsx               # React DOM root & Context providers
│   ├── .env                       # Frontend API URL configuration
│   ├── .env.example               # Template environment configuration
│   ├── index.html                 # HTML document shell
│   ├── package.json               # Frontend dependencies and scripts
│   ├── README.md                  # Frontend technical documentation
│   └── vite.config.js             # Vite build & plugin configuration
│
├── docs/                          # Comprehensive Lab 12 Documentation
│   ├── lab-demonstration-guide.md # 14-step viva demo sequence & Q&A
│   └── final-testing-report.md    # Complete test results & verification
└── README.md                      # Project master documentation
```

---

## 7. Installation

### Prerequisites
- **Node.js** (v18.x or higher recommended)
- **npm** (v9.x or higher)

### Setup Backend
```bash
cd backend
npm install
```

### Setup Frontend
```bash
cd ../frontend
npm install
```

---

## 8. Running the Application

### 1. Start the Backend Server (Terminal 1)
```bash
cd backend
npm run dev
# Server will start on http://localhost:5000
```

### 2. Start the Frontend Development Server (Terminal 2)
```bash
cd frontend
npm run dev
# Vite will launch the application on http://localhost:5173
```

### 3. Open in Browser
Visit **`http://localhost:5173`** to access the Student Task Planner.

---

## 9. API Documentation

Base URL: `http://localhost:5000`

| Method | Endpoint | Description | Query Parameters / Body | Status Code |
|---|---|---|---|---|
| `GET` | `/` | API health check | None | `200 OK` |
| `GET` | `/api/tasks` | Get all tasks (filterable & sortable) | `search`, `status`, `priority`, `subject`, `sortBy`, `order` | `200 OK` |
| `GET` | `/api/tasks/stats` | Get dashboard metrics & distributions | None | `200 OK` |
| `GET` | `/api/tasks/upcoming` | Get nearest incomplete upcoming tasks | `limit` (default: 10, max: 100) | `200 OK` |
| `GET` | `/api/tasks/:id` | Get single task details | Route param `:id` (positive integer) | `200 OK` / `404` |
| `POST` | `/api/tasks` | Create a new task | JSON body (`title`, `subject`, `priority`, `dueDate`, `description`, `status`) | `201 Created` / `400` |
| `PUT` | `/api/tasks/:id` | Update an existing task | Route param `:id`, JSON body with fields to update | `200 OK` / `400` / `404` |
| `DELETE` | `/api/tasks/:id` | Delete a task | Route param `:id` | `200 OK` / `404` |

---

## 10. Task Data Model

```json
{
  "id": 1,
  "title": "Implement Deadlock Detection Algorithm",
  "subject": "Operating Systems",
  "description": "Implement Banker's Algorithm for deadlock detection and avoidance in C.",
  "priority": "High",
  "dueDate": "2026-11-18",
  "status": "Pending",
  "createdAt": "2026-11-03T09:00:00.000Z",
  "updatedAt": "2026-11-03T09:00:00.000Z"
}
```

### Allowed Values
- **`priority`**: `"Low"` | `"Medium"` | `"High"`
- **`status`**: `"Pending"` | `"In Progress"` | `"Completed"`
- **`dueDate`**: `"YYYY-MM-DD"` (validated for calendar correctness)
- **`createdAt` / `updatedAt`**: ISO-8601 UTC timestamp string

---

## 11. React Hooks Implementation

| Hook | Demonstrated In | Purpose & Explanation |
|---|---|---|
| `useState` | `Tasks.jsx`, `TaskDetails.jsx`, `TaskForm.jsx`, `ToastContext.jsx`, `Dashboard.jsx`, `Navbar.jsx` | Manages local reactive state (form inputs, active filters, debounced queries, modal open/close, toasts). |
| `useEffect` | `Tasks.jsx`, `Dashboard.jsx`, `TaskDetails.jsx`, `TaskContext.jsx` | Synchronizes component lifecycle with asynchronous side effects (fetching API data, 350ms search debounce timer). |
| `useContext` | `useTasks.js`, `ToastContext.jsx` | Eliminates prop-drilling by providing shared global access to task operations and toast notifications. |
| `useRef` | `Tasks.jsx`, `TaskForm.jsx` | Directly accesses and auto-focuses DOM input elements upon mount without re-rendering. |
| `useMemo` | `Dashboard.jsx`, `Tasks.jsx` | Caches derived calculations (task completion percentage, active filter count) to avoid redundant recalculations. |
| `useCallback` | `Dashboard.jsx`, `Tasks.jsx`, `TaskContext.jsx`, `ToastContext.jsx` | Memoizes callback functions across re-renders to ensure stable function references for effect dependencies. |

---

## 12. Important Limitations

- **In-Memory Volatility**: Data is stored in memory (`backend/data/tasks.js`). When the backend Node process restarts, all additions, updates, and deletions reset to the default 35 academic tasks.
- **No Database**: As specified for Lab 12, no SQL or NoSQL database is utilized.
- **No User Authentication**: All tasks belong to a single shared academic profile.
- **No Pagination**: The dataset is returned as a complete collection.

---

## 13. Testing Summary

- **Production Build (`npm run build`)**: 2260 modules transformed cleanly with **0 errors and 0 warnings**.
- **Automated Integration Tests**: 39/39 verification test cases passed across all CRUD operations, filtering, sorting, dashboard calculations, and invariants.
- **Responsive Layout Verification**: Tested at 375px (Mobile), 768px (Tablet), 1024px (Laptop), and 1440px (Desktop).

---

## 14. Project Team

- **Student Name**: `Muhammad Faizan` *(Air University)*  
- **Registration Number / Roll No**: `230869`  
- **Class / Section**: `BSCS-6A`  
- **Lab Instructor**: `Mam Aqsa`  
- **Institution**: Air University, Islamabad
