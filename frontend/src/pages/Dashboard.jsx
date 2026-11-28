import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ListChecks, Clock, CheckCircle2, AlertTriangle } from "lucide-react";
import useTasks from "../hooks/useTasks";
import PageHeader from "../components/common/PageHeader";

const statCards = [
  { key: "total", label: "Total", icon: ListChecks, color: "text-blue-700 bg-blue-50" },
  { key: "pending", label: "Pending", icon: Clock, color: "text-amber-700 bg-amber-50" },
  { key: "completed", label: "Completed", icon: CheckCircle2, color: "text-emerald-700 bg-emerald-50" },
  { key: "overdue", label: "Overdue", icon: AlertTriangle, color: "text-red-700 bg-red-50" }
];

function localToday() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function Dashboard() {
  const { tasks, loading, error } = useTasks();

  // useMemo: statistics are recalculated only when `tasks` changes
  const stats = useMemo(() => {
    const today = localToday();
    return {
      total: tasks.length,
      pending: tasks.filter(t => t.status === "Pending").length,
      completed: tasks.filter(t => t.status === "Completed").length,
      overdue: tasks.filter(t => t.status !== "Completed" && t.dueDate < today).length
    };
  }, [tasks]);

  const upcoming = useMemo(
    () =>
      tasks
        .filter(t => t.status !== "Completed")
        .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
        .slice(0, 5),
    [tasks]
  );

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="rounded-lg bg-red-50 p-3 text-red-700">{error}</p>;

  return (
    <section>
      <PageHeader title="Dashboard" subtitle="Overview of your academic tasks" />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map(({ key, label, icon: Icon, color }) => (
          <div key={key} className="rounded-xl bg-white p-4 shadow-sm">
            <div className={`inline-flex rounded-lg p-2 ${color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="mt-3 text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-bold">{stats[key]}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Upcoming tasks</h2>
          <Link to="/tasks" className="text-sm text-blue-700 hover:underline">View all</Link>
        </div>
        {upcoming.length === 0 ? (
          <p className="rounded-xl bg-white p-6 text-slate-500 shadow-sm">Nothing pending. Great job!</p>
        ) : (
          <ul className="divide-y divide-slate-100 rounded-xl bg-white shadow-sm">
            {upcoming.map(task => (
              <li key={task.id} className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <Link to={`/tasks/${task.id}`} className="block truncate font-medium hover:text-blue-700">
                    {task.title}
                  </Link>
                  <p className="text-xs text-slate-500">{task.subject}</p>
                </div>
                <span className="shrink-0 text-sm text-slate-500">{task.dueDate}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
