import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import TaskForm from "../components/tasks/TaskForm";
import PageHeader from "../components/common/PageHeader";
import useTasks from "../hooks/useTasks";
import { useToast } from "../context/ToastContext";

export default function AddTask() {
  const { addTask } = useTasks();
  const { showToast } = useToast();
  const navigate = useNavigate();

  async function handleCreate(formData) {
    const created = await addTask(formData);
    showToast(`Task "${created.title}" created successfully!`, "success");
    // Navigate to the newly created task's details page
    navigate(`/tasks/${created.id}`);
  }

  return (
    <section className="mx-auto max-w-2xl">
      <div className="mb-4">
        <Link
          to="/tasks"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to All Tasks
        </Link>
      </div>

      <PageHeader
        title="Add Academic Task"
        subtitle="Create a new task, assignment or lab project"
      />

      <TaskForm
        onSubmit={handleCreate}
        onCancel={() => navigate("/tasks")}
        submitLabel="Create Task"
      />
    </section>
  );
}
