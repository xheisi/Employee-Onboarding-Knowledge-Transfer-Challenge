// Employee dashboard (OWNER: Person 3).
// Goal: employee sees role, contacts, access, learning activities, pending actions, readiness expectations.
// TODO: pick ONE demo employee (suggest ONB-002 Leo Marin or ONB-010 Owen Hart),
//       show access states (requested / approved / usable), next steps, expected readiness date.
import { cookies } from "next/headers";
import { getSessionFromCookies } from "@/lib/auth/session";
import { getAuthorizedCases } from "@/lib/auth/authorization";

export default async function EmployeeDashboard() {
  const session = await getSessionFromCookies(cookies());
  if (!session || session.role !== "employee") return null;

  const cases = await getAuthorizedCases(session);
  const me = cases[0];

  if (!me) {
    return <div className="space-y-4"><h1 className="text-2xl font-bold">My onboarding</h1><p className="text-slate-600">No authorized onboarding case was found.</p></div>;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My onboarding</h1>
      <div className="rounded-lg border bg-white p-4">
        <div className="font-semibold">{me.employee}</div>
        <div className="text-sm text-slate-500">{me.project || "Project not confirmed"} · {me.status}</div>
      </div>
      <p className="text-slate-600">Access, learning activities and next steps are linked to this authorized case.</p>
    </div>
  );
}
