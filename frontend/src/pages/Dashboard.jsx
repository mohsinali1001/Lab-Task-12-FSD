import { useEffect, useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  ListChecks, CheckCircle2, Clock, Loader2,
  AlertTriangle, CalendarClock, Plus, CalendarDays,
  BookOpen, TrendingUp
} from "lucide-react";

import * as taskService from "../services/taskService";
import PageHeader from "../components/common/PageHeader";
import StatCard from "../components/dashboard/StatCard";
import ProgressOverview from "../components/dashboard/ProgressOverview";
import PriorityDistribution from "../components/dashboard/PriorityDistribution";
import SubjectDistribution from "../components/dashboard/SubjectDistribution";
import UpcomingTaskItem from "../components/dashboard/UpcomingTaskItem";
import RecentTaskItem from "../components/dashboard/RecentTaskItem";
import EmptyState from "../components/dashboard/EmptyState";
import LoadingSpinner from "../components/dashboard/LoadingSpinner";
import ErrorState from "../components/dashboard/ErrorState";

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Returns today's date formatted as a readable string, e.g. "Saturday, 28 Nov 2026" */
function formatToday() {
  return new Date().toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "short", year: "numeric"
  });
}

// ── Stat card configuration ───────────────────────────────────────────────────

const STAT_CARDS = [
  {
    key: "totalTasks",
    label: "Total Tasks",
    icon: ListChecks,
    colorClass: "bg-blue-100 text-blue-700",
    accent: "border-blue-500"
  },
  {
    key: "completedTasks",
    label: "Completed",
    icon: CheckCircle2,
    colorClass: "bg-emerald-100 text-emerald-700",
    accent: "border-emerald-500"
  },
  {
    key: "pendingTasks",
    label: "Pending",
    icon: Clock,
    colorClass: "bg-amber-100 text-amber-700",
    accent: "border-amber-400"
  },
  {
    key: "inProgressTasks",
    label: "In Progress",
    icon: Loader2,
    colorClass: "bg-blue-50 text-blue-500",
    accent: "border-blue-400"
  },
  {
    key: "overdueTasks",
    label: "Overdue",
    icon: AlertTriangle,
    colorClass: "bg-red-100 text-red-700",
    accent: "border-red-500"
  },
  {
    key: "dueTodayTasks",
    label: "Due Today",
    icon: CalendarClock,
    colorClass: "bg-violet-100 text-violet-700",
    accent: "border-violet-500"
  }
];

// ── Dashboard component ───────────────────────────────────────────────────────

export default function Dashboard() {
  // useState: separate loading/error/data state for stats and task lists
  const [stats, setStats]             = useState(null);
  const [upcoming, setUpcoming]       = useState([]);
  const [recentTasks, setRecentTasks] = useState([]);
  const [statsLoading, setStatsLoading]     = useState(true);
  const [upcomingLoading, setUpcomingLoading] = useState(true);
  const [recentLoading, setRecentLoading]     = useState(true);
  const [statsError, setStatsError]     = useState("");
  const [upcomingError, setUpcomingError] = useState("");
  const [recentError, setRecentError]     = useState("");

  // useCallback: stable fetch functions used as useEffect dependencies
  const fetchStats = useCallback(async () => {
    try {
      setStatsError("");
      const data = await taskService.getStats();
      setStats(data);
    } catch (err) {
      setStatsError(err.response?.data?.message || "Could not load statistics. Is the backend running?");
    } finally {
      setStatsLoading(false);
    }
  }, []);

  const fetchUpcoming = useCallback(async () => {
    try {
      setUpcomingError("");
      const data = await taskService.getUpcoming(5);
      setUpcoming(data);
    } catch (err) {
      setUpcomingError(err.response?.data?.message || "Could not load upcoming tasks.");
    } finally {
      setUpcomingLoading(false);
    }
  }, []);

  const fetchRecent = useCallback(async () => {
    try {
      setRecentError("");
      const data = await taskService.getRecentTasks(5);
      setRecentTasks(data);
    } catch (err) {
      setRecentError(err.response?.data?.message || "Could not load recent tasks.");
    } finally {
      setRecentLoading(false);
    }
  }, []);

  // useEffect: fetch all three data sets concurrently when the page mounts
  useEffect(() => {
    fetchStats();
    fetchUpcoming();
    fetchRecent();
  }, [fetchStats, fetchUpcoming, fetchRecent]);

  // useMemo: derived values calculated only when stats changes
  const completionPercent = useMemo(() => {
    if (!stats || stats.totalTasks === 0) return 0;
    return Math.round((stats.completedTasks / stats.totalTasks) * 100);
  }, [stats]);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <section>
      {/* Page header */}
      <PageHeader
        title="Dashboard"
        subtitle={`${formatToday()} · Academic Task Overview`}
        action={
          <Link
            to="/tasks/new"
            className="flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-800"
          >
            <Plus className="h-4 w-4" />
            Add Task
          </Link>
        }
      />

      {/* ── Statistics cards ── */}
      {statsLoading ? (
        <LoadingSpinner message="Loading statistics..." />
      ) : statsError ? (
        <ErrorState message={statsError} />
      ) : (
        <>
          {/* 6-card grid: 2 cols on mobile, 3 on tablet, 6 on wide desktop */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
            {STAT_CARDS.map(({ key, label, icon, colorClass, accent }) => (
              <StatCard
                key={key}
                label={label}
                value={stats?.[key] ?? 0}
                icon={icon}
                colorClass={colorClass}
                accent={accent}
              />
            ))}
          </div>

          {/* ── Second row: progress + priority + subject ── */}
          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            {/* Progress overview spans 1 column */}
            <ProgressOverview
              completed={stats?.completedTasks ?? 0}
              total={stats?.totalTasks ?? 0}
            />

            {/* Priority distribution */}
            <PriorityDistribution
              distribution={stats?.priorityDistribution}
              total={stats?.totalTasks ?? 0}
            />

            {/* Subject distribution */}
            <SubjectDistribution
              subjects={stats?.subjectDistribution ?? []}
              total={stats?.totalTasks ?? 0}
            />
          </div>
        </>
      )}

      {/* ── Bottom row: upcoming + recent tasks ── */}
      <div className="mt-5 grid gap-5 lg:grid-cols-2">

        {/* Upcoming Tasks */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-blue-600" />
              <h2 className="text-sm font-semibold text-slate-700">Upcoming Tasks</h2>
            </div>
            <Link to="/tasks" className="text-xs font-medium text-blue-600 hover:underline">
              View all
            </Link>
          </div>

          {upcomingLoading ? (
            <LoadingSpinner message="Loading upcoming tasks..." />
          ) : upcomingError ? (
            <div className="p-5"><ErrorState message={upcomingError} /></div>
          ) : upcoming.length === 0 ? (
            <div className="p-5">
              <EmptyState
                icon={CheckCircle2}
                title="All caught up!"
                message="No upcoming tasks — great work."
              />
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {upcoming.map(task => (
                <UpcomingTaskItem key={task.id} task={task} />
              ))}
            </ul>
          )}
        </div>

        {/* Recent Tasks */}
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-emerald-600" />
              <h2 className="text-sm font-semibold text-slate-700">Recently Added</h2>
            </div>
            <Link to="/tasks" className="text-xs font-medium text-blue-600 hover:underline">
              View all
            </Link>
          </div>

          {recentLoading ? (
            <LoadingSpinner message="Loading recent tasks..." />
          ) : recentError ? (
            <div className="p-5"><ErrorState message={recentError} /></div>
          ) : recentTasks.length === 0 ? (
            <div className="p-5">
              <EmptyState
                icon={BookOpen}
                title="No tasks yet"
                message="Create your first task to get started."
              />
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentTasks.map(task => (
                <RecentTaskItem key={task.id} task={task} />
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
