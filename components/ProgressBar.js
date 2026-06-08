"use client";

export default function ProgressBar({ subject, done, total }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="font-medium text-ink truncate">{subject}</span>
        <span className="text-sm text-gray-500 shrink-0 ml-2">
          {done}/{total} · {pct}%
        </span>
      </div>
      <div className="h-2.5 w-full rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-brand transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
