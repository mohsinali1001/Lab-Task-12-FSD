import { Link } from "react-router-dom";
import { CalendarDays } from "lucide-react";

const priorityStyles = {
  High:   "bg-red-100 text-red-700",
  Medium: "bg-amber-100 text-amber-700",
  Low:    "bg-emerald-100 text-emerald-700"
};

const statusStyles = {
  Pending:       "bg-slate-100 text-slate-600",
  "In Progress": "bg-blue-100 text-blue-700",
  Completed:     "bg-emerald-100 text-emerald-700"
};

/**
 * RecentTaskItem — a row in the Recent Tasks list.
 *
 * Props:
 *   task – task object
 */
export default function RecentTaskItem({ task }) {
  return (
    <li className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors">
      {/* Title + subject */}
      <div className="min-w-0 flex-1">
        <Link
          to={`/tasks/${task.id}`}
          className={`block truncate text-sm font-medium hover:text-blue-700 ${
            task.status === "Completed" ? "text-slate-400 line-through" : "text-slate-800"
          }`}
        >
          {task.title}
        </Link>
        <p className="mt-0.5 truncate text-xs text-slate-400">{task.subject}</p>
      </div>

      {/* Status badge */}
      <span className={`hidden shrink-0 rounded-full px-2 py-0.5 text-xs font-medium sm:inline-block ${statusStyles[task.status] || "bg-slate-100 text-slate-600"}`}>
        {task.status}
      </span>

      {/* Priority badge */}
      <span className={`hidden shrink-0 rounded-full px-2 py-0.5 text-xs font-medium lg:inline-block ${priorityStyles[task.priority] || "bg-slate-100 text-slate-600"}`}>
        {task.priority}
      </span>

      {/* Due date */}
      <span className="flex shrink-0 items-center gap-1 text-xs text-slate-400">
        <CalendarDays className="h-3.5 w-3.5" />
        {task.dueDate}
      </span>
    </li>
  );
}
