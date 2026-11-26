// HR dashboard (OWNER: Person 3).
// Goal: confirm start/movement info is correct and that onboarding has STARTED properly.
// TODO: table of start dates + movement type, flag missing project/manager/role
//       (ONB-003, ONB-004, ONB-009), "onboarding started?" indicator.
import { getCases } from "@/lib/queries";
import StatCard from "@/components/StatCard";
import CaseTable from "@/components/CaseTable";

export default async function HrDashboard() {
  const cases = await getCases();
  const missing = cases.filter((c) => !c.project || !c.project_manager);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">HR</h1>
      <StatCard label="Cases with missing project or manager" value={missing.length} />
      <CaseTable cases={cases} />
    </div>
  );
}
