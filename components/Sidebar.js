"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ROLES } from "@/lib/constants";
import { NAV, ROLE_ROUTES } from "@/lib/navConfig";

function getRoleFromPath(pathname) {
  if (pathname.startsWith("/pmo")) return "pmo";
  if (pathname.startsWith("/technical-lead")) return "technical-lead";
  if (pathname.startsWith("/line-manager")) return "line-manager";

  const legacyMatch = pathname.match(/^\/dashboards\/([^/]+)/);
  return legacyMatch ? legacyMatch[1] : "pmo";
}

function Icon({ name }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

  if (name === "logo") return <svg {...common} strokeWidth={2}><path d="M4 13.5 12 5l8 8.5" /><path d="M6.5 11.5V20h11v-8.5" /><path d="M9.5 20v-5h5v5" /></svg>;
  if (name === "logout") return <svg {...common} width="18" height="18"><path d="M10 5H5v14h5" /><path d="M14 8l4 4-4 4" /><path d="M18 12H9" /></svg>;
  if (name === "case") return <svg {...common}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M8 5V3h8v2M3 10h18M10 10v2h4v-2" /></svg>;
  if (name === "tasks") return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="m7 12 3 3 7-7" /></svg>;
  if (name === "follow") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (name === "resources") return <svg {...common}><path d="M4 5h16v14H4z" /><path d="M8 9h8M8 13h8M8 17h5" /></svg>;
  if (name === "users") return <svg {...common}><path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 20v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  if (name === "learning") return <svg {...common}><path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v16H5.5A2.5 2.5 0 0 0 3 21.5zM21 5.5A2.5 2.5 0 0 0 18.5 3H13v16h5.5a2.5 2.5 0 0 1 2.5 2.5z" /></svg>;
  if (name === "evidence") return <svg {...common}><path d="M6 2h9l4 4v16H6z" /><path d="M15 2v5h5M9 13l2 2 4-5" /></svg>;
  if (name === "validation") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></svg>;
  if (name === "team") return <svg {...common}><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2" /><path d="M3 21v-2a6 6 0 0 1 12 0v2M14 15a5 5 0 0 1 7 4v2" /></svg>;
  if (name === "checklist") return <svg {...common}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="m8 8 1.5 1.5L12 7M14 8h3M8 13l1.5 1.5L12 12M14 13h3M8 18h9" /></svg>;
  if (name === "support") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M8 14v-2a4 4 0 0 1 8 0v2M9 14h6v3H9z" /></svg>;
  if (name === "observations") return <svg {...common}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" /><circle cx="12" cy="12" r="2.5" /></svg>;
  return <svg {...common}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7 12h10M12 7v10" /></svg>;
}

function getIcon(item, role) {
  const label = item.label.toLowerCase();
  if (label.includes("dashboard") || label.includes("tracker") || label.includes("team")) return label.includes("team") ? "team" : label.includes("tracker") ? "case" : "logo";
  if (label.includes("task") || label.includes("block")) return "tasks";
  if (label.includes("follow")) return "follow";
  if (label.includes("resource") || label.includes("knowledge")) return "resources";
  if (label.includes("employee") || label.includes("people") || label.includes("staff")) return "users";
  if (label.includes("learning") || label.includes("training") || label.includes("activit")) return "learning";
  if (label.includes("evidence") || label.includes("document") || label.includes("review")) return "evidence";
  if (label.includes("validation") || label.includes("readiness")) return "validation";
  if (label.includes("checklist") || label.includes("onboarding")) return "checklist";
  if (label.includes("support") || label.includes("action") || label.includes("blocker") || label.includes("practical")) return "support";
  if (label.includes("observation") || label.includes("feedback")) return "observations";
  return role === "technical-lead" ? "evidence" : role === "line-manager" ? "team" : "case";
}

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const role = getRoleFromPath(pathname);
  const links = NAV[role] || [];
  const roleLabel = ROLES.find((item) => item.slug === role)?.label || "Simulated role";

  async function logout() {
    setOpen(false);
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    router.push("/login");
  }

  const navigation = (
    <>
      <div className="border-b-[1.5px] border-[#E3C25B] px-5 pb-4 pt-5">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl border-[1.5px] border-[#C9A227] bg-[#14532D] text-[#E3C25B]">
            <Icon name="logo" />
          </span>
          <span className="min-w-0">
            <span className="block text-[17px] font-medium leading-tight text-[#14532D]">Onboarding</span>
            <span className="mt-1 block text-[13px] leading-tight text-[#8A6A0A]">{roleLabel} workspace</span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-5" aria-label="Stakeholder navigation">
        <div className="mb-3 flex items-center gap-2 px-1 text-[12px] font-medium uppercase tracking-wider text-[#8A6A0A]">
          <span className="h-0.5 w-[14px] bg-[#C9A227]" />
          <span>{roleLabel.replace(" / Coordinator", "")}</span>
        </div>

        <div className="space-y-1">
          {links.map((item) => {
            const active = pathname === item.href || (item.href !== `/${role}` && pathname.startsWith(`${item.href}/`));
            const iconName = item.icon || getIcon(item, role);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex min-h-[48px] items-center gap-3 rounded-xl border px-3.5 py-3 text-base transition-colors duration-150 ${active ? "border-[#C9A227] bg-[#EEF6F0] font-medium text-[#14532D] shadow-[0_3px_12px_rgba(201,162,39,0.35)]" : "border-transparent text-[#2F4A3A] hover:bg-[#EEF6F0]/50"}`}
                aria-current={active ? "page" : undefined}
              >
                <span className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center ${active ? "text-[#166534]" : "text-[#4F7A62]"}`}>
                  <Icon name={iconName} />
                </span>
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
                {item.badge != null && <span className="rounded-full bg-[#FAEEDA] px-2 py-0.5 text-xs font-medium text-[#854F0B]">{item.badge}</span>}
                {active && <span className="ml-auto h-[9px] w-[9px] shrink-0 rounded-full bg-[#C9A227]" />}
              </Link>
            );
          })}

          {links.length === 0 && (
            <Link href={ROLE_ROUTES[role]} className="flex min-h-[48px] items-center gap-3 rounded-xl border border-[#C9A227] bg-[#EEF6F0] px-3.5 py-3 text-base font-medium text-[#14532D]" aria-current="page">
              <span className="flex h-[22px] w-[22px] text-[#166534]"><Icon name="logo" /></span>
              <span className="flex-1">Dashboard</span>
              <span className="h-[9px] w-[9px] rounded-full bg-[#C9A227]" />
            </Link>
          )}
        </div>
      </nav>

      <div className="border-t-[1.5px] border-[#E3C25B] px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#C9A227] bg-[#14532D] text-[14px] font-medium text-[#E3C25B]">SC</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-medium text-[#14532D]">{roleLabel}</p>
            <p className="mt-0.5 text-[12px] text-[#8A6A0A]">Simulated login</p>
          </div>
        </div>
        <button type="button" onClick={logout} className="mt-3 flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#C9A227] bg-[#14532D] px-3 py-2.5 text-[14px] font-medium text-[#F6E7B0] transition-colors duration-150 hover:bg-[#166534]">
          <Icon name="logout" />
          Log out
        </button>
      </div>
    </>
  );

  return (
    <>
      <div className="flex h-16 items-center justify-between border-b border-[#C9A227] bg-white px-4 md:hidden">
        <Link href="/" className="flex items-center gap-2 font-medium text-[#14532D]">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9A227] bg-[#14532D] text-[#E3C25B]"><Icon name="logo" /></span>
          <span>Onboarding</span>
        </Link>
        <button type="button" onClick={() => setOpen(true)} className="rounded-[10px] border border-[#C9A227] px-3 py-2 text-sm font-medium text-[#14532D]" aria-label="Open navigation">Menu</button>
      </div>

      {open && <button type="button" className="fixed inset-0 z-40 bg-[#14532D]/20 md:hidden" onClick={() => setOpen(false)} aria-label="Close navigation overlay" />}

      <aside className={`${open ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-50 flex w-[290px] flex-col overflow-hidden rounded-r-2xl border-[1.5px] border-[#C9A227] bg-white shadow-[0_8px_28px_rgba(201,162,39,0.30)] transition-transform duration-150 md:static md:z-auto md:min-h-screen md:translate-x-0 md:rounded-2xl`}>
        <div className="h-[6px] shrink-0 bg-[#C9A227]" />
        <div className="h-[2px] shrink-0 bg-[#E3C25B]" />
        <button type="button" onClick={() => setOpen(false)} className="absolute right-3 top-3 block rounded-lg px-2 py-1 text-sm text-[#8A6A0A] md:hidden" aria-label="Close navigation">Close</button>
        {navigation}
      </aside>
    </>
  );
}
