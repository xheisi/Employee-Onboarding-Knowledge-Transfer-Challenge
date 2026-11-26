"use client";
// AI assistant panel (OWNER: Person 3 builds UI, Person 1 owns /api/ai).
// Sends a question to /api/ai and shows the answer plus its source (groq or mock).
// TODO: insight cards, suggested questions, "AI can be wrong, verify" notice, loading/error states.
import { useState } from "react";

export default function AIAssistant({ context = "pmo" }) {
  const [question, setQuestion] = useState("Which cases need intervention and why?");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function ask() {
    setLoading(true);
    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, context }),
      });
      const data = await res.json();
      setAnswer(`${data.answer}\n\n(source: ${data.source}. AI output must be checked by a human.)`);
    } catch {
      setAnswer("Could not reach the AI endpoint.");
    }
    setLoading(false);
  }

  return (
    <div className="rounded-lg border bg-white p-4">
      <div className="mb-2 font-semibold">AI assistant</div>
      <textarea className="w-full rounded border p-2 text-sm" rows={2}
        value={question} onChange={(e) => setQuestion(e.target.value)} />
      <button onClick={ask} disabled={loading}
        className="mt-2 rounded bg-brand px-3 py-1.5 text-sm text-white disabled:opacity-50">
        {loading ? "Thinking..." : "Ask"}
      </button>
      {answer && <pre className="mt-3 whitespace-pre-wrap text-sm text-slate-700">{answer}</pre>}
    </div>
  );
}
