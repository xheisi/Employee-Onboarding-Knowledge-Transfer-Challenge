"use client";
// Shared sidebar navigation (OWNER: Person 2, agree changes with Person 3).
// Lists the six stakeholder dashboards and highlights the active one.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROLES } from "@/lib/constants";

export default function Sidebar() {
  const path = usePathname();
  return (
    <aside className="w-56 shrink-0 border-r bg-white p-4">
      <Link href="/" className="mb-6 block font-bold text-brand">Onboarding Center</Link>
      <nav className="space-y-1">
        {ROLES.map((r) => {
          const href = `/dashboards/${r.slug}`;
          const active = path === href;
          return (
            <Link key={r.slug} href={href}
              className={`block rounded px-3 py-2 text-sm ${active ? "bg-brand-light font-semibold text-brand" : "hover:bg-slate-100"}`}>
              {r.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
