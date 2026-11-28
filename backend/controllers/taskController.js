/**
 * taskController.js
 *
 * Handles all business logic for the /api/tasks routes.
 *
 * Responsibilities
 * ─────────────────
 * - Validate incoming request data.
 * - Read and mutate the shared in-memory task array.
 * - Format consistent JSON responses.
 * - Delegate unexpected errors to the global error handler via next(err).
 *
 * Response envelope (all endpoints)
 * ──────────────────────────────────
 *   Success  →  { success: true,  data: <payload>  }
 *   Error    →  { success: false, message: <string> }
 */

const tasks = require("../data/tasks");

// ── Constants ─────────────────────────────────────────────────────────────────

const ALLOWED_PRIORITIES = ["Low", "Medium", "High"];
const ALLOWED_STATUSES   = ["Pending", "In Progress", "Completed"];
const ALLOWED_SORT_FIELDS = ["dueDate", "createdAt", "priority", "title"];

// Priority ordering used for sorting (ascending = Low → High)
const PRIORITY_ORDER = { Low: 1, Medium: 2, High: 3 };

// ── Helpers ───────────────────────────────────────────────────────────────────

/**
 * Return today's date as a YYYY-MM-DD string using local wall-clock time.
 * Matches the dateOffset() helper in data/tasks.js so comparisons are consistent.
 */
function localToday() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Validate a YYYY-MM-DD string.
 * Accepts the string only when it parses to a real calendar date.
 */
function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const ms = Date.parse(value);
  if (Number.isNaN(ms)) return false;
  // Confirm round-trip (rejects e.g. "2026-02-30")
  const rebuilt = new Date(ms).toISOString().slice(0, 10);
  return rebuilt === value;
}

/**
 * Full field-level validation for create/update.
 * Receives the merged task object (existing fields + incoming body).
 * Returns an error string on the first problem found, or null when valid.
 */
function validateTask(body) {
  const { title, subject, priority, dueDate, status } = body;

  if (!title || typeof title !== "string" || !title.trim()) {
    return "Title is required and must be a non-empty string";
  }
  if (!subject || typeof subject !== "string" || !subject.trim()) {
    return "Subject is required and must be a non-empty string";
  }
  if (!priority || !ALLOWED_PRIORITIES.includes(priority)) {
    return `Priority must be one of: ${ALLOWED_PRIORITIES.join(", ")}`;
  }
  if (status && !ALLOWED_STATUSES.includes(status)) {
    return `Status must be one of: ${ALLOWED_STATUSES.join(", ")}`;
  }
  if (!dueDate || !isValidDate(dueDate)) {
    return "A valid due date is required (format: YYYY-MM-DD)";
  }
  return null;
}

/**
 * Parse and validate the numeric :id route parameter.
 * Returns the integer ID, or NaN when the value is not a positive integer.
 */
function parseId(raw) {
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : NaN;
}

// ── Controllers ───────────────────────────────────────────────────────────────

/**
 * GET /api/tasks
 *
 * Returns the task list, optionally filtered and sorted.
 *
 * Query parameters
 * ─────────────────
 *   search   – case-insensitive partial match on title, subject or description
 *   status   – exact match (Pending | In Progress | Completed)
 *   priority – exact match (Low | Medium | High)
 *   subject  – case-insensitive exact match
 *   sortBy   – field to sort by (dueDate | createdAt | priority | title)
 *   order    – asc (default) | desc
 */
function getTasks(req, res, next) {
  try {
    const { search, status, priority, subject, sortBy, order } = req.query;

    // ── Validate filter values (warn but do not 400 — return empty set instead)
    if (status && !ALLOWED_STATUSES.includes(status)) {
      return res.json({ success: true, data: [] });
    }
    if (priority && !ALLOWED_PRIORITIES.includes(priority)) {
      return res.json({ success: true, data: [] });
    }
    if (sortBy && !ALLOWED_SORT_FIELDS.includes(sortBy)) {
      return res.status(400).json({
        success: false,
        message: `Invalid sortBy value. Allowed: ${ALLOWED_SORT_FIELDS.join(", ")}`
      });
    }
    if (order && !["asc", "desc"].includes(order.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: "Invalid order value. Allowed: asc, desc"
      });
    }

    // ── Filter (work on a shallow copy so the original array is never mutated)
    let result = tasks.slice();

    if (search) {
      const query = search.trim().toLowerCase();
      result = result.filter(t =>
        t.title.toLowerCase().includes(query) ||
        t.subject.toLowerCase().includes(query) ||
        (t.description || "").toLowerCase().includes(query)
      );
    }

    if (status) {
      result = result.filter(t => t.status === status);
    }

    if (priority) {
      result = result.filter(t => t.priority === priority);
    }

    if (subject) {
      const subjectQuery = subject.trim().toLowerCase();
      result = result.filter(t => t.subject.toLowerCase() === subjectQuery);
    }

    // ── Sort
    if (sortBy) {
      const direction = order && order.toLowerCase() === "desc" ? -1 : 1;

      result.sort((a, b) => {
        if (sortBy === "priority") {
          return direction * (PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);
        }
        // String / ISO-date comparison (lexicographic works for YYYY-MM-DD and ISO timestamps)
        const valA = (a[sortBy] || "").toLowerCase();
        const valB = (b[sortBy] || "").toLowerCase();
        if (valA < valB) return -1 * direction;
        if (valA > valB) return  1 * direction;
        return 0;
      });
    }

    res.json({ success: true, data: result });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/tasks/stats
 *
 * Returns live statistics calculated from the current in-memory task array.
 * Numbers automatically reflect any task creation, update or deletion.
 */
function getStats(req, res, next) {
  try {
    const today = localToday();

    let completedTasks  = 0;
    let pendingTasks    = 0;
    let inProgressTasks = 0;
    let overdueTasks    = 0;
    let dueTodayTasks   = 0;
    let upcomingTasks   = 0;
    let highPriority    = 0;
    let mediumPriority  = 0;
    let lowPriority     = 0;
    const subjectMap    = {};

    for (const t of tasks) {
      // Status counts
      if (t.status === "Completed")   completedTasks++;
      else if (t.status === "Pending")     pendingTasks++;
      else if (t.status === "In Progress") inProgressTasks++;

      // Date distribution — only for incomplete tasks
      if (t.status !== "Completed") {
        if (t.dueDate < today)       overdueTasks++;
        else if (t.dueDate === today) dueTodayTasks++;
        else                          upcomingTasks++;
      }

      // Priority counts
      if (t.priority === "High")        highPriority++;
      else if (t.priority === "Medium") mediumPriority++;
      else if (t.priority === "Low")    lowPriority++;

      // Subject distribution
      subjectMap[t.subject] = (subjectMap[t.subject] || 0) + 1;
    }

    // Convert subject map to sorted array (highest count first)
    const subjectDistribution = Object.entries(subjectMap)
      .map(([subject, count]) => ({ subject, count }))
      .sort((a, b) => b.count - a.count);

    res.json({
      success: true,
      data: {
        totalTasks:      tasks.length,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        overdueTasks,
        dueTodayTasks,
        upcomingTasks,
        priorityDistribution: {
          high:   highPriority,
          medium: mediumPriority,
          low:    lowPriority
        },
        subjectDistribution
      }
    });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/tasks/upcoming
 *
 * Returns incomplete tasks whose due date is in the future,
 * sorted by nearest due date first.
 *
 * Query parameters
 * ─────────────────
 *   limit – maximum number of records to return (default: 10, max: 100)
 */
function getUpcoming(req, res, next) {
  try {
    const today = localToday();

    // Parse and validate limit
    const DEFAULT_LIMIT = 10;
    const MAX_LIMIT = 100;
    let limit = DEFAULT_LIMIT;

    if (req.query.limit !== undefined) {
      const parsed = Number(req.query.limit);
      if (!Number.isInteger(parsed) || parsed < 1) {
        return res.status(400).json({
          success: false,
          message: `limit must be a positive integer (max ${MAX_LIMIT})`
        });
      }
      limit = Math.min(parsed, MAX_LIMIT);
    }

    const upcoming = tasks
      .filter(t => t.status !== "Completed" && t.dueDate > today)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, limit);

    res.json({ success: true, data: upcoming });
  } catch (err) {
    next(err);
  }
}

/**
 * GET /api/tasks/:id
 *
 * Returns a single task by its integer ID.
 */
function getTaskById(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Task ID must be a positive integer"
      });
    }

    const task = tasks.find(t => t.id === id);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}

/**
 * POST /api/tasks
 *
 * Creates a new task.
 * Required: title, subject, priority, dueDate
 * Optional: description, status
 */
function createTask(req, res, next) {
  try {
    const body = req.body || {};
    const error = validateTask(body);
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }

    const now = new Date().toISOString();
    const task = {
      id:          tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
      title:       body.title.trim(),
      subject:     body.subject.trim(),
      description: (body.description || "").trim(),
      priority:    body.priority,
      dueDate:     body.dueDate,
      status:      ALLOWED_STATUSES.includes(body.status) ? body.status : "Pending",
      createdAt:   now,
      updatedAt:   now
    };

    tasks.push(task);
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
}

/**
 * PUT /api/tasks/:id
 *
 * Updates an existing task.
 * Supports partial updates — only supplied fields are changed.
 * id and createdAt are always preserved; updatedAt is always refreshed.
 */
function updateTask(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Task ID must be a positive integer"
      });
    }

    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    // Merge existing task with incoming body — id and createdAt are locked
    const merged = { ...tasks[index], ...req.body };
    const error = validateTask(merged);
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }

    tasks[index] = {
      ...merged,
      title:       merged.title.trim(),
      subject:     merged.subject.trim(),
      description: (merged.description || "").trim(),
      id:          tasks[index].id,          // locked
      createdAt:   tasks[index].createdAt,   // locked
      updatedAt:   new Date().toISOString()  // always refreshed
    };

    res.json({ success: true, data: tasks[index] });
  } catch (err) {
    next(err);
  }
}

/**
 * DELETE /api/tasks/:id
 *
 * Removes a task from the in-memory array.
 */
function deleteTask(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Task ID must be a positive integer"
      });
    }

    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Task not found" });
    }

    const deletedTask = tasks.splice(index, 1)[0];
    res.json({
      success: true,
      message: "Task deleted successfully",
      data: deletedTask
    });
  } catch (err) {
    next(err);
  }
}

// ── Exports ───────────────────────────────────────────────────────────────────

module.exports = {
  getTasks,
  getStats,
  getUpcoming,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
