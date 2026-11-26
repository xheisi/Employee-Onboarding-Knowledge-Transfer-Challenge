import "server-only";
import { supabaseServer } from "@/lib/supabase-server";

export async function getAuthorizedCases(session) {
  if (!supabaseServer) throw new Error("Database authentication is not configured.");

  if (session.role === "employee") {
    if (!session.caseId) return [];
    const { data, error } = await supabaseServer
      .from("onboarding_overview")
      .select("case_id, employee, start_date, movement, project, project_manager, status, last_update")
      .eq("case_id", session.caseId)
      .limit(1);
    if (error) throw new Error(`Authorized employee case query failed: ${error.message}`);
    return data || [];
  }

  if (session.role === "manager") {
    const { data: assignments, error: assignmentError } = await supabaseServer
      .from("manager_case_assignments")
      .select("case_id")
      .eq("manager_id", session.accountId);
    if (assignmentError) throw new Error(`Manager assignment query failed: ${assignmentError.message}`);

    const caseIds = (assignments || []).map((assignment) => assignment.case_id);
    if (caseIds.length === 0) return [];

    const { data, error } = await supabaseServer
      .from("onboarding_overview")
      .select("case_id, employee, start_date, movement, project, project_manager, status, last_update")
      .in("case_id", caseIds)
      .order("case_id");
    if (error) throw new Error(`Authorized manager cases query failed: ${error.message}`);
    return data || [];
  }

  return [];
}

export async function getAuthorizedCase(session, requestedCaseId) {
  if (!requestedCaseId) return null;
  const cases = await getAuthorizedCases(session);
  return cases.find((item) => item.case_id === requestedCaseId) || null;
}
