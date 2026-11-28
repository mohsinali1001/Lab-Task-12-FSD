import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onComplete, onDelete, emptyMessage = "No tasks found." }) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {tasks.map(task => (
        <TaskCard key={task.id} task={task} onComplete={onComplete} onDelete={onDelete} />
      ))}
    </div>
  );
}
