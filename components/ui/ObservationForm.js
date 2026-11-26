"use client";

import { useState } from "react";

export default function ObservationForm() {
  const [observation, setObservation] = useState("");
  const [assessment, setAssessment] = useState("");

  return (
    <form className="rounded-lg border bg-white p-4" onSubmit={(event) => event.preventDefault()}>
      <h2 className="font-semibold">Add observation</h2>
      <label className="mt-4 block text-sm"><span className="mb-1.5 block font-medium">Local assessment</span>
        <select value={assessment} onChange={(event) => setAssessment(event.target.value)} className="w-full rounded-md border border-slate-200 px-3 py-2">
          <option value="">Select assessment</option>
          <option>Needs More Practice</option>
          <option>On Track Locally</option>
          <option>Ready for Observation</option>
        </select>
      </label>
      <label className="mt-4 block text-sm"><span className="mb-1.5 block font-medium">Observation and feedback</span>
        <textarea value={observation} onChange={(event) => setObservation(event.target.value)} required className="min-h-28 w-full rounded-md border border-slate-200 px-3 py-2" placeholder="Record the practical observation" />
      </label>
      <button type="submit" className="mt-4 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white">Save observation</button>
    </form>
  );
}
