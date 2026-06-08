"use client";

import { getDdayLabel, getUrgencyStyle } from "../lib/dday";

const priorityStyle = {
  High: "bg-red-100 text-red-700 border-red-200",
  Medium: "bg-blue-100 text-blue-700 border-blue-200",
  Low: "bg-gray-100 text-gray-600 border-gray-200",
};

export default function AssignmentCard({ assignment, onToggle, onDelete, onOpen }) {
  const { id, title, subject, dueDate, priority, completed } = assignment;
  const urgency = getUrgencyStyle(dueDate);
  const dday = getDdayLabel(dueDate);

  return (
    <div
      className={`group bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4 transition-all hover:shadow-md ${
        completed ? "opacity-60" : ""
      }`}
    >
      {/* Complete checkbox */}
      <button
        onClick={() => onToggle(id)}
        aria-label={completed ? "Mark as not done" : "Mark as done"}
        className={`shrink-0 w-6 h-6 rounded-md border-2 grid place-items-center transition-colors ${
          completed ? "bg-brand border-brand" : "border-gray-300 hover:border-brand"
        }`}
      >
        {completed && (
          <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </button>

      {/* Main content (click to open detail) */}
      <button onClick={() => onOpen(assignment)} className="flex-1 text-left min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`font-medium text-ink truncate ${completed ? "line-through" : ""}`}>
            {title}
          </span>
          <span className={`text-xs px-2 py-0.5 rounded-full border ${priorityStyle[priority] || priorityStyle.Medium}`}>
            {priority}
          </span>
        </div>
        <div className="text-sm text-gray-500 mt-0.5">
          {subject} · due {dueDate}
        </div>
      </button>

      {/* D-day badge */}
      {!completed && dday && (
        <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-lg ${urgency.bg} ${urgency.text}`}>
          {dday}
        </span>
      )}

      {/* Delete */}
      <button
        onClick={() => onDelete(id)}
        aria-label="Delete assignment"
        className="shrink-0 p-1.5 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-colors"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m1 0v12a1 1 0 01-1 1H8a1 1 0 01-1-1V7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
