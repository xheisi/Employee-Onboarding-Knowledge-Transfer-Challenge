// Line Manager dashboard (OWNER: Person 2).
// Goal: follow LOCAL progress and remove practical blockers (desk, access, introductions).
// TODO: cases for the manager's team, practical blockers, a "my update" form,
//       and a warning when the local view conflicts with the technical owner's view.
import { cookies } from "next/headers";
import { getSessionFromCookies } from "@/lib/auth/session";
import { getAuthorizedCases } from "@/lib/auth/authorization";
import CaseTable from "@/components/CaseTable";

export default async function LineManagerDashboard() {
  const session = await getSessionFromCookies(cookies());
  if (!session || session.role !== "manager") return null;

  const cases = await getAuthorizedCases(session);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Line Manager</h1>
      <p className="text-slate-600">Local progress and practical blockers for your assigned cases.</p>
      <CaseTable cases={cases} />
    </div>
  );
}
