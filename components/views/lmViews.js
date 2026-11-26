import StatCard from "@/components/StatCard";
import ConflictBanner from "@/components/ui/ConflictBanner";
import ObservationForm from "@/components/ui/ObservationForm";
import { getLineManagerEmployees, getLocalChecklists, getCase } from "@/lib/dataAccess";

const LM_COLUMNS = ["Employee", "Project", "Onboarding status", "Practical blocker", "Assigned action"];

function LmStatus({ status }) {
  const style = status === "Blocked" ? "bg-[#FCEBEB] text-[#A32D2D]" : status === "Stale" ? "bg-[#FAEEDA] text-[#854F0B]" : "bg-[#EEF6F0] text-[#14532D]";
  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${style}`}>{status}</span>;
}

function LmEmployeeTable({ rows }) {
  return (
    <div className="mt-5 overflow-hidden rounded-2xl border-[1.5px] border-[#C9A227] bg-white shadow-[0_8px_24px_rgba(201,162,39,0.18)]">
      <div className="h-1.5 bg-[#C9A227]" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-[15px]">
          <thead className="bg-[#14532D] text-[#F6E7B0]"><tr>{LM_COLUMNS.map((header) => <th key={header} className="border-b border-[#E3C25B] px-4 py-3.5 text-[12px] font-medium uppercase tracking-wider">{header}</th>)}</tr></thead>
          <tbody className="text-[#1B2A41]">{rows.map((item, index) => <tr key={`${item.id}-${item.blocker}-${index}`} className="border-t border-[#E3C25B]/60 transition-colors duration-150 hover:bg-[#EEF6F0]/70"><td className="px-4 py-4 font-medium text-[#14532D]">{item.employee}<p className="mt-1 text-xs font-normal text-[#8A6A0A]">{item.id}</p></td><td className="px-4 py-4">{item.project}</td><td className="px-4 py-4"><LmStatus status={item.status} /></td><td className="px-4 py-4 text-[#2F4A3A]">{item.blocker}</td><td className="px-4 py-4"><p className="font-medium text-[#14532D]">{item.action}</p><p className="mt-1 text-xs text-[#8A6A0A]">Owner: {item.owner} · {item.actionStatus}</p></td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
}

export async function LmDashboard() {
  const employees = await getLineManagerEmployees();
  const blocked = employees.filter((item) => item.status === "Blocked").length;
  const stale = employees.filter((item) => item.status === "Stale").length;
  return <section><h1 className="text-2xl font-bold text-[#1B2A41]">Line Manager Dashboard</h1><p className="mt-1 text-[15px] text-slate-600">Monitor employees and resolve practical onboarding blockers.</p><div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4"><StatCard label="Employees" value="4" /><StatCard label="Blocked" value={blocked} /><StatCard label="Stale" value={stale} /><StatCard label="Needs action" value={employees.filter((item) => item.actionStatus !== "Resolved").length} /></div><LmEmployeeTable rows={employees} /></section>;
}

export async function LmTeam() {
  const employees = await getLineManagerEmployees();
  return <section><h1 className="text-2xl font-bold text-[#1B2A41]">My Team</h1><p className="mt-1 text-[15px] text-slate-600">Employees joining or moving into the team and their practical blockers.</p><LmEmployeeTable rows={employees} /></section>;
}

export async function LmChecklist() {
  const checklists = await getLocalChecklists();
  return <section><h1 className="text-2xl font-bold text-[#1B2A41]">Onboarding Checklist</h1><p className="mt-1 text-[15px] text-slate-600">Local onboarding checks and buddy information.</p><div className="mt-5 space-y-4">{checklists.map((item) => <article key={item.caseId} className="rounded-2xl border-[1.5px] border-[#C9A227] bg-white p-4 shadow-[0_6px_20px_rgba(201,162,39,0.16)]"><div className="flex flex-wrap justify-between gap-2"><div><p className="font-medium text-[#14532D]">{item.employee}</p><p className="text-sm text-[#8A6A0A]">{item.caseId}</p></div><p className="text-sm text-[#2F4A3A]"><span className="text-[#8A6A0A]">Buddy:</span> {item.buddy}</p></div><div className="mt-4 space-y-2">{item.items.map((check) => <label key={check.label} className="flex items-center gap-2 rounded-xl border border-[#E3C25B] px-3 py-3 text-[15px]"><input type="checkbox" defaultChecked={check.complete} className="accent-[#14532D]" /><span>{check.label}</span></label>)}</div></article>)}</div></section>;
}

export async function LmSupport() {
  const employees = await getLineManagerEmployees();
  return <section><h1 className="text-2xl font-bold text-[#1B2A41]">Support Actions</h1><p className="mt-1 text-[15px] text-slate-600">Practical support actions and local blockers.</p><LmEmployeeTable rows={employees} /></section>;
}

export async function LmObservations() {
  const eva = await getCase("ONB-005");
  return <section><h1 className="text-2xl font-bold text-[#1B2A41]">Observations</h1><p className="mt-1 text-[15px] text-slate-600">Local observation and feedback. Formal readiness is read-only here.</p><div className="mt-5"><ConflictBanner technicalLead={eva.conflict?.technicalLead} lineManager={eva.conflict?.lineManager} /></div><div className="mt-5 grid gap-4 lg:grid-cols-2"><ObservationForm /><div className="rounded-2xl border-[1.5px] border-[#C9A227] bg-white p-4"><h2 className="font-medium text-[#14532D]">Technical Lead formal readiness</h2><p className="mt-3 text-[15px] text-slate-600">Decision: <strong className="text-[#14532D]">{eva.conflict?.technicalLead}</strong></p><p className="mt-2 rounded-xl bg-[#EEF6F0] px-3 py-3 text-[15px] text-[#2F4A3A]">This value is read-only for the Line Manager and cannot be changed on this page.</p></div></div></section>;
}
