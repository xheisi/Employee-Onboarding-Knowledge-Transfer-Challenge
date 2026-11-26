import "server-only";
import { NextResponse } from "next/server";
import { authenticateDemoAccount } from "@/lib/auth/accounts";
import { createSessionToken, getSessionCookieOptions, getSessionCookieName } from "@/lib/auth/session";

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const role = body.role;
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username || !password || (role !== "employee" && role !== "manager")) {
      return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
    }

    const account = await authenticateDemoAccount(role, username, password);
    if (!account) {
      return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
    }

    const token = await createSessionToken({
      role: account.role,
      accountId: account.accountId,
      ...(account.caseId ? { caseId: account.caseId } : {}),
    });

    const response = NextResponse.json({
      redirectTo: account.role === "employee" ? "/dashboards/employee" : "/dashboards/line-manager",
    });
    response.cookies.set(getSessionCookieName(), token, getSessionCookieOptions());
    return response;
  } catch (error) {
    console.error("Login database/authentication error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json({ error: "Authentication service unavailable" }, { status: 500 });
  }
}
