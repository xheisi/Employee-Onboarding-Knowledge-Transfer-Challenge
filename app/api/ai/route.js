// Server-side AI endpoint (OWNER: Person 1). The API key stays HERE, never in browser code.
// Input:  POST { question: string, context: "pmo" | "management" | ... }
// Output: { answer: string, source: "groq" | "mock" }
// Behaviour: loads case data, asks Groq for an evidence-based answer, falls back to a mock
//            answer if GROQ_API_KEY is missing or the call fails.
// Rules for the model (keep in sync with docs/AGENT_SPEC.md): cite case IDs, say what is
// unknown, never invent data, always suggest a human check.
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSessionFromCookies } from "@/lib/auth/session";
import { getAuthorizedCases } from "@/lib/auth/authorization";

const MOCK = "Mock answer: ONB-008 is Blocked and ONB-002 still waits for Orion Portal and Helix Service Desk. Please verify with the PMO.";

export async function POST(req) {
  const session = await getSessionFromCookies(cookies());
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { question = "", context = "pmo" } = await req.json().catch(() => ({}));
  const key = process.env.GROQ_API_KEY;
  const authorizedCases = await getAuthorizedCases(session);
  if (!key) return NextResponse.json({ answer: "Authorized mock summary: verify missing information and assigned next actions with the case owner.", source: "mock" });

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        temperature: 0.2,
        messages: [
          { role: "system", content: "You are an onboarding analyst. Use ONLY the provided authorized data. Cite case IDs. State what is missing or conflicting. Never invent facts. End with one recommended human check." },
          { role: "user", content: `View: ${context}\nData: ${JSON.stringify(authorizedCases)}\nQuestion: ${question}` },
        ],
      }),
    });
    if (!res.ok) throw new Error(`Groq ${res.status}`);
    const data = await res.json();
    return NextResponse.json({ answer: data.choices[0].message.content, source: "groq" });
  } catch (error) {
    console.error("Groq request failed:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ answer: "Authorized mock summary: verify missing information and assigned next actions with the case owner.", source: "mock" });
  }
}
