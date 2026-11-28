import { useNavigate } from "react-router-dom";
import TaskForm from "../components/tasks/TaskForm";
import PageHeader from "../components/common/PageHeader";
import useTasks from "../hooks/useTasks";

export default function AddTask() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  async function handleCreate(formData) {
    await addTask(formData);
    navigate("/tasks");
  }

  return (
    <section className="mx-auto max-w-2xl">
      <PageHeader title="Add New Task" subtitle="Create a task for a course or subject" />
      <TaskForm onSubmit={handleCreate} submitLabel="Create Task" />
    </section>
  );
}
