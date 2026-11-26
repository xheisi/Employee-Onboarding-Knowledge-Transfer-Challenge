// All data-access functions (OWNER: Person 1). Frontend calls these, never raw SQL.
// Each function uses Supabase if configured, otherwise falls back to lib/mockData.js
// so Persons 2 and 3 can build UI from minute one.
// TODO (Person 1): getAccessItems(caseId), getKtTasks(caseId), getEvidence(caseId),
//                  getBlockers(), getStats(), updateCaseStatus(id, status).
import { supabase } from "./supabase";
import { MOCK_CASES } from "./mockData";

export async function getCases() {
  if (!supabase) return MOCK_CASES;
  const { data, error } = await supabase
    .from("case_overview")
    .select("*")
    .order("id");
  if (error || !data) return MOCK_CASES;
  return data;
}
