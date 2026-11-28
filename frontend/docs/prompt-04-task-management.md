# Prompt 04 — Task Management, CRUD Integration & React Hooks
**Student Task Planner · Air University FSD Lab 12**
*Completed: 2026-11-28*

---

## 1. Overview

Prompt 04 completes the entire academic task-management workflow of the Student Task Planner. It enhances the frontend with:
- Server-side search, multi-filter, and sorting on the All Tasks page (`/tasks`)
- 350ms input debouncing and auto-focus
- Dynamic academic subject options
- Full Add Task workflow (`/tasks/new`) with comprehensive validation and navigation
- Full Task Details view (`/tasks/:id`) with real-time fetch, metadata formatting, and error fallbacks
- In-place task editing (`PUT /api/tasks/:id`)
- Safe task deletion with custom `ConfirmModal` dialogs (`DELETE /api/tasks/:id`)
- A lightweight, accessible Toast Notification system (`ToastProvider` & `useToast`)
- Demonstration of key React Hooks (`useState`, `useEffect`, `useContext`, `useRef`, `useMemo`, `useCallback`)

---

## 2. All Tasks Page Functionality

Located at `frontend/src/pages/Tasks.jsx`.

### Search
- Searches across `title`, `subject`, and `description` via `GET /api/tasks?search=...`.
- Input is debounced by 350ms using a `useEffect` timer, preventing rapid, wasteful API calls during typing.
- Input is auto-focused on mount using `useRef`.
- Includes an inline clear button (`X`) when a query is present.

### Filters
- **Status Filter**: `All`, `Pending`, `In Progress`, `Completed`.
- **Priority Filter**: `All`, `Low`, `Medium`, `High`.
- **Subject Filter**: `All` + dynamic list of subjects fetched from the backend.
- Filters are combinable, preserving each other's state.
- **Reset Filters**: One-click button that restores all search, filters, and sort options to default.
- Active filters count indicator badge.

### Sorting
- Field selection: `dueDate`, `createdAt`, `priority`, `title`.
- Direction toggle: `Ascending` (asc) vs `Descending` (desc).
- Priority sort respects the backend ordinal mapping: Low (1) → Medium (2) → High (3).

### Task Cards & Visuals
- Each card highlights:
  - Subject and title (clickable)
  - Priority badge (High, Medium, Low)
  - Status pill (Pending, In Progress, Completed)
  - Truncated description
  - Due date with calendar icon
  - **Overdue badge** with warning icon if incomplete and due before today
  - Quick action: **Mark Complete**
  - Delete action triggering `ConfirmModal`

---

## 3. Add Task Workflow

Located at `frontend/src/pages/AddTask.jsx` and `frontend/src/components/tasks/TaskForm.jsx`.

- Form fields:
  - **Title** (text, required, auto-focused)
  - **Subject** (input + datalist of standard subjects, required)
  - **Description** (textarea, optional)
  - **Priority** (select: Low / Medium / High, required)
  - **Status** (select: Pending / In Progress / Completed, optional, defaults to Pending)
  - **Due Date** (date picker, required)
- Validations:
  - Rejects empty title or subject
  - Rejects missing due date
  - Rejects invalid priority or status
- Submits via `POST /api/tasks`.
- Button is disabled with a loading spinner during submission.
- On success:
  - Triggers success toast: `Task "<title>" created successfully!`
  - Navigates directly to the new task's details page (`/tasks/:id`).

---

## 4. Task Details & Edit Workflow

Located at `frontend/src/pages/TaskDetails.jsx`.

- Fetches task directly from `GET /api/tasks/:id`.
- Validates ID parameter format (rejects non-positive integers with a clear error screen).
- Handles 404 Not Found gracefully with an alert card and "Return to All Tasks" action.
- Displays full task metadata:
  - Title, Subject, Full Description
  - Priority badge, Status badge
  - Due date (highlighted red if overdue)
  - Formatted creation date (`new Date().toLocaleString()`)
  - Formatted last updated date
- Quick actions:
  - **Mark Completed** (if not yet completed)
  - **Edit** (switches to edit form prepopulated with existing values)
  - **Delete Task** (opens confirmation modal)
- In edit mode:
  - Prepopulates all fields
  - Disables submit during saving
  - Submits via `PUT /api/tasks/:id`
  - Updates displayed state and global task context
  - Emits toast: `Task updated successfully!`
  - Switches back to read-only view

---

## 5. Delete Task Workflow

- Used in both `Tasks.jsx` (task cards) and `TaskDetails.jsx`.
- Replaces raw browser `window.confirm` with a custom accessible `ConfirmModal` component:
  - Displays the specific task title to be deleted
  - Explains the consequence
  - Disables action buttons and shows a spinner while deletion is in flight
  - On confirm: calls `DELETE /api/tasks/:id`
  - Emits toast: `Task "<title>" deleted.`
  - Navigates back to `/tasks` if performed from the details page

---

## 6. Toast Notification System

Located at `frontend/src/context/ToastContext.jsx`.

- Custom context providing `showToast(message, type, duration)`.
- Supported types:
  - `success` (emerald alert)
  - `error` (red warning alert)
  - `info` (blue informational alert)
- Features:
  - Auto-dismisses after 3500ms
  - Manual dismiss button (`X`)
  - Floating bottom-right fixed placement (`z-50`)
  - Screen-reader accessible (`role="region"`, `aria-live="polite"`)
  - Zero external package dependencies

---

## 7. React Hooks Demonstration

| Hook | File | Practical Demonstration |
|---|---|---|
| `useState` | `Tasks.jsx`, `TaskDetails.jsx`, `TaskForm.jsx`, `ToastContext.jsx` | Search input, debounced query, filters (`status`, `priority`, `subject`), sorting, modal visibility, form values, toast list |
| `useEffect` | `Tasks.jsx` | 350ms search debounce timer; re-fetching tasks when search, filter, or sort state changes; loading available subjects |
| `useEffect` | `TaskDetails.jsx` | Fetching task details on initial load or ID param change |
| `useRef` | `Tasks.jsx`, `TaskForm.jsx` | Auto-focusing the search input on mount; auto-focusing the title input on form mount |
| `useMemo` | `Tasks.jsx` | Calculating `activeFiltersCount` for the filter reset badge without unnecessary recalculations |
| `useCallback` | `Tasks.jsx`, `TaskDetails.jsx`, `TaskContext.jsx`, `ToastContext.jsx` | Stable references for `fetchFilteredTasks`, `handleComplete`, `handleRequestDelete`, `showToast`, `hideToast`, `refreshTasks` passed as effect dependencies or props |
| `useContext` | `useTasks.js`, `useToast.js` | Accessing shared task state and toast dispatcher |

---

## 8. API Endpoints Consumed & Verified

| Endpoint | Method | Operation | Tested & Verified |
|---|---|---|---|
| `/api/tasks` | `GET` | Retrieve tasks with search, filter, sort query parameters | ✅ Pass |
| `/api/tasks/:id` | `GET` | Retrieve single task by ID | ✅ Pass |
| `/api/tasks` | `POST` | Create new task | ✅ Pass |
| `/api/tasks/:id` | `PUT` | Update existing task | ✅ Pass |
| `/api/tasks/:id` | `DELETE` | Delete task by ID | ✅ Pass |
| `/api/tasks/stats` | `GET` | Retrieve subject list & dashboard stats | ✅ Pass |
| `/api/tasks/upcoming` | `GET` | Retrieve nearest upcoming tasks | ✅ Pass |

---

## 9. Testing & Build Results

1. **Production Build (`vite build`)**:
   - `2260` modules transformed.
   - Bundle built in `1.70s`.
   - **0 errors, 0 warnings.**
2. **API Integration Suite**:
   - 10/10 automated tests passed against the live Express backend.
3. **Responsive Verification**:
   - Desktop (1440px), Laptop (1024px), Tablet (768px), Mobile (375px) verified with Tailwind breakpoints.
