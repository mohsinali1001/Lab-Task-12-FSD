import { Link } from "react-router-dom";
import { CheckCircle2, Trash2, CalendarDays } from "lucide-react";

const priorityStyles = {
  High: "bg-red-100 text-red-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-green-100 text-green-700"
};

const statusStyles = {
  Pending: "text-slate-600",
  "In Progress": "text-blue-700",
  Completed: "text-emerald-700"
};

export default function TaskCard({ task, onComplete, onDelete }) {
  const completed = task.status === "Completed";

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-slate-500">{task.subject}</p>
          <Link
            to={`/tasks/${task.id}`}
            className={`mt-1 block truncate font-semibold hover:text-blue-700 ${completed ? "text-slate-400 line-through" : ""}`}
          >
            {task.title}
          </Link>
          <p className="mt-2 flex items-center gap-1 text-sm text-slate-500">
            <CalendarDays className="h-4 w-4" /> Due: {task.dueDate}
          </p>
        </div>
        <span className={`rounded-full px-2 py-1 text-xs font-medium ${priorityStyles[task.priority] || "bg-slate-100"}`}>
          {task.priority}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <span className={`text-sm font-medium ${statusStyles[task.status] || ""}`}>{task.status}</span>
        <div className="flex gap-2">
          {!completed && (
            <button
              onClick={() => onComplete(task)}
              className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-sm text-white hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4" /> Complete
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            className="flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100"
          >
            <Trash2 className="h-4 w-4" /> Delete
          </button>
        </div>
      </div>
    </article>
  );
}
