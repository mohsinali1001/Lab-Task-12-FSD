import TaskCard from "./TaskCard";
import { Inbox } from "lucide-react";

export default function TaskList({
  tasks = [],
  onComplete,
  onDelete,
  emptyMessage = "No matching tasks found."
}) {
  if (!tasks || tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center shadow-xs">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <Inbox className="h-6 w-6" />
        </div>
        <p className="mt-3 text-sm font-medium text-slate-700">{emptyMessage}</p>
        <p className="mt-1 text-xs text-slate-400">Try adjusting your search or active filters.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onComplete={onComplete}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
