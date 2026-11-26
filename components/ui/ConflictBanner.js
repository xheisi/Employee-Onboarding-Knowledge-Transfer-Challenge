export default function ConflictBanner({ technicalLead, lineManager, title = "Conflicting assessments" }) {
  return (
    <div className="rounded-lg border border-amber-300 bg-amber-50 p-4">
      <h2 className="font-semibold text-amber-900">{title}</h2>
      <p className="mt-1 text-sm text-amber-800">Both assessments remain visible. They have not been merged or overwritten.</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div className="rounded-md border border-amber-200 bg-white p-3"><p className="text-xs font-semibold uppercase text-slate-500">Technical Lead</p><p className="mt-1 font-medium">{technicalLead || "Missing"}</p></div>
        <div className="rounded-md border border-amber-200 bg-white p-3"><p className="text-xs font-semibold uppercase text-slate-500">Line Manager</p><p className="mt-1 font-medium">{lineManager || "Missing"}</p></div>
      </div>
    </div>
  );
}
