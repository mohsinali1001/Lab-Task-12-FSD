import { createContext, useCallback, useEffect, useState } from "react";
import * as taskService from "../services/taskService";

export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useCallback: stable function reference (used as an effect dependency below)
  const refreshTasks = useCallback(async () => {
    try {
      setError("");
      const data = await taskService.getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  // useEffect: load tasks from the API once when the provider mounts
  useEffect(() => {
    refreshTasks();
  }, [refreshTasks]);

  const addTask = useCallback(async (task) => {
    const created = await taskService.createTask(task);
    setTasks(current => [...current, created]);
    return created;
  }, []);

  const editTask = useCallback(async (id, updates) => {
    const updated = await taskService.updateTask(id, updates);
    setTasks(current => current.map(task => (task.id === updated.id ? updated : task)));
    return updated;
  }, []);

  const removeTask = useCallback(async (id) => {
    await taskService.deleteTask(id);
    setTasks(current => current.filter(task => task.id !== Number(id)));
  }, []);

  const value = {
    tasks, loading, error, refreshTasks,
    addTask, editTask, removeTask
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}
