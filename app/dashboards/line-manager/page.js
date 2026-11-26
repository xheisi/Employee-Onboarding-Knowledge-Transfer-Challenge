// Line Manager dashboard (OWNER: Person 2).
// Goal: follow LOCAL progress and remove practical blockers (desk, access, introductions).
// TODO: cases for the manager's team, practical blockers, a "my update" form,
//       and a warning when the local view conflicts with the technical owner's view.
import { getCases } from "@/lib/queries";
import CaseTable from "@/components/CaseTable";

export default async function LineManagerDashboard() {
  const cases = await getCases();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Line Manager</h1>
      <p className="text-slate-600">Local progress and practical blockers (placeholder).</p>
      <CaseTable cases={cases} />
    </div>
  );
}
