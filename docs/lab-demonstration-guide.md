# Lab Demonstration & Viva Preparation Guide
**Course:** Full Stack Development (FSD) — Lab 12  
**Project:** Student Task Planner (React 19 + Express 5)  
**Institution:** Air University

---

## Part A: Practical Demonstration Sequence (14 Steps)

Follow this structured 14-step walkthrough during your lab demonstration or project evaluation:

| Step | Action | What to Explain to the Evaluator |
|---|---|---|
| **1. Problem Statement** | Open the project slide or project overview in `README.md`. | Explain that students struggle with managing deadlines across multiple concurrent academic courses, needing course categorization, deadline tracking, and overdue status warnings. |
| **2. Architecture Overview** | Point to the project structure (`backend/` and `frontend/`). | Explain the decoupled architecture: an Express 5 REST API running on port 5000 and a React 19 Vite SPA running on port 5173 communicating via JSON over Axios. |
| **3. Start the Backend** | Run `npm run dev` in `backend/`. | Point out `Server running on port 5000` and explain the in-memory data store with 35 pre-populated academic tasks. |
| **4. Start the Frontend** | Run `npm run dev` in `frontend/`. | Point out Vite's fast development startup on `http://localhost:5173` and open it in the browser. |
| **5. Dashboard Overview** | Show `http://localhost:5173/` (Dashboard). | Highlight the 6 metric cards, dynamic completion progress bar (calculated as `completed / total * 100`), priority distribution bars, and subject distribution. |
| **6. Task Search** | Go to `/tasks`, type a keyword like `"deadlock"` or `"sql"`. | Demonstrate server-side search (`GET /api/tasks?search=...`) and explain the **350ms input debounce** that prevents spamming the API on every keystroke. |
| **7. Filters and Sorting** | Filter by `Status: Pending`, `Priority: High`, and `Subject: Operating Systems`. Then sort by `Due Date: Asc`. | Show how all filters combine on the server. Highlight the **Reset Filters** button and active filter counter badge. |
| **8. Create a New Task** | Click **"New Task"** (navigating to `/tasks/new`). | Demonstrate client-side validation (submit empty form to show errors). Select an academic subject using the datalist autocomplete, fill in fields, and click Create. |
| **9. Verify Creation & Details** | Note the success toast and automatic navigation to `/tasks/:id`. | Show how the new task details page displays formatted ISO dates, course badges, and full description. |
| **10. Edit a Task** | Click **"Edit"** on the task details page. | Show the form prepopulated with existing values. Change the status from `Pending` to `Completed` and click "Save Changes". Point out the updated status badge and toast notification. |
| **11. Safe Delete Task** | Click **"Delete Task"**. | Show the custom `ConfirmModal` dialog (highlighting that browser alerts are avoided). Cancel first to show it remains safe, then click "Yes, Delete". Confirm redirection back to `/tasks`. |
| **12. Backend API Verification** | Open terminal or browser to `http://localhost:5000/api/tasks/stats`. | Show the raw JSON response containing `totalTasks`, `priorityDistribution`, and `subjectDistribution`. |
| **13. In-Memory Storage Model** | Open `backend/data/tasks.js`. | Explain how tasks are held in a shared JavaScript array. Mention `dateOffset(n)` which generates dynamic dates relative to today's date so demo data never goes stale. |
| **14. React Hooks Walkthrough** | Open code editor to show the 6 React Hooks. | Walk the evaluator through `useState`, `useEffect`, `useContext`, `useRef`, `useMemo`, and `useCallback` in their exact files. |

---

## Part B: React Hooks Viva Questions & Answers

### 1. `useState`

#### Q1: What is `useState` and how is it used in the Student Task Planner?
> **Answer:** `useState` is a React Hook that declares a state variable to preserve values between renders and trigger a re-render when updated. In our project, it manages form inputs (`TaskForm.jsx`), search queries and active filters (`Tasks.jsx`), modal open/close states, and the active toast notifications list (`ToastContext.jsx`).

#### Q2: What happens if you update state with the same value in React?
> **Answer:** React uses `Object.is` comparison. If the new value is identical to the current state, React bails out of re-rendering the component and its children, optimizing performance.

#### Q3: Why do we pass a callback function to `setForm((prev) => ({ ...prev, [name]: value }))`?
> **Answer:** State updates can be asynchronous and batched. Passing a function ensures we are updating based on the most current, reliable state snapshot (`prev`) rather than potentially stale closure state.

---

### 2. `useEffect`

#### Q1: What is `useEffect` and what problem does it solve?
> **Answer:** `useEffect` allows functional components to perform side effects such as data fetching, timers, DOM manipulations, or subscriptions after rendering. It replaces lifecycle methods like `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`.

#### Q2: How did you implement search debouncing using `useEffect` in `Tasks.jsx`?
> **Answer:** We created a `useEffect` that listens to changes in `searchInput`. It sets a `setTimeout` timer of 350ms to update `debouncedQuery`. If the user types another letter before 350ms elapses, the cleanup function `clearTimeout(timer)` runs, canceling the previous timer. Only when the user pauses does the debounced query update and trigger the API request.

#### Q3: What is the purpose of the dependency array in `useEffect`?
> **Answer:** The dependency array tells React when to re-run the effect. An empty array `[]` runs once after the initial mount. Specifying dependencies `[query, status]` re-runs the effect only when any of those values change. Omitting the array causes the effect to run after every single render.

---

### 3. `useContext`

#### Q1: What is the Context API and why did you use `useContext`?
> **Answer:** Context provides a way to share data across the component tree without passing props manually down through every level (prop drilling). In our application, `TaskContext` shares task state and CRUD operations across pages, while `ToastContext` allows any component to trigger user feedback toasts via `const { showToast } = useToast()`.

#### Q2: How does a component know when Context data changes?
> **Answer:** Any component that calls `useContext(MyContext)` subscribes to that context. When the Provider's `value` prop changes, React automatically re-renders all consuming components with the new value.

#### Q3: When should you avoid using Context?
> **Answer:** Context should not be used for high-frequency state updates (like mouse positions or rapid typing) because every consumer re-renders on every value change. For localized state, standard `useState` or props are cleaner and more performant.

---

### 4. `useRef`

#### Q1: What is `useRef` and how does it differ from `useState`?
> **Answer:** `useRef` returns a mutable ref object with a `.current` property that persists across renders. Unlike `useState`, updating a ref's `.current` property **does not** trigger a component re-render.

#### Q2: Where is `useRef` used in this project?
> **Answer:** In `TaskForm.jsx` and `Tasks.jsx`, `useRef` is used to store references to the task title `<input>` and search `<input>` DOM elements. Inside `useEffect`, we call `inputRef.current?.focus()` to auto-focus the input as soon as the page/form loads.

#### Q3: Can `useRef` be used to store values other than DOM elements?
> **Answer:** Yes. It can store any mutable value like timer IDs (`setTimeout`), previous state values, or instance variables that need to persist across renders without causing a re-render.

---

### 5. `useMemo`

#### Q1: What is `useMemo` and why is it used?
> **Answer:** `useMemo` is a performance optimization hook that memoizes the result of an expensive calculation. It only recomputes the memoized value when one of its specified dependencies changes.

#### Q2: Where is `useMemo` demonstrated in your project?
> **Answer:** In `Dashboard.jsx`, `useMemo` calculates the overall task completion percentage `(completedTasks / totalTasks) * 100` only when the `stats` object changes. In `Tasks.jsx`, it calculates `activeFiltersCount` so the filter reset badge does not re-derive its value on every render.

#### Q3: What is the risk of overusing `useMemo`?
> **Answer:** `useMemo` has an overhead: it allocates memory to store the cached value and dependencies and performs comparisons on each render. If applied to trivial operations (like adding two numbers), it can actually harm performance rather than helping it.

---

### 6. `useCallback`

#### Q1: What is `useCallback` and how does it relate to `useMemo`?
> **Answer:** `useCallback` returns a memoized version of a callback function that only changes if one of its dependencies changes. It is equivalent to `useMemo(() => fn, deps)`. It prevents unnecessary re-creations of function instances across renders.

#### Q2: Where is `useCallback` demonstrated in your project?
> **Answer:** In `Tasks.jsx`, `fetchFilteredTasks`, `handleComplete`, and `handleClearFilters` are wrapped in `useCallback`. This ensures stable function references when passed as dependencies to `useEffect` or as props to child components (`TaskCard`), preventing infinite re-fetch loops and avoiding unnecessary child re-renders.

#### Q3: What happens if you omit a dependency in `useCallback`?
> **Answer:** Omitting a dependency creates a "stale closure", where the function continues to reference outdated values of variables from the previous render rather than their current values.

---

## Part C: Backend Viva Questions & Answers

#### Q1: What is Express.js and what role does it play in this architecture?
> **Answer:** Express.js is a lightweight, flexible web application framework for Node.js. In our project, it provides routing, HTTP request/response handling, JSON body parsing, CORS headers, and error middleware to serve our REST API on port 5000.

#### Q2: Explain the HTTP methods used in your CRUD implementation.
> **Answer:**
> - `GET`: Retrieves resources without modifying state (`/api/tasks`, `/api/tasks/:id`, `/api/tasks/stats`).
> - `POST`: Creates a new task and returns HTTP 201 Created (`/api/tasks`).
> - `PUT`: Replaces/updates an existing task specified by ID (`/api/tasks/:id`).
> - `DELETE`: Removes a task specified by ID (`/api/tasks/:id`).

#### Q3: What is Express middleware and how is it used in your project?
> **Answer:** Middleware functions have access to the request (`req`), response (`res`), and the `next` function in the application’s request-response cycle. We use:
> 1. Built-in middleware: `express.json()` to parse JSON bodies.
> 2. Third-party middleware: `cors()` to allow requests from the Vite frontend.
> 3. Custom error middleware: `notFound` to catch unmatched routes (404) and `errorHandler` to return standardized `{ success: false, message }` JSON responses (500/400).

#### Q4: Why must static routes like `/stats` and `/upcoming` be registered before `/:id` in `taskRoutes.js`?
> **Answer:** Express matches routes in the order they are defined. If `/api/tasks/:id` were declared before `/api/tasks/stats`, Express would treat the string `"stats"` as the `:id` parameter and route the request to `getTaskById`, returning a `400 Task ID must be a positive integer` error.

#### Q5: How is in-memory storage implemented, and what are its limitations?
> **Answer:** Tasks are stored in a JavaScript array exported from `backend/data/tasks.js`. The controller mutates this array using `push`, `splice`, and property assignments. The limitation is that data is volatile: when the Node process terminates or restarts, all mutations are lost and the array resets to its initial 35 items.

#### Q6: How do query parameters work in Express for searching and filtering?
> **Answer:** Query parameters appear after the `?` in a URL (e.g., `?search=os&priority=High`). Express parses them into the `req.query` object. In `taskController.js`, we read `req.query.search`, `req.query.status`, etc., and filter a shallow copy (`tasks.slice()`) of the tasks array so the original dataset is never mutated by read operations.

#### Q7: What HTTP status codes does your API return and what does each signify?
> **Answer:**
> - `200 OK`: Successful read, update, or deletion.
> - `201 Created`: Successful creation of a new task via `POST`.
> - `400 Bad Request`: Validation failure (missing required title/subject, invalid priority, invalid calendar date, or non-numeric ID).
> - `404 Not Found`: Requested task ID or route does not exist.
> - `500 Internal Server Error`: Unhandled server exception.

---

## Part D: Frontend Viva Questions & Answers

#### Q1: What is the difference between props and state in React?
> **Answer:** **Props** (short for properties) are read-only inputs passed from a parent component to a child to configure it. **State** is an internal, mutable data structure managed within a component that can change over time in response to user actions and triggers a re-render.

#### Q2: How does React Router handle navigation without reloading the page?
> **Answer:** React Router intercepts internal link clicks and uses the browser's HTML5 History API (`pushState` and `replaceState`) to change the URL in the address bar. It conditionally renders the matching component in the `<Routes>` table without triggering a full page reload.

#### Q3: What is a controlled component in React forms?
> **Answer:** A controlled component is an input element whose value is controlled by React state. In `TaskForm.jsx`, the `<input>` value is bound to `form.title` and updates via `onChange={handleChange}`. The React component acts as the "single source of truth".

#### Q4: How is Axios integrated with the React frontend?
> **Answer:** We created an Axios instance in `frontend/src/services/taskService.js` with `baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"`. We export modular asynchronous functions (`getTasks`, `getTask`, `createTask`, `updateTask`, `deleteTask`, `getStats`, `getUpcoming`) that return `response.data.data`.

#### Q5: How do you achieve responsive design with Tailwind CSS?
> **Answer:** Tailwind CSS uses mobile-first responsive utility prefixes (e.g., `sm:`, `md:`, `lg:`, `xl:`). Unprefixed classes apply to all screens (mobile). Adding `md:block` or `lg:grid-cols-3` overrides styles at that breakpoint and above. For example, our sidebar is `hidden md:block` (hidden on mobile, visible on desktop).
