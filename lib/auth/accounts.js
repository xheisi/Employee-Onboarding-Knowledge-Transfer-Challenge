import "server-only";
import { supabaseServer } from "@/lib/supabase-server";

export async function authenticateDemoAccount(role, username, password) {
  if (!supabaseServer) throw new Error("Database authentication is not configured.");

  if (role === "employee") {
    const { data, error } = await supabaseServer
      .from("employee_credentials")
      .select("id, case_id, username, password")
      .eq("username", username)
      .maybeSingle();
    if (error) throw new Error(`Employee credential lookup failed: ${error.message}`);
    if (!data || data.password !== password) return null;
    return { role: "employee", accountId: data.id, caseId: data.case_id };
  }

  if (role === "manager") {
    const { data, error } = await supabaseServer
      .from("manager_accounts")
      .select("id, manager_name, username, password")
      .eq("username", username)
      .maybeSingle();
    if (error) throw new Error(`Manager credential lookup failed: ${error.message}`);
    if (!data || data.password !== password) return null;
    return { role: "manager", accountId: data.id, managerName: data.manager_name };
  }

  return null;
}
