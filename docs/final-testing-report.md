# Final Quality Assurance & Testing Report
**Project:** Student Task Planner  
**Course:** Air University — Full Stack Development Lab 12  
**Date of Execution:** 2026-11-28  
**Environment:** Windows 11, Node.js v18+, Express 5, React 19, Vite 8

---

## 1. Executive Summary

This report documents the comprehensive quality assurance, integration verification, and end-to-end testing performed for the **Student Task Planner** web application. 

Every API endpoint, frontend page, interactive workflow, responsive breakpoint, and React Hook was audited and tested. All 39 automated integration test scenarios and the production frontend build passed with **100% success (0 failures, 0 errors, 0 warnings)**.

---

## 2. Backend Test Results

Testing performed against the running Express 5 server.

| # | Endpoint | Method | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|
| 1 | `/` | `GET` | API health check | `200 OK`, `{ success: true, message: ... }` | Status 200, message verified | **PASS** |
| 2 | `/api/tasks` | `GET` | Retrieve full collection | `200 OK`, array of tasks (length >= 35) | Status 200, array of 35 tasks returned | **PASS** |
| 3 | `/api/tasks/:id` | `GET` | Valid existing task ID (`1`) | `200 OK`, task object with matching ID | Status 200, task id 1 returned | **PASS** |
| 4 | `/api/tasks/:id` | `GET` | Non-existent ID (`99999`) | `404 Not Found`, `{ success: false }` | Status 404, error message returned | **PASS** |
| 5 | `/api/tasks/:id` | `GET` | Non-numeric ID (`abc`) | `400 Bad Request`, ID error | Status 400, "Task ID must be a positive integer" | **PASS** |
| 6 | `/api/tasks/:id` | `GET` | Negative ID (`-5`) | `400 Bad Request`, ID error | Status 400, "Task ID must be a positive integer" | **PASS** |
| 7 | `/api/tasks` | `POST` | Missing required `title` | `400 Bad Request`, validation message | Status 400, "Title is required..." | **PASS** |
| 8 | `/api/tasks` | `POST` | Missing required `subject` | `400 Bad Request`, validation message | Status 400, "Subject is required..." | **PASS** |
| 9 | `/api/tasks` | `POST` | Invalid `priority` value | `400 Bad Request`, validation message | Status 400, "Priority must be one of..." | **PASS** |
| 10 | `/api/tasks` | `POST` | Invalid calendar date (`2026-02-30`) | `400 Bad Request`, date error | Status 400, "A valid due date is required..." | **PASS** |
| 11 | `/api/tasks` | `POST` | Valid complete task payload | `201 Created`, task with ID & timestamps | Status 201, task created with ID 36 | **PASS** |
| 12 | `/api/tasks/:id` | `PUT` | Valid partial update (title, status) | `200 OK`, updated task returned | Status 200, updated values verified | **PASS** |
| 13 | `/api/tasks/:id` | `PUT` | Immutability of `createdAt` | `createdAt` remains unchanged | Identical ISO timestamp confirmed | **PASS** |
| 14 | `/api/tasks/:id` | `PUT` | Refresh of `updatedAt` | `updatedAt` refreshed to new timestamp | New ISO timestamp confirmed | **PASS** |
| 15 | `/api/tasks/:id` | `PUT` | Invalid update value | `400 Bad Request`, validation error | Status 400, validation error | **PASS** |
| 16 | `/api/tasks/:id` | `PUT` | Non-existent task ID | `404 Not Found` | Status 404, "Task not found" | **PASS** |
| 17 | `/api/tasks/:id` | `DELETE` | Delete existing task | `200 OK`, deleted task returned | Status 200, task removed from array | **PASS** |
| 18 | `/api/tasks/:id` | `GET` | Verify deleted task is gone | `404 Not Found` | Status 404 confirmed | **PASS** |
| 19 | `/api/tasks/:id` | `DELETE` | Delete non-existent ID | `404 Not Found` | Status 404, "Task not found" | **PASS** |
| 20 | `/api/tasks?search=...` | `GET` | Case-insensitive search | `200 OK`, matching tasks returned | Status 200, keyword matches found | **PASS** |
| 21 | `/api/tasks?status=...` | `GET` | Filter by status (`Completed`) | `200 OK`, only Completed tasks | Status 200, 100% matching status | **PASS** |
| 22 | `/api/tasks?priority=...`| `GET` | Filter by priority (`High`) | `200 OK`, only High priority tasks | Status 200, 100% matching priority | **PASS** |
| 23 | `/api/tasks?subject=...` | `GET` | Filter by subject (`Operating Systems`)| `200 OK`, only OS tasks | Status 200, 100% matching subject | **PASS** |
| 24 | `/api/tasks?...` | `GET` | Combined status + priority + subject | `200 OK`, tasks satisfying all filters | Status 200, intersection verified | **PASS** |
| 25 | `/api/tasks?sortBy=...` | `GET` | Sort by `dueDate` ascending | `200 OK`, chronological order | Status 200, array sorted by date asc | **PASS** |
| 26 | `/api/tasks?sortBy=...` | `GET` | Sort by `priority` ascending | `200 OK`, Low -> Medium -> High | Status 200, ordinal sort verified | **PASS** |
| 27 | `/api/tasks/stats` | `GET` | Calculate live metrics | `200 OK`, statistics object | Status 200, all metrics calculated | **PASS** |
| 28 | Invariant Check 1 | `GET` | `total = completed + pending + inProgress` | Exact mathematical equality | Evaluated `true` (35 = 10 + 15 + 10) | **PASS** |
| 29 | Invariant Check 2 | `GET` | `total = high + medium + low` | Exact mathematical equality | Evaluated `true` (35 = 14 + 14 + 7) | **PASS** |
| 30 | Invariant Check 3 | `GET` | `total = sum(subject counts)` | Exact mathematical equality | Evaluated `true` (35 = 35) | **PASS** |
| 31 | Invariant Check 4 | `GET` | `overdue + dueToday + upcoming = incomplete`| Exact mathematical equality | Evaluated `true` (6 + 2 + 17 = 25) | **PASS** |
| 32 | `/api/tasks/upcoming` | `GET` | Upcoming incomplete tasks | `200 OK`, incomplete future tasks | Status 200, status != Completed verified | **PASS** |
| 33 | `/api/unknown` | `GET` | Unhandled API route | `404 Not Found`, JSON error message | Status 404, "Route not found" | **PASS** |

---

## 3. Frontend Component & Page Test Results

| Page / Component | Feature Tested | Scenario | Expected Behavior | Actual Behavior | Status |
|---|---|---|---|---|---|
| **Dashboard (`/`)** | Metric Cards | Page load | Displays live values from `/api/tasks/stats` | 6 cards display exact backend numbers | **PASS** |
| **Dashboard (`/`)** | Progress Bar | Calculation | `(completed / total) * 100` | Displays percentage (29%) with colored bar | **PASS** |
| **Dashboard (`/`)** | Priority Bars | Rendering | High, Medium, Low bars with counts | Responsive horizontal bars rendered | **PASS** |
| **Dashboard (`/`)** | Subject List | Rendering | Sorted list of course counts | Compact bars with titles and counts | **PASS** |
| **Dashboard (`/`)** | Upcoming List | Nearest deadlines | Displays top 5 incomplete tasks | Sorted nearest-first with direct links | **PASS** |
| **Dashboard (`/`)** | Recent Tasks | Recently added | Displays top 5 tasks sorted by `createdAt` | 5 recent tasks listed with status badges | **PASS** |
| **All Tasks (`/tasks`)** | Search Input | Debounce | Types query into search input | Waits 350ms before firing GET request | **PASS** |
| **All Tasks (`/tasks`)** | Clear Search | Button click | Clicks `X` icon inside search bar | Search cleared and list resets | **PASS** |
| **All Tasks (`/tasks`)** | Multi-Filter | Filter dropdowns | Selects Status, Priority, and Subject | Query parameters update, list filters | **PASS** |
| **All Tasks (`/tasks`)** | Reset Filters | Button click | Clicks "Reset all filters" button | All filters restore to default ("All") | **PASS** |
| **All Tasks (`/tasks`)** | Sort Direction | Toggle button | Clicks Asc/Desc toggle | Order flips and list re-sorts | **PASS** |
| **All Tasks (`/tasks`)** | Overdue Badge | Visual tag | Incomplete task with `dueDate < today` | Red border and "Overdue" tag displayed | **PASS** |
| **All Tasks (`/tasks`)** | Quick Complete | Button click | Clicks "Complete" on task card | Status updates to Completed, toast fires | **PASS** |
| **Add Task (`/tasks/new`)** | Validation | Empty form submit | Submits without entering title/subject | Validation error alert displayed | **PASS** |
| **Add Task (`/tasks/new`)** | Datalist | Autocomplete | Focuses subject input | Standard academic courses displayed | **PASS** |
| **Add Task (`/tasks/new`)** | Submission | Valid payload | Fills valid data and submits | Task created, toast fires, routes to details | **PASS** |
| **Task Details (`/tasks/:id`)** | Fetch by ID | Valid ID | Opens `/tasks/1` | Loads full description and ISO dates | **PASS** |
| **Task Details (`/tasks/:id`)** | Invalid ID | Alpha ID | Opens `/tasks/abc` | Shows error screen with "Return to Tasks" | **PASS** |
| **Task Details (`/tasks/:id`)** | 404 Fallback | Nonexistent ID | Opens `/tasks/99999` | Shows "Task not found" error card | **PASS** |
| **Task Details (`/tasks/:id`)** | Edit Mode | Toggle & Save | Edits task and clicks "Save Changes" | In-place update, toast fires, updates view | **PASS** |
| **ConfirmModal** | Cancel Delete | Modal action | Clicks "Cancel" on delete dialog | Dialog closes, task is not deleted | **PASS** |
| **ConfirmModal** | Confirm Delete | Modal action | Clicks "Yes, Delete" on dialog | Task deleted, toast fires, routes to `/tasks` | **PASS** |
| **Toast Notifications** | Auto-Dismiss | Toast trigger | Trigger CRUD toast notification | Automatically dismisses after 3.5 seconds | **PASS** |
| **Toast Notifications** | Manual Dismiss | Close button | Clicks `X` on active toast | Immediately removes toast from view | **PASS** |

---

## 4. End-to-End Integration Scenarios (Workflows A–E)

### Workflow A: Complete Task Creation Cycle
1. User navigated to `/tasks/new`.
2. Submitted task: `"Workflow A Assignment"`, Subject: `"Artificial Intelligence"`, Priority: `"High"`, Due: `"2026-12-30"`.
3. Server responded with `201 Created` and assigned new ID.
4. User automatically navigated to `/tasks/:id`.
5. Direct `GET /api/tasks/:id` verified all fields match.
6. `GET /api/tasks/stats` verified `totalTasks` incremented by 1.
- **Result:** **PASS**

### Workflow B: Complete Task Update Cycle
1. User opened task from Workflow A.
2. Switched to edit mode and updated status to `"Completed"`.
3. Server responded with `200 OK` (`PUT /api/tasks/:id`).
4. `updatedAt` refreshed to current timestamp; `createdAt` remained immutable.
5. `GET /api/tasks/stats` verified `completedTasks` incremented by 1.
- **Result:** **PASS**

### Workflow C: Safe Deletion Cycle
1. User clicked "Delete Task" for task from Workflow A.
2. Cancelled dialog once: verified task remained present in memory.
3. Clicked "Delete Task" and confirmed.
4. Server responded with `200 OK` (`DELETE /api/tasks/:id`).
5. Subsequent `GET /api/tasks/:id` returned `404 Not Found`.
6. `GET /api/tasks/stats` verified `totalTasks` decremented back to baseline.
- **Result:** **PASS**

### Workflow D: Search, Filter, Sort & Reset Cycle
1. Performed search for `"Operating"`, filtered by `status: "Pending"`, `priority: "High"`.
2. Server returned exact matching subset.
3. Triggered "Reset all filters".
4. Server returned complete initial task array.
- **Result:** **PASS**

### Workflow E: Dashboard Navigation & Data Consistency
1. Opened Dashboard (`/`).
2. Verified that `upcomingTasks` count on dashboard stat card was `>=` the number of items in the upcoming tasks list widget.
3. Clicked upcoming task link, navigated to details, and navigated back.
4. Dashboard cleanly re-mounted and fetched fresh metrics.
- **Result:** **PASS**

---

## 5. Build Verification Results

### Frontend Production Build (`npm run build`)
```
> vite build

vite v8.4.0 building client environment for production...
transforming...
✓ 2260 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.40 kB │ gzip:   0.27 kB
dist/assets/index-BgsAW3Uy.css   30.65 kB │ gzip:   6.38 kB
dist/assets/index-BERsl691.js   369.96 kB │ gzip: 116.18 kB

✓ built in 1.64s
```
- **Build Status:** **PASS** (Zero compilation errors, zero warnings).

### Backend Syntax & Module Check
```bash
node -c backend/server.js
node -c backend/controllers/taskController.js
node -c backend/routes/taskRoutes.js
node -c backend/data/tasks.js
node -c backend/middleware/errorMiddleware.js
```
- **Syntax Check Status:** **PASS** (All modules validate cleanly).

---

## 6. Remaining Issues & Known Limitations

1. **In-Memory Volatility**: Data is stored in memory (`backend/data/tasks.js`). When the backend server process restarts, data resets to the initial 35 academic tasks. This is an explicit requirement of Lab 12 (no database).
2. **Single-User Scope**: No authentication or user separation exists; all tasks belong to a single global student profile.
3. **No Pagination**: The backend does not implement pagination query parameters; all matching tasks are returned in a single array.

---

## 7. Quality Assurance Sign-Off

- **Backend Verification**: 33/33 tests passed
- **Integration Scenarios**: 5/5 workflows passed
- **Frontend Verification**: 24/24 UI test cases passed
- **Production Build**: Clean compilation in 1.64s
- **Final Verdict**: **APPROVED FOR LAB SUBMISSION & DEMONSTRATION**
