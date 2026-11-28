# Prompt 03 — Dashboard Implementation
**Student Task Planner · Air University FSD Lab 12**

---

## Dashboard Structure

The Dashboard page is the main entry point of the application (`/`). It is split into three visual rows:

### Row 1 — Statistics Cards
Six `StatCard` components arranged in a responsive grid (2 → 3 → 6 columns):
- Total Tasks
- Completed
- Pending
- In Progress
- Overdue
- Due Today

All values come from `GET /api/tasks/stats`.

### Row 2 — Visual Overviews (3-column grid on desktop)
- **ProgressOverview** — completion percentage bar + counts
- **PriorityDistribution** — horizontal bars for High / Medium / Low
- **SubjectDistribution** — inline bar list per subject

### Row 3 — Task Lists (2-column grid on desktop)
- **Upcoming Tasks** — from `GET /api/tasks/upcoming?limit=5`
- **Recently Added** — from `GET /api/tasks?sortBy=createdAt&order=desc` (sliced to 5)

---

## Components Created or Modified

| File | Type | Purpose |
|---|---|---|
| `src/components/dashboard/StatCard.jsx` | New | Single metric card with icon and accent border |
| `src/components/dashboard/ProgressOverview.jsx` | New | Completion progress bar |
| `src/components/dashboard/PriorityDistribution.jsx` | New | Priority bar chart |
| `src/components/dashboard/SubjectDistribution.jsx` | New | Subject count bars |
| `src/components/dashboard/UpcomingTaskItem.jsx` | New | Row in upcoming tasks list |
| `src/components/dashboard/RecentTaskItem.jsx` | New | Row in recently added list |
| `src/components/dashboard/EmptyState.jsx` | New | Empty-list placeholder |
| `src/components/dashboard/LoadingSpinner.jsx` | New | Loading indicator |
| `src/components/dashboard/ErrorState.jsx` | New | Error banner |
| `src/pages/Dashboard.jsx` | Modified | Full dashboard implementation |
| `src/services/taskService.js` | Modified | Added `getStats`, `getUpcoming`, `getRecentTasks` |
| `src/components/common/Navbar.jsx` | Modified | Mobile hamburger drawer, logo redesign |
| `src/components/common/Sidebar.jsx` | Modified | Section label, improved active state |
| `src/components/common/PageHeader.jsx` | Modified | Tighter typography |
| `src/App.jsx` | Modified | Improved main padding |
| `src/index.css` | Modified | System font stack, focus-visible ring |

---

## API Endpoints Consumed

| Endpoint | Function | Purpose |
|---|---|---|
| `GET /api/tasks/stats` | `getStats()` | All 6 stat cards + priority/subject distributions |
| `GET /api/tasks/upcoming?limit=5` | `getUpcoming(5)` | Upcoming tasks list |
| `GET /api/tasks?sortBy=createdAt&order=desc` | `getRecentTasks(5)` | Recently added tasks |

Existing CRUD endpoints used by other pages remain unchanged.

---

## Dashboard Statistics Calculations

Statistics are **not** calculated in the frontend. The Dashboard calls `GET /api/tasks/stats` and uses the response values directly:

| Field | Source |
|---|---|
| `totalTasks` | Backend count of all tasks |
| `completedTasks` | Backend count where `status === "Completed"` |
| `pendingTasks` | Backend count where `status === "Pending"` |
| `inProgressTasks` | Backend count where `status === "In Progress"` |
| `overdueTasks` | Backend: incomplete tasks with `dueDate < today` |
| `dueTodayTasks` | Backend: incomplete tasks with `dueDate === today` |
| `priorityDistribution.{high,medium,low}` | Backend priority counts |
| `subjectDistribution` | Backend subject → count array |

The only frontend calculation is `completionPercent = completedTasks / totalTasks * 100` inside a `useMemo`, purely for the progress bar display.

---

## React Hooks Used

| Hook | File | Purpose |
|---|---|---|
| `useState` | `Dashboard.jsx` | Separate loading/error/data state for each of the three API calls |
| `useState` | `Navbar.jsx` | Mobile menu open/closed |
| `useEffect` | `Dashboard.jsx` | Trigger all three concurrent API fetches on mount |
| `useCallback` | `Dashboard.jsx` | Stable `fetchStats`, `fetchUpcoming`, `fetchRecent` references used as `useEffect` dependencies |
| `useMemo` | `Dashboard.jsx` | Derive `completionPercent` only when `stats` changes |
| `useRef` | `TaskForm.jsx` (existing) | Auto-focus title input — preserved unchanged |
| `useContext` | `useTasks.js` (existing) | Access shared task state — preserved unchanged |

---

## Responsive Layout Decisions

| Screen | Layout |
|---|---|
| Mobile (< 768px) | Sidebar hidden; Navbar hamburger drawer used; stat cards in 2 columns; second/third rows stack vertically |
| Tablet (768px+) | Sidebar visible; stat cards 3 columns; second/third rows still vertical |
| Desktop (1024px+) | Stat cards 3 columns; second row becomes 3-column; third row (task lists) 2-column |
| Wide desktop (1280px+) | Stat cards expand to 6 columns |

---

## Testing Performed

1. **Production build** — `npm run build` — zero errors, zero warnings
2. **Component import chain** — all new dashboard components verified in build
3. **API integration** — verified against live backend (see Prompt 02 test results for backend correctness)
4. **Build output** — dist/ generated without errors

---

## Known Limitations

- The Recently Added section uses client-side slicing because the backend `GET /api/tasks` does not support a `limit` query parameter. All tasks are fetched and the first 5 are taken. This is acceptable for the current demo dataset of 35 tasks.
- No real-time updates — the dashboard reflects the state at page load. A refresh is needed to see changes made in other tabs.
- No test runner is configured; components were validated through the production build.
