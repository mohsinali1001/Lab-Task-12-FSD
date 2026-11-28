import { useMemo, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Plus, Search } from "lucide-react";
import useTasks from "../hooks/useTasks";
import PageHeader from "../components/common/PageHeader";
import TaskList from "../components/tasks/TaskList";

export default function Tasks() {
  const { tasks, editTask, removeTask, loading, error: loadError } = useTasks();

  // useState: search text, filters and an action error message
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [actionError, setActionError] = useState("");

  // useMemo: derived list; recomputed only when tasks/search/filters change
  const visibleTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter(task => {
      const matchesText =
        task.title.toLowerCase().includes(query) ||
        task.subject.toLowerCase().includes(query);
      const matchesStatus = status === "All" || task.status === status;
      const matchesPriority = priority === "All" || task.priority === priority;
      return matchesText && matchesStatus && matchesPriority;
    });
  }, [tasks, search, status, priority]);

  // useCallback: stable handlers passed down to TaskCard
  const handleComplete = useCallback(async (task) => {
    try {
      setActionError("");
      await editTask(task.id, { ...task, status: "Completed" });
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not update the task.");
    }
  }, [editTask]);

  const handleDelete = useCallback(async (id) => {
    try {
      setActionError("");
      await removeTask(id);
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not delete the task.");
    }
  }, [removeTask]);

  if (loading) return <p>Loading tasks...</p>;
  if (loadError) return <p className="rounded-lg bg-red-50 p-3 text-red-700">{loadError}</p>;

  const selectClass = "rounded-lg border border-slate-300 bg-white px-3 py-2";

  return (
    <section>
      <PageHeader
        title="All Tasks"
        subtitle={`${visibleTasks.length} of ${tasks.length} tasks shown`}
        action={
          <Link to="/tasks/new" className="flex items-center gap-1 rounded-lg bg-blue-700 px-3 py-2 text-sm text-white hover:bg-blue-800">
            <Plus className="h-4 w-4" /> New task
          </Link>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by title or subject"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-3"
          />
        </div>
        <select value={status} onChange={e => setStatus(e.target.value)} className={selectClass} aria-label="Filter by status">
          <option value="All">All statuses</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <select value={priority} onChange={e => setPriority(e.target.value)} className={selectClass} aria-label="Filter by priority">
          <option value="All">All priorities</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </div>

      {actionError && <p className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{actionError}</p>}

      <TaskList
        tasks={visibleTasks}
        onComplete={handleComplete}
        onDelete={handleDelete}
        emptyMessage="No matching tasks found."
      />
    </section>
  );
}
