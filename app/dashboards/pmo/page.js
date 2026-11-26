// PMO / Coordinator dashboard (OWNER: Person 2).
// Goal: track progress, blockers, ownership, readiness, follow-ups across ALL cases.
// TODO: add filters (status, project), blocker list with owner + next follow-up,
//       stale-update warnings (last update older than X days), checklist completion per case.
import { getCases } from "@/lib/queries";
import { getStaleDays } from "@/lib/constants";
import StatCard from "@/components/StatCard";
import CaseTable from "@/components/CaseTable";
import AIAssistant from "@/components/AIAssistant";

export default async function PmoDashboard() {
  const cases = await getCases();
  const blocked = cases.filter((c) => c.status === "Blocked" || c.status === "Access Pending");
  const stale = cases.filter((c) => getStaleDays(c.last_update) > 5);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">PMO / Coordinator</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total cases" value={cases.length} />
        <StatCard label="Blocked / access pending" value={blocked.length} />
        <StatCard label="Possibly stale updates" value={stale.length} />
      </div>
      <CaseTable cases={cases} />
      <AIAssistant context="pmo" />
    </div>
  );
}
