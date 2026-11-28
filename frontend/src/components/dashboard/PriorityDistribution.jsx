/**
 * PriorityDistribution — horizontal bar visualization of task priority counts.
 *
 * Props:
 *   distribution – { high: number, medium: number, low: number }
 *   total        – total task count (used to calculate bar widths)
 */

const PRIORITIES = [
  { key: "high",   label: "High",   barClass: "bg-red-500",    textClass: "text-red-700",   bgClass: "bg-red-50"    },
  { key: "medium", label: "Medium", barClass: "bg-amber-400",  textClass: "text-amber-700", bgClass: "bg-amber-50"  },
  { key: "low",    label: "Low",    barClass: "bg-emerald-500",textClass: "text-emerald-700",bgClass: "bg-emerald-50"}
];

export default function PriorityDistribution({ distribution, total }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold text-slate-700">Priority Breakdown</h2>

      <div className="mt-4 space-y-3">
        {PRIORITIES.map(({ key, label, barClass, textClass, bgClass }) => {
          const count = distribution?.[key] ?? 0;
          const pct = total > 0 ? Math.round((count / total) * 100) : 0;

          return (
            <div key={key}>
              <div className="mb-1 flex items-center justify-between text-xs">
                <span className={`font-medium ${textClass}`}>{label}</span>
                <span className="text-slate-500">{count} tasks · {pct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${barClass} transition-all duration-500`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
