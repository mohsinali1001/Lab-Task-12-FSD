/**
 * SubjectDistribution — compact table of task counts per academic subject.
 *
 * Props:
 *   subjects – array of { subject: string, count: number } sorted by count desc
 *   total    – total task count (for percentage calculation)
 */
export default function SubjectDistribution({ subjects = [], total }) {
  if (subjects.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700">Subject Distribution</h2>
        <p className="mt-4 text-sm text-slate-400">No subject data available.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-700">Subject Distribution</h2>

      <ul className="mt-4 space-y-2">
        {subjects.map(({ subject, count }) => {
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;
          return (
            <li key={subject} className="flex items-center gap-3">
              {/* Bar */}
              <div className="flex-1">
                <div className="mb-0.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-700 truncate max-w-[160px]" title={subject}>
                    {subject}
                  </span>
                  <span className="ml-2 shrink-0 text-slate-400">{count}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-400 transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
