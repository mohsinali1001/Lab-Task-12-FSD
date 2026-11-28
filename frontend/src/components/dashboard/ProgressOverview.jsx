/**
 * ProgressOverview — task completion progress bar.
 *
 * Shows completed vs total tasks with a visual percentage bar.
 * Handles the zero-tasks edge case gracefully.
 *
 * Props:
 *   completed – number of completed tasks
 *   total     – total task count
 */
export default function ProgressOverview({ completed, total }) {
  // useMemo is applied at the call site; here we keep the component pure
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  const remaining = total - completed;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-700">Overall Progress</h2>

      <div className="mt-4 flex items-end justify-between">
        <span className="text-4xl font-bold tracking-tight text-slate-900">{percent}%</span>
        <span className="text-sm text-slate-500">{completed} of {total} complete</span>
      </div>

      {/* Progress bar */}
      <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-500"
          style={{ width: `${percent}%` }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      <div className="mt-3 flex gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-blue-600" />
          {completed} Completed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2 w-2 rounded-full bg-slate-200" />
          {remaining} Remaining
        </span>
      </div>
    </div>
  );
}
