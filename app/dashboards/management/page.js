// Management dashboard (OWNER: Person 3).
// Goal: understand readiness, risks, delays and where intervention is needed.
// TODO: readiness distribution chart, top risks list, "needs intervention" list,
//       AI-generated executive summary (via AIAssistant / /api/ai).
import { getCases } from "@/lib/queries";
import StatCard from "@/components/StatCard";
import AIAssistant from "@/components/AIAssistant";

export default async function ManagementDashboard() {
  const cases = await getCases();
  const byStatus = cases.reduce((a, c) => ({ ...a, [c.status]: (a[c.status] || 0) + 1 }), {});
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Management</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {Object.entries(byStatus).map(([s, n]) => <StatCard key={s} label={s} value={n} />)}
      </div>
      <AIAssistant context="management" />
    </div>
  );
}
