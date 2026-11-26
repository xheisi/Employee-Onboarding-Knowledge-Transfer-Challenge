// All data-access functions (OWNER: Person 1). Frontend calls these, never raw SQL.
import "server-only";
import { supabaseServer } from "./supabase-server";

export async function getCases() {
  if (!supabaseServer) {
    throw new Error("Supabase server authentication is not configured. Set SUPABASE_SECRET_KEY.");
  }

  const { data, error } = await supabaseServer
    .from("onboarding_overview")
    .select("case_id, employee, start_date, movement, project, project_manager, status, last_update")
    .order("case_id");

  if (error) {
    throw new Error(`Supabase onboarding_overview query failed: ${error.message}`);
  }

  return data || [];
}
