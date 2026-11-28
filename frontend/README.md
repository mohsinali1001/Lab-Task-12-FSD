# Student Task Planner — Frontend

> **Air University · Full Stack Development Lab 12**  
> React 19 + Vite 8 + Tailwind CSS v4 + React Router v7 + Axios

---

## 1. Overview

The **Student Task Planner** frontend is a modern, responsive Single Page Application (SPA) designed for students to track course assignments, deadlines, and project deliverables.

---

## 2. Technology Stack

| Technology | Purpose | Version |
|---|---|---|
| **React** | Component-based UI library | `19.3.1` |
| **Vite** | Modern frontend dev server and bundler | `8.4.0` |
| **Tailwind CSS** | Utility-first CSS styling framework | `4.3.5` |
| **React Router** | Declarative client-side routing | `7.18.7` |
| **Axios** | Promise-based HTTP client | `1.21.1` |
| **Lucide React** | Minimalist icon set | `1.83.0` |

---

## 3. Folder Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── ConfirmModal.jsx    # Accessible deletion confirmation dialog
│   │   │   ├── Navbar.jsx          # Header with mobile navigation drawer
│   │   │   ├── navItems.js         # Navigation route definitions
│   │   │   ├── PageHeader.jsx      # Reusable page header component
│   │   │   └── Sidebar.jsx         # Desktop persistent sidebar
│   │   ├── dashboard/
│   │   │   ├── EmptyState.jsx      # Placeholder for empty data lists
│   │   │   ├── ErrorState.jsx      # Alert banner for failed API requests
│   │   │   ├── LoadingSpinner.jsx  # Reusable animated loading spinner
│   │   │   ├── PriorityDistribution.jsx # Priority breakdown bars
│   │   │   ├── ProgressOverview.jsx # Task completion progress bar
│   │   │   ├── RecentTaskItem.jsx  # Single row in recent tasks list
│   │   │   ├── StatCard.jsx        # Individual dashboard metric card
│   │   │   ├── SubjectDistribution.jsx  # Compact course distribution bars
│   │   │   └── UpcomingTaskItem.jsx# Single row in upcoming tasks list
│   │   └── tasks/
│   │       ├── TaskCard.jsx        # Task card with overdue tags & actions
│   │       ├── TaskForm.jsx        # Validated form with subject autocomplete
│   │       └── TaskList.jsx        # Responsive task card grid
│   ├── context/
│   │   ├── TaskContext.jsx         # Global task state & CRUD operations
│   │   └── ToastContext.jsx        # Lightweight toast notification system
│   ├── hooks/
│   │   └── useTasks.js             # Hook to access TaskContext
│   ├── pages/
│   │   ├── AddTask.jsx             # Task creation page
│   │   ├── Dashboard.jsx           # Main metrics & overview page
│   │   ├── TaskDetails.jsx         # Full task view & in-place edit mode
│   │   └── Tasks.jsx               # All Tasks with search, filter, sort
│   ├── services/
│   │   └── taskService.js          # Axios API communication functions
│   ├── App.jsx                     # Shell layout & client-side routes
│   ├── index.css                   # Tailwind CSS imports & base styles
│   └── main.jsx                    # Root mount & Context Provider wrapping
├── .env                            # VITE_API_URL=http://localhost:5000/api
├── .env.example                    # Template environment file
├── index.html                      # Single page HTML entry point
├── package.json                    # Dependencies & scripts
└── vite.config.js                  # Vite configuration with React & Tailwind plugins
```

---

## 4. Available Pages & Routes

| Path | Component | Purpose |
|---|---|---|
| `/` | `Dashboard.jsx` | Overview of academic progress, statistics, upcoming deadlines |
| `/tasks` | `Tasks.jsx` | Full task catalog with server-side search, multi-filter, sort |
| `/tasks/new` | `AddTask.jsx` | Form to create a new task with validation |
| `/tasks/:id` | `TaskDetails.jsx` | Inspect task details, edit in-place, or delete |
| `*` | Navigate to `/` | Fallback route redirecting to Dashboard |

---

## 5. React Hooks Implemented

- **`useState`**: Search query, filter selections, active sort, modal visibility, form values, toast list.
- **`useEffect`**: 350ms input debouncing, fetching tasks on filter change, auto-fetching dashboard metrics.
- **`useContext`**: Accessing `TaskContext` and `ToastContext` globally.
- **`useRef`**: Auto-focusing inputs on mount (`TaskForm.jsx` and `Tasks.jsx`).
- **`useMemo`**: Calculating derived task progress percentage and active filter counts.
- **`useCallback`**: Memoizing stable handler references across renders.

---

## 6. How to Run

Make sure the backend is running first on port 5000.

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Development server runs on **http://localhost:5173**.
