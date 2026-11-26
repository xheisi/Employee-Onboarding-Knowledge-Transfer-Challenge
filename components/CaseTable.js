// Reusable table of onboarding cases (SHARED). Prop: cases (array from getCases()).
// TODO: add sorting, row click -> case detail drawer, "stale" and "missing info" warning icons.
import StatusBadge from "./StatusBadge";

export default function CaseTable({ cases = [] }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-500">
          <tr>
            {["Case", "Employee", "Start", "Movement", "Project", "Manager", "Status", "Last update"].map((h) => (
              <th key={h} className="px-3 py-2 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cases.map((c) => (
            <tr key={c.case_id} className="border-t">
              <td className="px-3 py-2">{c.case_id}</td>
              <td className="px-3 py-2">{c.employee}</td>
              <td className="px-3 py-2">{c.start_date || "Missing"}</td>
              <td className="px-3 py-2">{c.movement}</td>
              <td className="px-3 py-2">{c.project || <em className="text-red-500">Missing</em>}</td>
              <td className="px-3 py-2">{c.project_manager || <em className="text-red-500">Missing</em>}</td>
              <td className="px-3 py-2"><StatusBadge status={c.status} /></td>
              <td className="px-3 py-2">{c.last_update || "Missing"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
