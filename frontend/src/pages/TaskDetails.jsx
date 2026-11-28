import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Pencil, CheckCircle2, Trash2 } from "lucide-react";
import useTasks from "../hooks/useTasks";
import TaskForm from "../components/tasks/TaskForm";

export default function TaskDetails() {
  const { id } = useParams();
  const { tasks, editTask, removeTask, loading } = useTasks();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [actionError, setActionError] = useState("");

  if (loading) return <p>Loading task...</p>;

  const task = tasks.find(item => item.id === Number(id));

  if (!task) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="mb-3">Task not found.</p>
        <Link to="/tasks" className="text-blue-700 hover:underline">Back to tasks</Link>
      </div>
    );
  }

  async function markCompleted() {
    try {
      setActionError("");
      await editTask(task.id, { ...task, status: "Completed" });
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not update the task.");
    }
  }

  async function handleDelete() {
    try {
      setActionError("");
      await removeTask(task.id);
      navigate("/tasks");
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not delete the task.");
    }
  }

  async function handleEdit(formData) {
    await editTask(task.id, formData);
    setEditing(false);
  }

  if (editing) {
    return (
      <section className="max-w-2xl">
        <button onClick={() => setEditing(false)} className="mb-4 flex items-center gap-1 text-sm text-blue-700">
          <ArrowLeft className="h-4 w-4" /> Cancel editing
        </button>
        <h1 className="mb-5 text-2xl font-bold">Edit Task</h1>
        <TaskForm initialData={task} onSubmit={handleEdit} submitLabel="Save Changes" />
      </section>
    );
  }

  return (
    <section className="max-w-2xl rounded-xl bg-white p-6 shadow-sm">
      <Link to="/tasks" className="flex items-center gap-1 text-sm text-blue-700">
        <ArrowLeft className="h-4 w-4" /> Back to tasks
      </Link>
      <h1 className="mt-4 text-2xl font-bold">{task.title}</h1>
      <p className="mt-2 text-slate-600">{task.description || "No description provided."}</p>

      <dl className="mt-5 space-y-2 text-sm">
        <div><strong>Subject:</strong> {task.subject}</div>
        <div><strong>Priority:</strong> {task.priority}</div>
        <div><strong>Due date:</strong> {task.dueDate}</div>
        <div><strong>Status:</strong> {task.status}</div>
        <div><strong>Created:</strong> {new Date(task.createdAt).toLocaleString()}</div>
      </dl>

      {actionError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{actionError}</p>}

      <div className="mt-6 flex flex-wrap gap-3">
        {task.status !== "Completed" && (
          <button onClick={markCompleted} className="flex items-center gap-1 rounded-lg bg-emerald-600 px-4 py-2 text-white hover:bg-emerald-700">
            <CheckCircle2 className="h-4 w-4" /> Mark completed
          </button>
        )}
        <button onClick={() => setEditing(true)} className="flex items-center gap-1 rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100">
          <Pencil className="h-4 w-4" /> Edit
        </button>
        <button onClick={handleDelete} className="flex items-center gap-1 rounded-lg border border-red-300 px-4 py-2 text-red-700 hover:bg-red-50">
          <Trash2 className="h-4 w-4" /> Delete task
        </button>
      </div>
    </section>
  );
}
