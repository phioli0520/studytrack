"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useAssignments } from "../../lib/useAssignments";
import { getDaysUntil, getDdayLabel, getUrgencyStyle } from "../../lib/dday";
import AssignmentCard from "../../components/AssignmentCard";
import ProgressBar from "../../components/ProgressBar";

export default function Dashboard() {
  const { assignments, loaded, toggleComplete, deleteAssignment } = useAssignments();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  // Unique subjects (normalized, deduplicated) — Bug 3 fix
  const subjects = useMemo(() => {
    const map = new Map();
    assignments.forEach((a) => {
      const key = a.subject.trim().toLowerCase();
      if (key && !map.has(key)) map.set(key, a.subject.trim());
    });
    return Array.from(map.values());
  }, [assignments]);

  // Apply subject filter
  const filtered = useMemo(() => {
    if (filter === "all") return assignments;
    return assignments.filter(
      (a) => a.subject.trim().toLowerCase() === filter.toLowerCase()
    );
  }, [assignments, filter]);

  // Sort active by due date ascending
  const active = useMemo(
    () =>
      filtered
        .filter((a) => !a.completed)
        .sort((a, b) => getDaysUntil(a.dueDate) - getDaysUntil(b.dueDate)),
    [filtered]
  );
  const completed = useMemo(
    () => filtered.filter((a) => a.completed),
    [filtered]
  );

  // Progress per subject
  const progress = useMemo(() => {
    return subjects.map((s) => {
      const items = assignments.filter(
        (a) => a.subject.trim().toLowerCase() === s.toLowerCase()
      );
      return {
        subject: s,
        done: items.filter((a) => a.completed).length,
        total: items.length,
      };
    });
  }, [subjects, assignments]);

  if (!loaded) {
    return (
      <div className="max-w-5xl mx-auto px-5 py-20 text-center text-gray-400">
        Loading…
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-5 py-10">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-brand-dark">Dashboard</h1>
          <p className="text-gray-500 mt-1">
            {active.length} upcoming · {completed.length} completed
          </p>
        </div>
        <Link
          href="/add"
          className="px-5 py-2.5 rounded-xl bg-brand text-white font-medium hover:bg-brand-dark transition-colors"
        >
          + Add Assignment
        </Link>
      </div>

      {/* Empty state */}
      {assignments.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-300 p-12 text-center">
          <p className="text-lg font-medium text-ink">No assignments yet</p>
          <p className="text-gray-500 mt-1">
            Add your first assignment to start tracking your deadlines.
          </p>
          <Link
            href="/add"
            className="inline-block mt-5 px-5 py-2.5 rounded-xl bg-brand text-white font-medium hover:bg-brand-dark transition-colors"
          >
            Add Assignment
          </Link>
        </div>
      ) : (
        <>
          {/* Progress bars */}
          {progress.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-8">
              {progress.map((p) => (
                <ProgressBar key={p.subject} {...p} />
              ))}
            </div>
          )}

          {/* Subject filter */}
          <div className="flex items-center gap-3 mb-5">
            <label htmlFor="filter" className="text-sm font-medium text-gray-600">
              Filter by subject:
            </label>
            <select
              id="filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand/40"
            >
              <option value="all">All subjects</option>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Active assignments */}
          <h2 className="font-display text-xl font-bold text-ink mb-3">Upcoming</h2>
          {active.length === 0 ? (
            <p className="text-gray-400 mb-8">Nothing upcoming. Nice work!</p>
          ) : (
            <div className="space-y-3 mb-10">
              {active.map((a) => (
                <AssignmentCard
                  key={a.id}
                  assignment={a}
                  onToggle={toggleComplete}
                  onDelete={deleteAssignment}
                  onOpen={setSelected}
                />
              ))}
            </div>
          )}

          {/* Completed assignments */}
          {completed.length > 0 && (
            <>
              <h2 className="font-display text-xl font-bold text-gray-400 mb-3">
                Completed
              </h2>
              <div className="space-y-3">
                {completed.map((a) => (
                  <AssignmentCard
                    key={a.id}
                    assignment={a}
                    onToggle={toggleComplete}
                    onDelete={deleteAssignment}
                    onOpen={setSelected}
                  />
                ))}
              </div>
            </>
          )}
        </>
      )}

      {/* Detail modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-xl font-bold text-ink">{selected.title}</h3>
              <button
                onClick={() => setSelected(null)}
                className="text-gray-400 hover:text-ink"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="w-20 text-gray-500">Subject</dt>
                <dd className="text-ink">{selected.subject}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-20 text-gray-500">Due date</dt>
                <dd className="text-ink">
                  {selected.dueDate}{" "}
                  <span className="text-gray-400">({getDdayLabel(selected.dueDate)})</span>
                </dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-20 text-gray-500">Priority</dt>
                <dd className="text-ink">{selected.priority}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-20 text-gray-500">Status</dt>
                <dd className="text-ink">{selected.completed ? "Completed" : "In progress"}</dd>
              </div>
              {selected.notes && (
                <div className="flex gap-2">
                  <dt className="w-20 text-gray-500 shrink-0">Notes</dt>
                  <dd className="text-ink whitespace-pre-wrap">{selected.notes}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}
