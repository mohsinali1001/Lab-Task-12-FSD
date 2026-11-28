import { AlertTriangle } from "lucide-react";

/**
 * ErrorState — shown when an API request fails.
 *
 * Props:
 *   message – error description to display
 */
export default function ErrorState({ message }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
      <div>
        <p className="text-sm font-medium text-red-700">Something went wrong</p>
        <p className="mt-0.5 text-xs text-red-500">{message}</p>
      </div>
    </div>
  );
}
