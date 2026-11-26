// Shared constants (SHARED, agree changes in the group). Roles, status values, colors, helpers.
export const ROLES = [
  { slug: "pmo", label: "PMO / Coordinator", description: "Progress, blockers, follow-ups" },
  { slug: "technical-lead", label: "Technical Lead", description: "KT activities and readiness validation" },
  { slug: "line-manager", label: "Line Manager", description: "Local progress and practical blockers" },
  { slug: "hr", label: "HR", description: "Start and movement information" },
  { slug: "employee", label: "Employee", description: "My role, access and next steps" },
  { slug: "management", label: "Management", description: "Readiness, risks and delays" },
];

// Status values come from the starter pack dataset.
export const STATUSES = [
  "Pre-Onboarding", "Shadowing", "KT Started", "Access Pending",
  "On Track", "Partially Ready", "Ready with Support", "Blocked",
];

export const STATUS_COLORS = {
  "Blocked": "bg-red-100 text-red-700",
  "Access Pending": "bg-amber-100 text-amber-700",
  "Partially Ready": "bg-yellow-100 text-yellow-700",
  "Ready with Support": "bg-green-100 text-green-700",
  "On Track": "bg-blue-100 text-blue-700",
  "Shadowing": "bg-indigo-100 text-indigo-700",
  "KT Started": "bg-indigo-100 text-indigo-700",
  "Pre-Onboarding": "bg-slate-100 text-slate-700",
};

// Fictional "today" matching the dataset (14 Oct 2026) so stale checks are reproducible in the demo.
export const DEMO_TODAY = "2026-10-14";

export function getStaleDays(lastUpdate) {
  return Math.floor((new Date(DEMO_TODAY) - new Date(lastUpdate)) / 86400000);
}
