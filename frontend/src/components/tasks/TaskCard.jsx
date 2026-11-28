import { Link } from "react-router-dom";
import { CheckCircle2, Trash2, CalendarDays, AlertTriangle, ArrowRight } from "lucide-react";

const priorityStyles = {
  High: "bg-red-100 text-red-700 border-red-200",
  Medium: "bg-amber-100 text-amber-700 border-amber-200",
  Low: "bg-emerald-100 text-emerald-700 border-emerald-200"
};

const statusStyles = {
  Pending: "text-slate-600 bg-slate-100",
  "In Progress": "text-blue-700 bg-blue-50",
  Completed: "text-emerald-700 bg-emerald-50"
};

function localToday() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function TaskCard({ task, onComplete, onDelete }) {
  const completed = task.status === "Completed";
  const today = localToday();
  const isOverdue = !completed && task.dueDate < today;
  const isDueToday = !completed && task.dueDate === today;

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-xl border bg-white p-5 shadow-xs transition-all duration-200 hover:shadow-md ${
        isOverdue
          ? "border-red-300 ring-1 ring-red-100"
          : completed
          ? "border-slate-200 bg-slate-50/50"
          : "border-slate-200"
      }`}
    >
      <div>
        {/* Top bar: Subject and Badges */}
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 truncate">
            {task.subject}
          </span>
          <div className="flex shrink-0 items-center gap-1.5">
            {isOverdue && (
              <span className="flex items-center gap-1 rounded-full border border-red-300 bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-700">
                <AlertTriangle className="h-3 w-3" />
                Overdue
              </span>
            )}
            {isDueToday && (
              <span className="rounded-full border border-violet-200 bg-violet-100 px-2 py-0.5 text-xs font-semibold text-violet-700">
                Due Today
              </span>
            )}
            <span
              className={`rounded-full border px-2 py-0.5 text-xs font-medium ${
                priorityStyles[task.priority] || "bg-slate-100 text-slate-600"
              }`}
            >
              {task.priority}
            </span>
          </div>
        </div>

        {/* Task Title */}
        <Link
          to={`/tasks/${task.id}`}
          className={`mt-2 block font-semibold leading-snug hover:text-blue-700 ${
            completed ? "text-slate-400 line-through" : "text-slate-900"
          }`}
        >
          {task.title}
        </Link>

        {/* Short description if available */}
        {task.description && (
          <p className="mt-2 line-clamp-2 text-xs text-slate-500 leading-relaxed">
            {task.description}
          </p>
        )}
      </div>

      {/* Bottom bar: Dates & Actions */}
      <div className="mt-4 border-t border-slate-100 pt-3">
        <div className="flex items-center justify-between gap-2">
          {/* Due date */}
          <div
            className={`flex items-center gap-1.5 text-xs font-medium ${
              isOverdue ? "text-red-600 font-semibold" : "text-slate-500"
            }`}
          >
            <CalendarDays className="h-3.5 w-3.5" />
            <span>Due {task.dueDate}</span>
          </div>

          {/* Status pill */}
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${
              statusStyles[task.status] || "text-slate-600"
            }`}
          >
            {task.status}
          </span>
        </div>

        {/* Action buttons */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <Link
            to={`/tasks/${task.id}`}
            className="flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-800"
          >
            Details <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <div className="flex items-center gap-1.5">
            {!completed && onComplete && (
              <button
                type="button"
                onClick={() => onComplete(task)}
                className="flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-100 hover:border-emerald-400"
                title="Mark as completed"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Complete
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(task)}
                className="flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-xs font-medium text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                title="Delete task"
                aria-label="Delete task"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
