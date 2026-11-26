// Server-side AI endpoint (OWNER: Person 1). The API key stays HERE, never in browser code.
// Input:  POST { question: string, context: "pmo" | "management" | ... }
// Output: { answer: string, source: "groq" | "mock" }
// Behaviour: loads case data, asks Groq for an evidence-based answer, falls back to a mock
//            answer if GROQ_API_KEY is missing or the call fails.
// Rules for the model (keep in sync with docs/AGENT_SPEC.md): cite case IDs, say what is
// unknown, never invent data, always suggest a human check.
import { NextResponse } from "next/server";
import { getCases } from "@/lib/queries";

const MOCK = "Mock answer: ONB-008 is Blocked and ONB-002 still waits for Orion Portal and Helix Service Desk. Please verify with the PMO.";

export async function POST(req) {
  const { question = "", context = "pmo" } = await req.json().catch(() => ({}));
  const key = process.env.GROQ_API_KEY;
  if (!key) return NextResponse.json({ answer: MOCK, source: "mock" });

  try {
    const cases = await getCases();
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        temperature: 0.2,
        messages: [
          { role: "system", content: "You are an onboarding analyst. Use ONLY the provided data. Cite case IDs. State what is missing or conflicting. Do not invent facts. End with one recommended human check." },
          { role: "user", content: `View: ${context}\nData: ${JSON.stringify(cases)}\nQuestion: ${question}` },
        ],
      }),
    });
    if (!res.ok) throw new Error(`Groq ${res.status}`);
    const data = await res.json();
    return NextResponse.json({ answer: data.choices[0].message.content, source: "groq" });
  } catch (e) {
    return NextResponse.json({ answer: MOCK, source: "mock" });
  }
}
