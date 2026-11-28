/**
 * PageHeader — consistent page-level heading used on every page.
 *
 * Props:
 *   title    – main heading text
 *   subtitle – optional secondary description
 *   action   – optional JSX element rendered on the right (e.g. a button)
 */
export default function PageHeader({ title, subtitle, action }) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {subtitle && (
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
