import { Link } from "react-router-dom";
import { CalendarDays, ArrowRight } from "lucide-react";

const priorityStyles = {
  High:   "bg-red-100 text-red-700",
  Medium: "bg-amber-100 text-amber-700",
  Low:    "bg-emerald-100 text-emerald-700"
};

const statusStyles = {
  Pending:       "text-slate-500",
  "In Progress": "text-blue-600",
  Completed:     "text-emerald-600"
};

/**
 * UpcomingTaskItem — a single row in the Upcoming Tasks list.
 *
 * Props:
 *   task – task object with id, title, subject, priority, dueDate, status
 */
export default function UpcomingTaskItem({ task }) {
  return (
    <li className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 transition-colors">
      {/* Left: title + subject */}
      <div className="min-w-0 flex-1">
        <Link
          to={`/tasks/${task.id}`}
          className="block truncate text-sm font-medium text-slate-800 hover:text-blue-700"
        >
          {task.title}
        </Link>
        <p className="mt-0.5 truncate text-xs text-slate-400">{task.subject}</p>
      </div>

      {/* Priority badge */}
      <span className={`hidden shrink-0 rounded-full px-2 py-0.5 text-xs font-medium sm:inline-block ${priorityStyles[task.priority] || "bg-slate-100 text-slate-600"}`}>
        {task.priority}
      </span>

      {/* Due date */}
      <span className="flex shrink-0 items-center gap-1 text-xs text-slate-400">
        <CalendarDays className="h-3.5 w-3.5" />
        {task.dueDate}
      </span>

      {/* Arrow link */}
      <Link to={`/tasks/${task.id}`} className="shrink-0 text-slate-300 hover:text-blue-600">
        <ArrowRight className="h-4 w-4" />
      </Link>
    </li>
  );
}
