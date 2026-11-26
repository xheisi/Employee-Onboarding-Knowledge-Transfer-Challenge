import StatusBadge from "@/components/StatusBadge";
import StatCard from "@/components/StatCard";
import ConflictBanner from "@/components/ui/ConflictBanner";
import ReadinessValidationForm from "@/components/ui/ReadinessValidationForm";
import { getTechnicalLeadActivities, getCase, getValidationHistory } from "@/lib/dataAccess";

const TL_COLUMNS = ["Employee", "Project", "KT activity", "Progress stage", "Technical assessment"];

function TlProgress({ progress, assessment }) {
  const progressStyle = progress.includes("Blocked") ? "bg-[#FCEBEB] text-[#A32D2D]" : progress === "Completed" || progress === "Independent execution" ? "bg-[#EEF6F0] text-[#14532D]" : "bg-[#FAEEDA] text-[#854F0B]";
  const assessmentStyle = assessment === "Demonstrated" ? "bg-[#EEF6F0] text-[#14532D]" : assessment === "Pending" ? "bg-[#FAEEDA] text-[#854F0B]" : "bg-slate-100 text-slate-600";
  return <><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${progressStyle}`}>{progress}</span><p className="mt-2"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${assessmentStyle}`}>{assessment}</span></p></>;
}

function TlActivityTable({ rows }) {
  return (
    <div className="mt-5 overflow-hidden rounded-2xl border-[1.5px] border-[#C9A227] bg-white shadow-[0_8px_24px_rgba(201,162,39,0.18)]">
      <div className="h-1.5 bg-[#C9A227]" />
      <div className="overflow-x-auto"><table className="w-full min-w-[980px] text-left text-[15px]"><thead className="bg-[#14532D] text-[#F6E7B0]"><tr>{TL_COLUMNS.map((header) => <th key={header} className="border-b border-[#E3C25B] px-4 py-3.5 text-[12px] font-medium uppercase tracking-wider">{header}</th>)}</tr></thead><tbody className="text-[#1B2A41]">{rows.map((item, index) => <tr key={`${item.id}-${item.activity}-${index}`} className="border-t border-[#E3C25B]/60 transition-colors duration-150 hover:bg-[#EEF6F0]/70"><td className="px-4 py-4 font-medium text-[#14532D]">{item.employee}<p className="mt-1 text-xs font-normal text-[#8A6A0A]">{item.id}</p></td><td className="px-4 py-4">{item.project}</td><td className="px-4 py-4"><p className="font-medium">{item.activity}</p><p className="mt-1 text-xs text-[#8A6A0A]">KT owner: {item.ktOwner}</p></td><td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${item.progress.includes("Blocked") ? "bg-[#FCEBEB] text-[#A32D2D]" : item.progress === "Completed" || item.progress === "Independent execution" ? "bg-[#EEF6F0] text-[#14532D]" : "bg-[#FAEEDA] text-[#854F0B]"}`}>{item.progress}</span></td><td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${item.assessment === "Demonstrated" ? "bg-[#EEF6F0] text-[#14532D]" : item.assessment === "Pending" ? "bg-[#FAEEDA] text-[#854F0B]" : "bg-slate-100 text-slate-600"}`}>{item.assessment}</span></td></tr>)}</tbody></table></div>
    </div>
  );
}

export async function TlDashboard() {
  const activities = await getTechnicalLeadActivities();
  const blocked = activities.filter((item) => item.progress.includes("Blocked")).length;
  const demonstrated = activities.filter((item) => item.assessment === "Demonstrated").length;
  return <section><h1 className="text-2xl font-bold text-[#1B2A41]">Technical Lead Dashboard</h1><p className="mt-1 text-[15px] text-slate-600">Knowledge transfer activities and technical readiness.</p><div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4"><StatCard label="Assigned employees" value="3" /><StatCard label="KT activities" value={activities.length} /><StatCard label="Blocked" value={blocked} /><StatCard label="Demonstrated" value={demonstrated} /></div><TlActivityTable rows={activities} /></section>;
}

export async function TlLearning() {
  const activities = await getTechnicalLeadActivities();
  return <section><h1 className="text-2xl font-bold text-[#1B2A41]">Learning Activities</h1><p className="mt-1 text-[15px] text-slate-600">Plan, schedule, and track technical knowledge transfer activities.</p><TlActivityTable rows={activities} /></section>;
}

export async function TlEvidence() {
  const eva = await getCase("ONB-005");
  return <section><h1 className="text-2xl font-bold text-[#1B2A41]">Evidence Review</h1><p className="mt-1 text-[15px] text-slate-600">Review practical evidence and conflicting assessments.</p><div className="mt-5"><ConflictBanner technicalLead={eva.conflict?.technicalLead} lineManager={eva.conflict?.lineManager} /></div><div className="mt-5 grid gap-3 md:grid-cols-2">{eva.evidence.map((item) => <article key={item.name} className="rounded-2xl border-[1.5px] border-[#C9A227] bg-white p-4 shadow-[0_6px_20px_rgba(201,162,39,0.16)]"><p className="font-medium text-[#14532D]">{item.name}</p><p className="mt-2 text-[15px]"><span className="text-[#8A6A0A]">Result:</span> {item.result}</p><p className="mt-1 text-[15px]"><span className="text-[#8A6A0A]">Date:</span> {item.date}</p><code className="mt-3 block rounded-xl bg-[#EEF6F0] px-3 py-2 text-xs text-[#2F4A3A]">{item.reference}</code></article>)}</div></section>;
}

export async function TlValidation() {
  const history = await getValidationHistory();
  return <section><h1 className="text-2xl font-bold text-[#1B2A41]">Readiness Validation</h1><p className="mt-1 text-[15px] text-slate-600">Make explicit human decisions backed by required evidence.</p><div className="mt-5 grid gap-4 lg:grid-cols-2"><ReadinessValidationForm /><div className="rounded-2xl border-[1.5px] border-[#C9A227] bg-white p-4 shadow-[0_6px_20px_rgba(201,162,39,0.16)]"><h2 className="font-medium text-[#14532D]">Validation history</h2><div className="mt-3 divide-y divide-[#E3C25B]/60">{history.map((item) => <div key={`${item.caseId}-${item.date || "pending"}`} className="py-3 text-[15px]"><div className="flex items-center justify-between gap-2"><strong className="text-[#14532D]">{item.caseId}</strong><StatusBadge status={item.decision} /></div><p className="mt-2 text-[#2F4A3A]">Review date: {item.date || "Missing — no review date"}</p><p className="mt-1 text-[#2F4A3A]">Evidence: {item.evidence}</p><p className="mt-1 text-xs text-[#8A6A0A]">Validated by {item.validator}</p></div>)}</div></div></div></section>;
}

export const TL_VIEWS = {
  dashboard: TlDashboard,
  learning: TlLearning,
  evidence: TlEvidence,
  validation: TlValidation,
};
