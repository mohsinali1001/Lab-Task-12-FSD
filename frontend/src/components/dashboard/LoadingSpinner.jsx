/**
 * LoadingSpinner — a lightweight inline spinner for data-fetching states.
 *
 * Props:
 *   message – optional label shown below the spinner
 */
export default function LoadingSpinner({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-400">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-blue-600" />
      <p className="text-sm">{message}</p>
    </div>
  );
}
