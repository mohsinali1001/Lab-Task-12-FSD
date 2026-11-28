const tasks = require("../data/tasks");

const allowedPriorities = ["Low", "Medium", "High"];
const allowedStatuses = ["Pending", "In Progress", "Completed"];

function validateTask(body) {
  const { title, subject, priority, dueDate, status } = body;

  if (!title || typeof title !== "string" || !title.trim()) return "Title is required";
  if (!subject || typeof subject !== "string" || !subject.trim()) return "Subject is required";
  if (!priority || !allowedPriorities.includes(priority)) {
    return "Priority must be Low, Medium or High";
  }
  if (status && !allowedStatuses.includes(status)) {
    return "Status must be Pending, In Progress or Completed";
  }
  if (!dueDate || Number.isNaN(Date.parse(dueDate))) {
    return "A valid due date is required";
  }
  return null;
}

// GET /api/tasks
function getTasks(req, res) {
  res.json({ success: true, data: tasks });
}

// GET /api/tasks/:id
function getTaskById(req, res) {
  const task = tasks.find(item => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.json({ success: true, data: task });
}

// POST /api/tasks
function createTask(req, res) {
  const error = validateTask(req.body || {});
  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  const task = {
    id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
    title: req.body.title.trim(),
    subject: req.body.subject.trim(),
    description: (req.body.description || "").trim(),
    priority: req.body.priority,
    dueDate: req.body.dueDate,
    status: req.body.status || "Pending",
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  res.status(201).json({ success: true, data: task });
}

// PUT /api/tasks/:id
function updateTask(req, res) {
  const index = tasks.findIndex(item => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  const merged = { ...tasks[index], ...req.body };
  const error = validateTask(merged);

  if (error) {
    return res.status(400).json({ success: false, message: error });
  }

  tasks[index] = {
    ...merged,
    title: merged.title.trim(),
    subject: merged.subject.trim(),
    description: (merged.description || "").trim(),
    id: tasks[index].id,
    createdAt: tasks[index].createdAt
  };

  res.json({ success: true, data: tasks[index] });
}

// DELETE /api/tasks/:id
function deleteTask(req, res) {
  const index = tasks.findIndex(item => item.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  const deletedTask = tasks.splice(index, 1)[0];
  res.json({
    success: true,
    message: "Task deleted successfully",
    data: deletedTask
  });
}

module.exports = {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};
