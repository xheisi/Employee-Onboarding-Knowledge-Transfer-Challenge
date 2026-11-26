"use client";

import { useState } from "react";

export default function ReadinessValidationForm() {
  const [decision, setDecision] = useState("");
  const [evidence, setEvidence] = useState("");

  return (
    <form className="rounded-lg border bg-white p-4" onSubmit={(event) => event.preventDefault()}>
      <h2 className="font-semibold">Record readiness validation</h2>
      <label className="mt-4 block text-sm"><span className="mb-1.5 block font-medium text-slate-700">Human decision</span>
        <select value={decision} onChange={(event) => setDecision(event.target.value)} required className="w-full rounded-md border border-slate-200 px-3 py-2">
          <option value="">Select readiness</option>
          <option>Not Ready</option>
          <option>Partially Ready</option>
          <option>Ready with Support</option>
          <option>Ready</option>
        </select>
      </label>
      <label className="mt-4 block text-sm"><span className="mb-1.5 block font-medium text-slate-700">Required evidence note</span>
        <textarea value={evidence} onChange={(event) => setEvidence(event.target.value)} required minLength={10} placeholder="Describe the practical evidence supporting this human decision" className="min-h-28 w-full rounded-md border border-slate-200 px-3 py-2" />
      </label>
      <button type="submit" className="mt-4 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white">Save validation</button>
      <p className="mt-3 text-xs text-slate-500">Readiness is an explicit human decision; training completion percentage is not used to calculate it.</p>
    </form>
  );
}
