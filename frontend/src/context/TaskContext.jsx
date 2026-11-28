import { createContext, useCallback, useEffect, useState } from "react";
import * as taskService from "../services/taskService";

export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /**
   * Fetch tasks from the backend.
   * Supports optional query parameters: { search, status, priority, subject, sortBy, order }
   */
  const refreshTasks = useCallback(async (params = {}) => {
    try {
      setLoading(true);
      setError("");
      const data = await taskService.getTasks(params);
      setTasks(data);
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || "Unable to load tasks. Is the backend running?";
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Load all tasks once on initial mount
  useEffect(() => {
    refreshTasks();
  }, [refreshTasks]);

  const addTask = useCallback(async (task) => {
    const created = await taskService.createTask(task);
    setTasks((current) => [created, ...current]);
    return created;
  }, []);

  const editTask = useCallback(async (id, updates) => {
    const updated = await taskService.updateTask(id, updates);
    setTasks((current) =>
      current.map((task) => (task.id === updated.id ? updated : task))
    );
    return updated;
  }, []);

  const removeTask = useCallback(async (id) => {
    await taskService.deleteTask(id);
    setTasks((current) => current.filter((task) => task.id !== Number(id)));
  }, []);

  const value = {
    tasks,
    loading,
    error,
    refreshTasks,
    addTask,
    editTask,
    removeTask
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}
