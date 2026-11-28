/**
 * StatCard — a single summary metric card for the dashboard.
 *
 * Props:
 *   label     – display label (e.g. "Total Tasks")
 *   value     – numeric value to display
 *   icon      – Lucide icon component
 *   colorClass – Tailwind classes for icon background and text color
 *   accent    – optional bottom-border accent color class (e.g. "border-blue-500")
 */
export default function StatCard({ label, value, icon: Icon, colorClass, accent }) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm ${accent ? "border-t-2 " + accent : ""}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            {value ?? "—"}
          </p>
        </div>
        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${colorClass}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
