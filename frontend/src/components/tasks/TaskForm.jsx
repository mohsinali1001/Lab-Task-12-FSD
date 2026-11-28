import { useEffect, useRef, useState } from "react";

const emptyForm = {
  title: "",
  subject: "",
  description: "",
  priority: "Medium",
  dueDate: "",
  status: "Pending"
};

const inputClass = "w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600";

export default function TaskForm({ initialData, onSubmit, submitLabel = "Save Task" }) {
  // useState: controlled form fields, saving flag and error message
  const [form, setForm] = useState(initialData || emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // useRef: reference to the title <input> DOM element
  const titleRef = useRef(null);

  // useEffect: focus the title input after the form mounts
  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.title.trim() || !form.subject.trim()) {
      setError("Title and subject cannot be empty.");
      titleRef.current?.focus();
      return;
    }

    setSaving(true);
    setError("");
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-white p-5 shadow-sm">
      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">Task title</label>
        <input
          id="title"
          ref={titleRef}
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          className={inputClass}
          placeholder="e.g. Operating Systems Assignment"
        />
      </div>

      <div>
        <label htmlFor="subject" className="mb-1 block text-sm font-medium">Subject</label>
        <input
          id="subject"
          name="subject"
          value={form.subject}
          onChange={handleChange}
          required
          className={inputClass}
          placeholder="e.g. Operating Systems"
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-medium">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="3"
          className={inputClass}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="priority" className="mb-1 block text-sm font-medium">Priority</label>
          <select id="priority" name="priority" value={form.priority} onChange={handleChange} className={inputClass}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        <div>
          <label htmlFor="status" className="mb-1 block text-sm font-medium">Status</label>
          <select id="status" name="status" value={form.status} onChange={handleChange} className={inputClass}>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
        <div>
          <label htmlFor="dueDate" className="mb-1 block text-sm font-medium">Due date</label>
          <input
            id="dueDate"
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            required
            className={inputClass}
          />
        </div>
      </div>

      <button
        disabled={saving}
        className="rounded-lg bg-blue-700 px-4 py-2 text-white hover:bg-blue-800 disabled:opacity-50"
      >
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
