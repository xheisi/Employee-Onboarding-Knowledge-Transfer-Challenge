"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";

export default function CaseTrackerTable({ cases = [] }) {
  const [search, setSearch] = useState("");
  const [project, setProject] = useState("");
  const [movement, setMovement] = useState("");
  const [status, setStatus] = useState("");
  const [risk, setRisk] = useState("");

  const projects = useMemo(() => [...new Set(cases.map((item) => item.project).filter(Boolean))].sort(), [cases]);
  const statuses = useMemo(() => [...new Set(cases.map((item) => item.status))].sort(), [cases]);

  const filtered = cases.filter((item) => {
    const matchesSearch = `${item.case_id} ${item.employee}`.toLowerCase().includes(search.toLowerCase());
    const matchesProject = !project || (project === "Missing" ? !item.project : item.project === project);
    const matchesMovement = !movement || item.movement === movement;
    const matchesStatus = !status || item.status === status;
    const matchesRisk = !risk || item.risk === risk;
    return matchesSearch && matchesProject && matchesMovement && matchesStatus && matchesRisk;
  });

  return (
    <>
      <div className="mt-5 grid gap-3 rounded-2xl border-[1.5px] border-[#C9A227] bg-white p-4 shadow-[0_6px_20px_rgba(201,162,39,0.16)] sm:grid-cols-2 lg:grid-cols-5">
        <input value={search} onChange={(event) => setSearch(event.target.value)} aria-label="Search cases" placeholder="Search employee or case" className="rounded-xl border-[1.5px] border-[#E3C25B] px-3.5 py-3 text-[15px] text-[#1B2A41] outline-none placeholder:text-slate-400 focus:border-[#14532D] lg:col-span-2" />
        <select value={project} onChange={(event) => setProject(event.target.value)} aria-label="Filter by project" className="rounded-xl border-[1.5px] border-[#E3C25B] px-3.5 py-3 text-[15px] text-[#2F4A3A] outline-none focus:border-[#14532D]">
          <option value="">All projects</option>
          {projects.map((item) => <option key={item}>{item}</option>)}
          <option>Missing</option>
        </select>
        <select value={movement} onChange={(event) => setMovement(event.target.value)} aria-label="Filter by movement type" className="rounded-xl border-[1.5px] border-[#E3C25B] px-3.5 py-3 text-[15px] text-[#2F4A3A] outline-none focus:border-[#14532D]">
          <option value="">All movement types</option>
          <option>New Hire</option>
          <option>Reallocation</option>
        </select>
        <select value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Filter by status" className="rounded-xl border-[1.5px] border-[#E3C25B] px-3.5 py-3 text-[15px] text-[#2F4A3A] outline-none focus:border-[#14532D]">
          <option value="">All statuses</option>
          {statuses.map((item) => <option key={item}>{item}</option>)}
        </select>
        <select value={risk} onChange={(event) => setRisk(event.target.value)} aria-label="Filter by risk" className="rounded-xl border-[1.5px] border-[#E3C25B] px-3.5 py-3 text-[15px] text-[#2F4A3A] outline-none focus:border-[#14532D] lg:col-start-4">
          <option value="">All risks</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border-[1.5px] border-[#C9A227] bg-white shadow-[0_8px_24px_rgba(201,162,39,0.18)]">
        <div className="h-1.5 bg-[#C9A227]" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-[15px]">
            <thead className="bg-[#14532D] text-[#F6E7B0]">
              <tr>
                {["Case", "Employee", "Project", "Movement", "Status", "Risk", "Last update"].map((header) => (
                  <th key={header} className="border-b border-[#E3C25B] px-4 py-3.5 text-[12px] font-medium uppercase tracking-wider">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-[#1B2A41]">
              {filtered.map((item) => (
                <tr key={item.case_id} className="border-t border-[#E3C25B]/60 transition-colors duration-150 hover:bg-[#EEF6F0]/70">
                  <td className="px-4 py-4"><Link href={`/pmo/cases/${item.case_id}`} className="font-medium text-[#14532D] underline decoration-[#C9A227] decoration-2 underline-offset-4">{item.case_id}</Link></td>
                  <td className="px-4 py-4 font-medium">{item.employee}</td>
                  <td className="px-4 py-4">{item.project || <span className="rounded-full bg-[#FCEBEB] px-2.5 py-1 text-xs font-medium text-[#A32D2D]">Missing</span>}</td>
                  <td className="px-4 py-4 text-[#2F4A3A]">{item.movement}</td>
                  <td className="px-4 py-4"><StatusBadge status={item.status} /></td>
                  <td className="px-4 py-4"><span className={`rounded-full px-2.5 py-1 text-xs font-medium ${item.risk === "High" ? "bg-[#FCEBEB] text-[#A32D2D]" : item.risk === "Medium" ? "bg-[#FAEEDA] text-[#854F0B]" : "bg-[#EEF6F0] text-[#14532D]"}`}>{item.risk}</span></td>
                  <td className="px-4 py-4 text-[#2F4A3A]">{item.last_update}{item.case_id === "ONB-007" && <span className="ml-2 rounded-full bg-[#FAEEDA] px-2.5 py-1 text-xs font-medium text-[#854F0B]">Stale</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="px-4 py-8 text-center text-sm text-slate-500">No cases match the selected filters.</p>}
      </div>
    </>
  );
}
