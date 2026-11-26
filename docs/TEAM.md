<!-- Who does what + shared rules. Keep this file updated during the hackathon. -->
# Team split

| Person | Role | Branch | Owns |
|---|---|---|---|
| 1 | Backend, DB, AI | `backend-ai` | database/, lib/supabase.js, lib/queries.js, app/api/ai |
| 2 | Frontend operational | `frontend-operational` | dashboards/pmo, technical-lead, line-manager, Sidebar, Topbar |
| 3 | Frontend administrative | `frontend-administrative` | dashboards/hr, employee, management, AIAssistant, charts |

Shared (change only after telling the others): components/StatCard, StatusBadge, CaseTable, lib/constants.js.

Rules: never commit .env.local, no passwords or credentials anywhere, pull before you push, small commits.
