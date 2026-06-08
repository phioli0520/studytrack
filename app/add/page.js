"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAssignments } from "../../lib/useAssignments";

export default function AddAssignment() {
  const router = useRouter();
  const { addAssignment } = useAssignments();

  const [form, setForm] = useState({
    title: "",
    subject: "",
    dueDate: "",
    priority: "Medium",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  // Client-side validation (Bug fix: prevent empty submissions)
  function validate() {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (!form.dueDate) e.dueDate = "Due date is required.";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length > 0) {
      setErrors(e);
      return;
    }
    addAssignment(form);
    router.push("/dashboard");
  }

  const inputClass =
    "w-full border rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-brand/40";

  return (
    <div className="max-w-xl mx-auto px-5 py-10">
      <h1 className="font-display text-3xl font-bold text-brand-dark">Add Assignment</h1>
      <p className="text-gray-500 mt-1 mb-8">
        Register a new assignment to track its deadline.
      </p>

      <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-5">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            placeholder="e.g. AI Programming Report"
            className={`${inputClass} ${errors.title ? "border-red-400" : "border-gray-300"}`}
          />
          {errors.title && <p className="text-sm text-red-500 mt-1">{errors.title}</p>}
        </div>

        {/* Subject */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Subject <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            placeholder="e.g. AI Programming"
            className={`${inputClass} ${errors.subject ? "border-red-400" : "border-gray-300"}`}
          />
          {errors.subject && <p className="text-sm text-red-500 mt-1">{errors.subject}</p>}
        </div>

        {/* Due date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Due date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => update("dueDate", e.target.value)}
            className={`${inputClass} ${errors.dueDate ? "border-red-400" : "border-gray-300"}`}
          />
          {errors.dueDate && <p className="text-sm text-red-500 mt-1">{errors.dueDate}</p>}
        </div>

        {/* Priority */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
          <div className="flex gap-2">
            {["High", "Medium", "Low"].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => update("priority", p)}
                className={`flex-1 py-2 rounded-lg border text-sm font-medium transition-colors ${
                  form.priority === p
                    ? "bg-brand text-white border-brand"
                    : "bg-white text-gray-600 border-gray-300 hover:border-brand"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
          <textarea
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            rows={3}
            placeholder="Optional details…"
            className={`${inputClass} border-gray-300 resize-none`}
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            onClick={handleSubmit}
            className="flex-1 py-2.5 rounded-xl bg-brand text-white font-medium hover:bg-brand-dark transition-colors"
          >
            Save Assignment
          </button>
          <button
            onClick={() => router.push("/dashboard")}
            className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-600 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
