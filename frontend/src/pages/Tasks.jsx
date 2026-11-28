import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  X,
  Filter,
  ArrowUpDown,
  RotateCcw,
  CalendarDays
} from "lucide-react";

import * as taskService from "../services/taskService";
import useTasks from "../hooks/useTasks";
import { useToast } from "../context/ToastContext";
import PageHeader from "../components/common/PageHeader";
import TaskList from "../components/tasks/TaskList";
import ConfirmModal from "../components/common/ConfirmModal";
import LoadingSpinner from "../components/dashboard/LoadingSpinner";
import ErrorState from "../components/dashboard/ErrorState";

const SORT_OPTIONS = [
  { label: "Due Date", value: "dueDate" },
  { label: "Date Created", value: "createdAt" },
  { label: "Priority", value: "priority" },
  { label: "Title", value: "title" }
];

export default function Tasks() {
  const { editTask, removeTask } = useTasks();
  const { showToast } = useToast();

  // Search input state and debounced value
  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Filters and sorting state
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [subject, setSubject] = useState("All");
  const [sortBy, setSortBy] = useState("dueDate");
  const [order, setOrder] = useState("asc");

  // Server-side tasks data and request lifecycle states
  const [taskList, setTaskList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  // Subjects derived from database / master list for the filter dropdown
  const [availableSubjects, setAvailableSubjects] = useState([]);

  // Delete confirmation modal state
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // useRef: auto-focus the search input on page mount
  const searchInputRef = useRef(null);
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  // useEffect: debounce searchInput by 350ms so an API request is not sent on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Load subject list once for dynamic subject filter options
  useEffect(() => {
    async function loadSubjectOptions() {
      try {
        const stats = await taskService.getStats();
        if (stats && stats.subjectDistribution) {
          setAvailableSubjects(stats.subjectDistribution.map((s) => s.subject));
        }
      } catch (err) {
        // Fallback: silently ignore if stats endpoint has an issue
      }
    }
    loadSubjectOptions();
  }, []);

  // useCallback: construct backend query parameters and fetch filtered tasks
  const fetchFilteredTasks = useCallback(async () => {
    try {
      setIsLoading(true);
      setFetchError("");

      const params = {};
      if (debouncedQuery) params.search = debouncedQuery;
      if (status !== "All") params.status = status;
      if (priority !== "All") params.priority = priority;
      if (subject !== "All") params.subject = subject;
      if (sortBy) params.sortBy = sortBy;
      if (order) params.order = order;

      const data = await taskService.getTasks(params);
      setTaskList(data);
    } catch (err) {
      setFetchError(
        err.response?.data?.message || "Failed to load tasks from server."
      );
    } finally {
      setIsLoading(false);
    }
  }, [debouncedQuery, status, priority, subject, sortBy, order]);

  // useEffect: trigger server fetch whenever search, filter, or sort options change
  useEffect(() => {
    fetchFilteredTasks();
  }, [fetchFilteredTasks]);

  // useMemo: check how many active filters are applied (for UI badge)
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (debouncedQuery) count++;
    if (status !== "All") count++;
    if (priority !== "All") count++;
    if (subject !== "All") count++;
    if (sortBy !== "dueDate" || order !== "asc") count++;
    return count;
  }, [debouncedQuery, status, priority, subject, sortBy, order]);

  // useCallback: reset all search and filters back to defaults
  const handleClearFilters = useCallback(() => {
    setSearchInput("");
    setDebouncedQuery("");
    setStatus("All");
    setPriority("All");
    setSubject("All");
    setSortBy("dueDate");
    setOrder("asc");
  }, []);

  // Quick action: mark task as completed
  const handleComplete = useCallback(
    async (task) => {
      try {
        await editTask(task.id, { ...task, status: "Completed" });
        showToast(`"${task.title}" marked as Completed!`, "success");
        // Update local list
        setTaskList((prev) =>
          prev.map((t) => (t.id === task.id ? { ...t, status: "Completed" } : t))
        );
      } catch (err) {
        showToast(
          err.response?.data?.message || "Could not update task.",
          "error"
        );
      }
    },
    [editTask, showToast]
  );

  // Trigger delete confirmation modal
  const handleRequestDelete = useCallback((task) => {
    setTaskToDelete(task);
  }, []);

  // Confirm delete handler
  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    setIsDeleting(true);
    try {
      await removeTask(taskToDelete.id);
      showToast(`Task "${taskToDelete.title}" deleted.`, "success");
      setTaskList((prev) => prev.filter((t) => t.id !== taskToDelete.id));
      setTaskToDelete(null);
    } catch (err) {
      showToast(
        err.response?.data?.message || "Could not delete task.",
        "error"
      );
    } finally {
      setIsDeleting(false);
    }
  };

  const selectClass =
    "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition-colors focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600";

  return (
    <section>
      {/* Page Header with Task Count */}
      <PageHeader
        title="All Tasks"
        subtitle={
          isLoading
            ? "Loading tasks..."
            : `${taskList.length} ${
                taskList.length === 1 ? "task" : "tasks"
              } matching criteria`
        }
        action={
          <Link
            to="/tasks/new"
            className="flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-800"
          >
            <Plus className="h-4 w-4" /> New Task
          </Link>
        }
      />

      {/* Search Bar & Filter Controls Container */}
      <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3">
        {/* Row 1: Search Input & Order Toggle */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by title, subject, or description..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-9 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => setSearchInput("")}
                className="absolute right-2.5 top-2.5 rounded-md p-1 text-slate-400 hover:text-slate-600"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Sort By & Order Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 hidden lg:inline">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={selectClass}
                aria-label="Sort by field"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setOrder((prev) => (prev === "asc" ? "desc" : "asc"))}
              className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              title={`Switch to ${order === "asc" ? "Descending" : "Ascending"}`}
            >
              <ArrowUpDown className="h-4 w-4 text-slate-500" />
              <span className="hidden sm:inline uppercase text-xs">
                {order === "asc" ? "Asc" : "Desc"}
              </span>
            </button>
          </div>
        </div>

        {/* Row 2: Filters (Status, Priority, Subject) & Reset */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-slate-400 mr-1">
              <Filter className="h-3.5 w-3.5" /> Filters:
            </span>

            {/* Status Filter */}
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={selectClass}
              aria-label="Filter by status"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

            {/* Priority Filter */}
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className={selectClass}
              aria-label="Filter by priority"
            >
              <option value="All">All Priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

            {/* Dynamic Subject Filter */}
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={selectClass}
              aria-label="Filter by subject"
            >
              <option value="All">All Subjects</option>
              {availableSubjects.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          {/* Reset Filters Button */}
          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800 hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset all filters ({activeFiltersCount})
            </button>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      {isLoading ? (
        <LoadingSpinner message="Fetching tasks from server..." />
      ) : fetchError ? (
        <ErrorState message={fetchError} />
      ) : (
        <TaskList
          tasks={taskList}
          onComplete={handleComplete}
          onDelete={handleRequestDelete}
          emptyMessage="No tasks match your search and filter criteria."
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        title="Delete Academic Task?"
        message={`Are you sure you want to delete "${taskToDelete?.title}"? This action removes the task from the in-memory array.`}
        confirmText="Yes, Delete"
        cancelText="Cancel"
        confirmVariant="danger"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </section>
  );
}
