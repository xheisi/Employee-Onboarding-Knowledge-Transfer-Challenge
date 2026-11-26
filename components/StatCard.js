// Reusable KPI card (SHARED). Props: label, value, hint (optional).
// Use it for every number tile so all dashboards look the same.
export default function StatCard({ label, value, hint }) {
  return (
    <div className="rounded-lg border bg-white p-4">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-1 text-3xl font-bold">{value}</div>
      {hint && <div className="mt-1 text-xs text-slate-400">{hint}</div>}
    </div>
  );
}
