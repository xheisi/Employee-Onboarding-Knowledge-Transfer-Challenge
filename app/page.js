// Landing page / demo role switcher. Pick a stakeholder and jump to that dashboard.
// NOTE: this is a demo mechanism only, NOT real authorization (mention it in the demo).
import Link from "next/link";
import { ROLES } from "@/lib/constants";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-bold text-brand">Onboarding Control Center</h1>
      <p className="mt-2 text-slate-600">Choose a stakeholder view to start the demo.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {ROLES.map((r) => (
          <Link key={r.slug} href={`/dashboards/${r.slug}`}
            className="rounded-lg border bg-white p-4 hover:border-brand">
            <div className="font-semibold">{r.label}</div>
            <div className="text-sm text-slate-500">{r.description}</div>
          </Link>
        ))}
      </div>
    </main>
  );
}
