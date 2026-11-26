// Reusable colored status pill (SHARED). Prop: status (one of STATUSES in lib/constants.js).
// Add new statuses/colors in lib/constants.js, not here.
import { STATUS_COLORS } from "@/lib/constants";

export default function StatusBadge({ status }) {
  const color = STATUS_COLORS[status] || "bg-slate-100 text-slate-700";
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${color}`}>{status}</span>;
}
