import { useState, useEffect, useCallback } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  CheckCircle2,
  Trash2,
  CalendarDays,
  Clock,
  BookOpen,
  Tag,
  AlertTriangle,
  RotateCcw
} from "lucide-react";

import * as taskService from "../services/taskService";
import useTasks from "../hooks/useTasks";
import { useToast } from "../context/ToastContext";
import TaskForm from "../components/tasks/TaskForm";
import ConfirmModal from "../components/common/ConfirmModal";
import LoadingSpinner from "../components/dashboard/LoadingSpinner";
import ErrorState from "../components/dashboard/ErrorState";

const priorityStyles = {
  High: "bg-red-100 text-red-700 border-red-200",
  Medium: "bg-amber-100 text-amber-700 border-amber-200",
  Low: "bg-emerald-100 text-emerald-700 border-emerald-200"
};

const statusStyles = {
  Pending: "text-slate-600 bg-slate-100 border-slate-200",
  "In Progress": "text-blue-700 bg-blue-50 border-blue-200",
  Completed: "text-emerald-700 bg-emerald-50 border-emerald-200"
};

function localToday() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { editTask, removeTask } = useTasks();
  const { showToast } = useToast();

  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const [isEditing, setIsEditing] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // useCallback: fetch task details directly from the server using GET /api/tasks/:id
  const fetchTaskDetails = useCallback(async () => {
    // Validate ID format before sending
    const numId = Number(id);
    if (!Number.isInteger(numId) || numId <= 0) {
      setFetchError("Invalid task ID. Task IDs must be positive integers.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setFetchError("");
      const data = await taskService.getTask(id);
      setTask(data);
    } catch (err) {
      if (err.response?.status === 404) {
        setFetchError("Task not found. It may have been deleted or never existed.");
      } else {
        setFetchError(
          err.response?.data?.message || "Failed to load task details from server."
        );
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTaskDetails();
  }, [fetchTaskDetails]);

  // Handler: mark completed
  async function handleMarkCompleted() {
    if (!task) return;
    setIsCompleting(true);
    try {
      const updated = await editTask(task.id, { ...task, status: "Completed" });
      setTask(updated);
      showToast(`Task "${task.title}" marked as Completed!`, "success");
    } catch (err) {
      showToast(err.response?.data?.message || "Could not complete task.", "error");
    } finally {
      setIsCompleting(false);
    }
  }

  // Handler: save edits
  async function handleEditSubmit(formData) {
    if (!task) return;
    const updated = await editTask(task.id, formData);
    setTask(updated);
    setIsEditing(false);
    showToast("Task updated successfully!", "success");
  }

  // Handler: confirm delete
  async function handleConfirmDelete() {
    if (!task) return;
    setIsDeleting(true);
    try {
      await removeTask(task.id);
      showToast(`Task "${task.title}" deleted successfully.`, "success");
      navigate("/tasks");
    } catch (err) {
      showToast(err.response?.data?.message || "Could not delete task.", "error");
      setIsDeleting(false);
    }
  }

  if (loading) {
    return <LoadingSpinner message="Loading task details..." />;
  }

  if (fetchError || !task) {
    return (
      <section className="mx-auto max-w-2xl py-6">
        <div className="mb-4">
          <Link
            to="/tasks"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" /> Back to All Tasks
          </Link>
        </div>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center shadow-xs">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <h2 className="mt-3 text-lg font-semibold text-red-900">Task Error</h2>
          <p className="mt-1 text-sm text-red-700">{fetchError || "Task not found."}</p>
          <div className="mt-5">
            <Link
              to="/tasks"
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Return to All Tasks
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const completed = task.status === "Completed";
  const today = localToday();
  const isOverdue = !completed && task.dueDate < today;
  const isDueToday = !completed && task.dueDate === today;

  // Format timestamps nicely
  const formattedCreated = task.createdAt
    ? new Date(task.createdAt).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    : "—";

  const formattedUpdated = task.updatedAt
    ? new Date(task.updatedAt).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short"
      })
    : formattedCreated;

  if (isEditing) {
    return (
      <section className="mx-auto max-w-2xl">
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" /> Cancel Editing
          </button>
          <span className="text-xs text-slate-400">Task #{task.id}</span>
        </div>

        <h1 className="mb-4 text-2xl font-bold tracking-tight text-slate-900">
          Edit Academic Task
        </h1>

        <TaskForm
          initialData={task}
          onSubmit={handleEditSubmit}
          onCancel={() => setIsEditing(false)}
          submitLabel="Save Changes"
        />
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl">
      {/* Navigation breadcrumb */}
      <div className="mb-4 flex items-center justify-between">
        <Link
          to="/tasks"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Tasks
        </Link>
        <span className="text-xs font-mono text-slate-400">ID: #{task.id}</span>
      </div>

      {/* Main Details Card */}
      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {/* Card Header */}
        <div className="border-b border-slate-100 p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              {task.subject}
            </span>
            <div className="flex items-center gap-2">
              {isOverdue && (
                <span className="flex items-center gap-1 rounded-full border border-red-300 bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                  <AlertTriangle className="h-3.5 w-3.5" /> Overdue
                </span>
              )}
              {isDueToday && (
                <span className="rounded-full border border-violet-200 bg-violet-100 px-2.5 py-0.5 text-xs font-semibold text-violet-700">
                  Due Today
                </span>
              )}
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                  priorityStyles[task.priority] || "bg-slate-100 text-slate-600"
                }`}
              >
                {task.priority} Priority
              </span>
              <span
                className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                  statusStyles[task.status] || "bg-slate-100 text-slate-600"
                }`}
              >
                {task.status}
              </span>
            </div>
          </div>

          <h1
            className={`mt-3 text-2xl font-bold tracking-tight md:text-3xl ${
              completed ? "text-slate-400 line-through" : "text-slate-900"
            }`}
          >
            {task.title}
          </h1>

          {/* Due date callout */}
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
            <CalendarDays
              className={`h-4 w-4 ${isOverdue ? "text-red-600" : "text-slate-400"}`}
            />
            <span>
              Due Date:{" "}
              <strong className={isOverdue ? "text-red-700 font-semibold" : ""}>
                {task.dueDate}
              </strong>
            </span>
          </div>
        </div>

        {/* Description Section */}
        <div className="p-6 md:p-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Description & Notes
          </h2>
          <div className="mt-3 text-sm leading-relaxed text-slate-700 whitespace-pre-wrap">
            {task.description ? (
              task.description
            ) : (
              <p className="italic text-slate-400">No description provided for this task.</p>
            )}
          </div>

          {/* Metadata Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-slate-100 bg-slate-50/60 p-4 sm:grid-cols-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-slate-400 shrink-0" />
              <span>
                Created: <strong className="text-slate-700">{formattedCreated}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4 text-slate-400 shrink-0" />
              <span>
                Last Updated: <strong className="text-slate-700">{formattedUpdated}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/40 p-4 md:px-8">
          <div>
            {!completed && (
              <button
                type="button"
                disabled={isCompleting}
                onClick={handleMarkCompleted}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-xs hover:bg-emerald-700 disabled:opacity-50"
              >
                <CheckCircle2 className="h-4 w-4" /> Mark Completed
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-xs"
            >
              <Pencil className="h-4 w-4 text-slate-500" /> Edit
            </button>
            <button
              type="button"
              onClick={() => setIsDeleteModalOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 hover:border-red-300 shadow-xs"
            >
              <Trash2 className="h-4 w-4" /> Delete Task
            </button>
          </div>
        </div>
      </article>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete Academic Task?"
        message={`Are you sure you want to permanently delete "${task.title}"? This action cannot be undone.`}
        confirmText="Yes, Delete"
        cancelText="Cancel"
        confirmVariant="danger"
        isLoading={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
      />
    </section>
  );
}
