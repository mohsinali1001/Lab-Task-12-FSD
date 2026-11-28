import { useEffect, useRef, useState } from "react";
import { Loader2 } from "lucide-react";

const ACADEMIC_SUBJECTS = [
  "Operating Systems",
  "Full Stack Development",
  "Artificial Intelligence",
  "Database Systems",
  "Software Engineering",
  "Computer Networks",
  "Data Structures",
  "Mathematics"
];

const emptyForm = {
  title: "",
  subject: "",
  description: "",
  priority: "Medium",
  dueDate: "",
  status: "Pending"
};

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 transition-colors focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 disabled:bg-slate-100 disabled:text-slate-500";

export default function TaskForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Save Task"
}) {
  // useState: form state, saving state, and error message
  const [form, setForm] = useState(initialData || emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // useRef: auto-focus title input on mount
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Task title is required.");
      titleRef.current?.focus();
      return;
    }

    if (!form.subject.trim()) {
      setError("Subject is required.");
      return;
    }

    if (!form.dueDate) {
      setError("Due date is required.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
        subject: form.subject.trim(),
        description: (form.description || "").trim()
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to save task. Please check the fields and try again."
      );
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
    >
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Task Title */}
      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-semibold text-slate-700">
          Task Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          ref={titleRef}
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          disabled={saving}
          placeholder="e.g. Implement Deadlock Detection Algorithm"
          className={inputClass}
        />
      </div>

      {/* Subject with Datalist */}
      <div>
        <label htmlFor="subject" className="mb-1 block text-sm font-semibold text-slate-700">
          Course / Subject <span className="text-red-500">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          list="academic-subjects"
          value={form.subject}
          onChange={handleChange}
          required
          disabled={saving}
          placeholder="Select or enter subject (e.g. Operating Systems)"
          className={inputClass}
        />
        <datalist id="academic-subjects">
          {ACADEMIC_SUBJECTS.map((sub) => (
            <option key={sub} value={sub} />
          ))}
        </datalist>
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-semibold text-slate-700">
          Description <span className="text-xs font-normal text-slate-400">(Optional)</span>
        </label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="3"
          disabled={saving}
          placeholder="Detailed notes, assignment criteria, or lab requirements..."
          className={inputClass}
        />
      </div>

      {/* Priority, Status, Due Date Grid */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="priority" className="mb-1 block text-sm font-semibold text-slate-700">
            Priority <span className="text-red-500">*</span>
          </label>
          <select
            id="priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            disabled={saving}
            className={inputClass}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div>
          <label htmlFor="status" className="mb-1 block text-sm font-semibold text-slate-700">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={form.status}
            onChange={handleChange}
            disabled={saving}
            className={inputClass}
          >
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label htmlFor="dueDate" className="mb-1 block text-sm font-semibold text-slate-700">
            Due Date <span className="text-red-500">*</span>
          </label>
          <input
            id="dueDate"
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            required
            disabled={saving}
            className={inputClass}
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-800 disabled:opacity-50"
        >
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}
          {saving ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
