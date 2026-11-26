import { cookies } from "next/headers";
import { getSessionFromCookies } from "@/lib/auth/session";
import { getAuthorizedCase } from "@/lib/auth/authorization";
import { PmoCaseDetail } from "@/components/views/pmoViews";

export default async function PmoCaseDetailPage({ params }) {
  const session = await getSessionFromCookies(cookies());
  if (!session) return null;

  const authorized = await getAuthorizedCase(session, params.id);
  if (!authorized) {
    return (
      <main className="p-6">
        <h1 className="text-2xl font-bold text-slate-900">Case not found</h1>
        <p className="mt-2 text-slate-600">
          This case is not assigned to your account.
        </p>
      </main>
    );
  }

  return <PmoCaseDetail id={authorized.case_id} />;
}
