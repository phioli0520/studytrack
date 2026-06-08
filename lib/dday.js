// lib/dday.js
// Calculate days remaining until a due date, anchored to local midnight
// to avoid timezone off-by-one errors (Bug 1 in the report).

export function getDaysUntil(dueDate) {
  if (!dueDate) return null;
  // Anchor both dates to local midnight
  const due = new Date(dueDate + "T00:00:00");
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((due - today) / msPerDay);
}

// Return a label like "D-3", "D-DAY", or "D+2" (overdue)
export function getDdayLabel(dueDate) {
  const d = getDaysUntil(dueDate);
  if (d === null) return "";
  if (d === 0) return "D-DAY";
  if (d > 0) return `D-${d}`;
  return `D+${Math.abs(d)}`;
}

// Return a Tailwind color set based on urgency
export function getUrgencyStyle(dueDate) {
  const d = getDaysUntil(dueDate);
  if (d === null) return { bg: "bg-gray-100", text: "text-gray-500", ring: "ring-gray-200" };
  if (d < 0) return { bg: "bg-red-600", text: "text-white", ring: "ring-red-300" };       // overdue
  if (d <= 1) return { bg: "bg-red-500", text: "text-white", ring: "ring-red-300" };       // D-1 / D-DAY
  if (d <= 3) return { bg: "bg-orange-500", text: "text-white", ring: "ring-orange-300" }; // D-3
  if (d <= 7) return { bg: "bg-yellow-400", text: "text-yellow-900", ring: "ring-yellow-300" }; // D-7
  return { bg: "bg-emerald-500", text: "text-white", ring: "ring-emerald-300" };           // ample time
}
