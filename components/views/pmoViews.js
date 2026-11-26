import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import CaseTrackerTable from "@/components/ui/CaseTrackerTable";
import { getCases, getStats, getCase, getTasks, getFollowUps, getResources } from "@/lib/dataAccess";

export async function PmoDashboard() {
  const [stats, cases] = await Promise.all([getStats(), getCases()]);
  const risks = cases.filter((item) => item.risk === "High" || item.status === "Blocked" || item.case_id === "ONB-007" || item.case_id === "ONB-010");

  return (
    <section>
      <div><h1 className="text-2xl font-bold text-slate-900">PMO Dashboard</h1><p className="mt-1 text-sm text-slate-600">Portfolio overview and operational risks.</p></div>
      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatCard label="Total cases" value={stats.total} /><StatCard label="Blocked" value={stats.blocked} /><StatCard label="Stale" value={stats.stale} hint="ONB-007" /><StatCard label="Missing info" value={stats.missingInfo} /><StatCard label="Overdue" value={stats.overdue} hint="Follow-ups" />
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border-[1.5px] border-[#C9A227] bg-white shadow-[0_8px_24px_rgba(201,162,39,0.18)]">
        <div className="h-1.5 bg-[#C9A227]" />
        <div className="border-b border-[#E3C25B] bg-[#14532D] px-4 py-3.5"><h2 className="text-[15px] font-medium text-[#F6E7B0]">Short risk list</h2></div>
        <div className="divide-y divide-[#E3C25B]/60">{risks.map((item) => (
          <a key={item.case_id} href={`/pmo/cases/${item.case_id}`} className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 text-[15px] transition-colors duration-150 hover:bg-[#EEF6F0]/70">
            <div><span className="font-medium text-[#14532D]">{item.employee}</span><span className="ml-2 text-[14px] text-[#8A6A0A]">{item.case_id}</span>{!item.project && <span className="ml-2 rounded-full bg-[#FCEBEB] px-2.5 py-1 text-xs font-medium text-[#A32D2D]">Missing project</span>}{item.case_id === "ONB-007" && <span className="ml-2 rounded-full bg-[#FAEEDA] px-2.5 py-1 text-xs font-medium text-[#854F0B]">Stale update</span>}{item.case_id === "ONB-010" && <span className="ml-2 rounded-full bg-[#FAEEDA] px-2.5 py-1 text-xs font-medium text-[#854F0B]">No review date</span>}</div>
            <StatusBadge status={item.status} />
          </a>
        ))}</div>
      </div>
    </section>
  );
}

export async function PmoCases() {
  const cases = await getCases();
  return (
    <section>
      <div><h1 className="text-2xl font-bold text-slate-900">Case Tracker</h1><p className="mt-1 text-sm text-slate-600">Search and filter onboarding cases.</p></div>
      <div className="mt-4"><CaseTrackerTable cases={cases} /></div>
    </section>
  );
}

export async function PmoCaseDetail({ id }) {
  const item = await getCase(id);
  if (!item) return <section><h1 className="text-2xl font-bold">Case not found</h1><p className="mt-2 text-slate-600">No case exists for {id}.</p></section>;

  return (
    <section>
      <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-sm text-slate-500">{item.case_id}</p><h1 className="text-2xl font-bold text-slate-900">{item.employee}</h1></div><StatusBadge status={item.status} /></div>
      <div className="mt-5 flex gap-2 overflow-x-auto border-b text-sm">{["Overview", "Access", "KT progress", "Evidence", "Tasks"].map((tab, index) => <span key={tab} className={`whitespace-nowrap border-b-2 px-3 py-2 ${index === 0 ? "border-brand font-semibold text-brand" : "border-transparent text-slate-500"}`}>{tab}</span>)}</div>
      {item.conflict && <div className="mt-5 grid gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4 md:grid-cols-2"><div><p className="text-xs font-semibold uppercase text-amber-700">Technical Lead assessment</p><p className="mt-1 font-semibold">{item.conflict.technicalLead}</p></div><div><p className="text-xs font-semibold uppercase text-amber-700">Line Manager assessment</p><p className="mt-1 font-semibold">{item.conflict.lineManager}</p></div><p className="md:col-span-2 text-sm text-amber-900">{item.conflict.message}</p></div>}
      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border bg-white p-4"><h2 className="font-semibold">Overview</h2><dl className="mt-3 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-slate-500">Project</dt><dd className="mt-1 font-medium">{item.project || "Missing"}</dd></div><div><dt className="text-slate-500">Movement</dt><dd className="mt-1 font-medium">{item.movement}</dd></div><div><dt className="text-slate-500">Project Manager</dt><dd className="mt-1 font-medium">{item.project_manager || "Missing"}</dd></div><div><dt className="text-slate-500">Last update</dt><dd className="mt-1 font-medium">{item.last_update || "Missing"}</dd></div></dl>{item.stale && <p className="mt-3 rounded bg-amber-100 px-3 py-2 text-sm font-medium text-amber-800">Stale update — review required</p>}</div>
        <div className="rounded-lg border bg-white p-4"><h2 className="font-semibold">Access states</h2>{item.access.length === 0 ? <p className="mt-3 text-sm text-slate-500">No access records available.</p> : <div className="mt-3 space-y-3">{item.access.map((access) => <div key={access.name} className="border-b pb-3 last:border-0"><p className="text-sm font-semibold">{access.name}</p><div className="mt-2 grid grid-cols-4 gap-2 text-xs">{[["Requested", access.requested], ["Approved", access.approved], ["Provisioned", access.provisioned], ["Usable", access.usable]].map(([label, complete]) => <span key={label} className={`rounded px-2 py-1 text-center ${complete ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>{label}: {complete ? "Yes" : "No"}</span>)}</div></div>)}</div>}</div>
        <div className="rounded-lg border bg-white p-4"><h2 className="font-semibold">KT progress</h2><p className="mt-3 text-sm"><span className="text-slate-500">Current stage:</span> <strong>{item.ktStage}</strong></p></div>
        <div className="rounded-lg border bg-white p-4"><h2 className="font-semibold">AI-generated summary</h2><p className="mt-3 text-sm text-slate-600">Operational summary unavailable in this view. Suggested follow-up: verify missing information and assigned next actions with the case owner.</p></div>
      </div>
      <div className="mt-4 rounded-lg border bg-white p-4"><h2 className="font-semibold">Tasks and blockers</h2>{item.tasks.length === 0 ? <p className="mt-3 text-sm text-slate-500">No tasks recorded.</p> : <div className="mt-3 divide-y">{item.tasks.map((task) => <div key={task.id} className="py-3 text-sm"><p className="font-semibold">{task.title}</p><p className="mt-1 text-slate-600">Owner: {task.owner} · Due: {task.dueDate} · Next: {task.nextAction}</p></div>)}</div>}</div>
    </section>
  );
}

export async function PmoTasks() {
  const tasks = await getTasks();
  return (
    <section>
      <div><h1 className="text-2xl font-bold text-[#1B2A41]">Tasks &amp; Blockers</h1><p className="mt-1 text-[15px] text-slate-600">Every action has a responsible owner and next step.</p></div>
      <div className="mt-5 overflow-hidden rounded-2xl border-[1.5px] border-[#C9A227] bg-white shadow-[0_8px_24px_rgba(201,162,39,0.18)]">
        <div className="h-1.5 bg-[#C9A227]" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-[15px]">
            <thead className="bg-[#14532D] text-[#F6E7B0]"><tr>{["Case", "Task", "Owner", "Due date", "Next action", "Status"].map((header) => <th key={header} className="border-b border-[#E3C25B] px-4 py-3.5 text-[12px] font-medium uppercase tracking-wider">{header}</th>)}</tr></thead>
            <tbody className="text-[#1B2A41]">{tasks.map((task) => <tr key={task.id} className="border-t border-[#E3C25B]/60 transition-colors duration-150 hover:bg-[#EEF6F0]/70"><td className="px-4 py-4"><a href={`/pmo/cases/${task.caseId}`} className="font-medium text-[#14532D] underline decoration-[#C9A227] decoration-2 underline-offset-4">{task.caseId}</a></td><td className="px-4 py-4 font-medium">{task.title}</td><td className="px-4 py-4 text-[#2F4A3A]">{task.owner}</td><td className="px-4 py-4 text-[#2F4A3A]">{task.dueDate}</td><td className="px-4 py-4 text-[#2F4A3A]">{task.nextAction}</td><td className="px-4 py-4"><StatusBadge status={task.status === "Blocked" ? "Blocked" : "On Track"} /></td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export async function PmoFollowUps() {
  const followUps = await getFollowUps();
  return <section><div><h1 className="text-2xl font-bold text-slate-900">Follow-ups</h1><p className="mt-1 text-sm text-slate-600">Unanswered requests and overdue follow-ups.</p></div><div className="mt-5 space-y-3">{followUps.map((item) => <article key={item.caseId} className="rounded-lg border bg-white p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div><a href={`/pmo/cases/${item.caseId}`} className="font-semibold text-brand">{item.caseId} · {item.employee}</a><p className="mt-1 text-sm text-slate-600">Requested: {item.requested}</p></div><StatusBadge status={item.status === "Unanswered" ? "Access Pending" : "Blocked"} /></div><p className="mt-3 text-sm"><span className="text-slate-500">Request:</span> {item.request}</p><p className="mt-2 text-sm"><span className="text-slate-500">Responsible owner:</span> <strong>{item.owner}</strong></p><p className="mt-1 text-sm"><span className="text-slate-500">Next action:</span> {item.nextAction}</p></article>)}</div></section>;
}

export async function PmoResources() {
  const resources = await getResources();
  return <section><div><h1 className="text-2xl font-bold text-slate-900">Knowledge Resources</h1><p className="mt-1 text-sm text-slate-600">Document folder references only. No document copies or credentials are stored here.</p></div><div className="mt-5 grid gap-3 md:grid-cols-2">{resources.map((item) => <article key={item.caseId} className="rounded-lg border bg-white p-4"><p className="text-sm font-semibold text-brand">{item.caseId} · {item.employee}</p><p className="mt-2 text-sm font-medium">{item.type}</p><code className="mt-3 block rounded bg-slate-100 px-3 py-2 text-xs text-slate-700">{item.folder}</code></article>)}</div></section>;
}
