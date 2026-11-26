// Technical Lead dashboard (OWNER: Person 2).
// Goal: define KT activities and VALIDATE technical readiness using evidence.
// TODO: per-case KT topics with stage (shadowing / supported / independent),
//       "Validate readiness" action (Ready with Support / Partially Ready / Ready),
//       evidence list; flag conflicts (e.g. ONB-005 Tech Lead vs Line Manager).
import { getCases } from "@/lib/queries";
import CaseTable from "@/components/CaseTable";

export default async function TechnicalLeadDashboard() {
  const cases = await getCases();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Technical Lead</h1>
      <p className="text-slate-600">KT progress and readiness validation (placeholder).</p>
      <CaseTable cases={cases} />
    </div>
  );
}
