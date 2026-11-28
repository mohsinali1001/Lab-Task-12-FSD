import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

let toastIdCounter = 0;

/**
 * ToastProvider — manages lightweight, accessible toast notifications.
 *
 * Supports:
 *   - "success" (emerald)
 *   - "error"   (red)
 *   - "info"    (blue)
 *
 * Features:
 *   - Auto-dismisses after 3500ms
 *   - Manual dismiss button
 *   - No external libraries required
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const hideToast = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = "success", duration = 3500) => {
      const id = ++toastIdCounter;
      setToasts((current) => [...current, { id, message, type }]);

      if (duration > 0) {
        setTimeout(() => {
          hideToast(id);
        }, duration);
      }
      return id;
    },
    [hideToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      {/* Toast container floating at bottom-right */}
      <div
        className="fixed bottom-5 right-5 z-50 flex max-w-sm flex-col gap-2 pointer-events-none"
        aria-live="polite"
        role="region"
      >
        {toasts.map((toast) => {
          const isSuccess = toast.type === "success";
          const isError = toast.type === "error";

          const bgClass = isSuccess
            ? "bg-white border-emerald-300 text-emerald-900"
            : isError
            ? "bg-white border-red-300 text-red-900"
            : "bg-white border-blue-300 text-blue-900";

          const Icon = isSuccess
            ? CheckCircle2
            : isError
            ? AlertTriangle
            : Info;

          const iconColor = isSuccess
            ? "text-emerald-600"
            : isError
            ? "text-red-600"
            : "text-blue-600";

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border p-4 shadow-lg transition-all duration-200 animate-in fade-in slide-in-from-bottom-2 ${bgClass}`}
            >
              <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} />
              <div className="flex-1 text-sm font-medium leading-snug">
                {toast.message}
              </div>
              <button
                type="button"
                onClick={() => hideToast(toast.id)}
                className="shrink-0 rounded-md p-1 text-slate-400 hover:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Dismiss notification"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
