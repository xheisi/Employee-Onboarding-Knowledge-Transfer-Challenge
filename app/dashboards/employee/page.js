// Employee dashboard (OWNER: Person 3).
// Goal: employee sees role, contacts, access, learning activities, pending actions, readiness expectations.
// TODO: pick ONE demo employee (suggest ONB-002 Leo Marin or ONB-010 Owen Hart),
//       show access states (requested / approved / usable), next steps, expected readiness date.
import { getCases } from "@/lib/queries";

export default async function EmployeeDashboard() {
  const cases = await getCases();
  const me = cases.find((c) => c.id === "ONB-002") || cases[0];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My onboarding</h1>
      <div className="rounded-lg border bg-white p-4">
        <div className="font-semibold">{me.employee}</div>
        <div className="text-sm text-slate-500">{me.project || "Project not confirmed"} · {me.status}</div>
      </div>
      <p className="text-slate-600">Pending actions, access and learning activities go here (placeholder).</p>
    </div>
  );
}
