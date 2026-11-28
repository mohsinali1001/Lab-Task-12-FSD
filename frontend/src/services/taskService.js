import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" }
});

// ── Existing CRUD functions (unchanged) ───────────────────────────────────────

export const getTasks = async (params = {}) => {
  const response = await api.get("/tasks", { params });
  return response.data.data;
};

export const getTask = async (id) => {
  const response = await api.get(`/tasks/${id}`);
  return response.data.data;
};

export const createTask = async (task) => {
  const response = await api.post("/tasks", task);
  return response.data.data;
};

export const updateTask = async (id, task) => {
  const response = await api.put(`/tasks/${id}`, task);
  return response.data.data;
};

export const deleteTask = async (id) => {
  const response = await api.delete(`/tasks/${id}`);
  return response.data.data;
};

// ── New dashboard functions (Prompt 03) ───────────────────────────────────────

/**
 * Fetch live dashboard statistics.
 * Returns the data object from GET /api/tasks/stats
 */
export const getStats = async () => {
  const response = await api.get("/tasks/stats");
  return response.data.data;
};

/**
 * Fetch upcoming incomplete tasks sorted nearest-first.
 * Returns an array from GET /api/tasks/upcoming?limit=<n>
 */
export const getUpcoming = async (limit = 5) => {
  const response = await api.get("/tasks/upcoming", { params: { limit } });
  return response.data.data;
};

/**
 * Fetch the most recently created tasks.
 * Returns an array from GET /api/tasks?sortBy=createdAt&order=desc&limit
 * Note: the backend does not support a `limit` query param on /api/tasks,
 * so we slice client-side after receiving.
 */
export const getRecentTasks = async (limit = 5) => {
  const response = await api.get("/tasks", {
    params: { sortBy: "createdAt", order: "desc" }
  });
  return response.data.data.slice(0, limit);
};
