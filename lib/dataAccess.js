import { getCases as getOverviewCases } from "./queries";

const ACCESS_BY_CASE = {
  "ONB-002": [
    { name: "VPN", requested: true, approved: true, provisioned: true, usable: true },
    { name: "Orion", requested: true, approved: false, provisioned: false, usable: false },
    { name: "Helix", requested: true, approved: true, provisioned: false, usable: false },
  ],
};

const TASKS = [
  { id: "T-001", caseId: "ONB-002", title: "Complete VPN validation", owner: "Leo Marin", dueDate: "2026-10-15", nextAction: "Confirm VPN can reach project resources", status: "In progress" },
  { id: "T-002", caseId: "ONB-008", title: "Document the onboarding blocker", owner: "Theo Park", dueDate: "2026-10-16", nextAction: "Add a reason before next PMO review", status: "Blocked" },
  { id: "T-003", caseId: "ONB-009", title: "Confirm Lina's project", owner: "Nina Cross", dueDate: "2026-10-15", nextAction: "Answer project clarification request", status: "Overdue" },
  { id: "T-004", caseId: "ONB-005", title: "Review Eva conflict", owner: "PMO Coordinator", dueDate: "2026-10-16", nextAction: "Capture TL and line-manager assessment evidence", status: "Open" },
];

const FOLLOW_UPS = [
  { caseId: "ONB-009", employee: "Lina West", requested: "2026-10-08", owner: "Nina Cross", request: "Confirm project assignment", status: "Unanswered", nextAction: "Request project confirmation by 2026-10-15" },
  { caseId: "ONB-002", employee: "Leo Marin", requested: "2026-10-12", owner: "Sara Neri", request: "Approve Orion access", status: "Overdue", nextAction: "Chase Orion access approval" },
];

const RESOURCES = [
  { caseId: "ONB-005", employee: "Eva Stone", folder: "Shared/Onboarding/Eva-ONB-005/KT/", type: "Knowledge-transfer evidence" },
  { caseId: "ONB-002", employee: "Leo Marin", folder: "Shared/Onboarding/Leo-ONB-002/Nimbus/", type: "Project access and handover" },
  { caseId: "ONB-009", employee: "Lina West", folder: "Shared/Onboarding/Lina-ONB-009/Project-Pending/", type: "Project clarification and KT notes" },
];

const LEARNING_ACTIVITIES = [
  { caseId: "ONB-005", employee: "Eva Stone", topic: "Incident handover", owner: "M. Chen", stage: "Supported execution", dueDate: "2026-10-16", status: "Scheduled" },
  { caseId: "ONB-002", employee: "Leo Marin", topic: "Nimbus operations", owner: "S. Neri", stage: "Shadowing", dueDate: "2026-10-17", status: "In progress" },
  { caseId: "ONB-010", employee: "Owen Hart", topic: "Vega release process", owner: "A. North", stage: "Independent execution", dueDate: "2026-10-18", status: "Partially Ready" },
];

const VALIDATION_HISTORY = [
  { caseId: "ONB-005", date: "2026-10-13", decision: "Ready with Support", evidence: "Practical incident walkthrough and TL assessment.", validator: "Technical Lead" },
  { caseId: "ONB-010", date: null, decision: "Partially Ready", evidence: "Review date not recorded.", validator: "Technical Lead" },
];

const LOCAL_CHECKLISTS = [
  { caseId: "ONB-005", employee: "Eva Stone", buddy: "Marco Belli", items: [{ label: "Team introduction", complete: true }, { label: "Local workspace tour", complete: true }, { label: "Shift handover observation", complete: false }] },
  { caseId: "ONB-002", employee: "Leo Marin", buddy: "Sara Neri", items: [{ label: "Team introduction", complete: true }, { label: "Local tools overview", complete: false }] },
];

const SUPPORT_ACTIONS = [
  { caseId: "ONB-005", employee: "Eva Stone", action: "Pair Eva with a buddy for one incident handover", owner: "Luca Gray", dueDate: "2026-10-17", status: "Open" },
  { caseId: "ONB-008", employee: "Theo Park", action: "Clarify missing blocker reason", owner: "Mark Hale", dueDate: "2026-10-16", status: "Blocked" },
  { caseId: "ONB-009", employee: "Lina West", action: "Confirm local project placement", owner: "Nina Cross", dueDate: "2026-10-15", status: "Overdue" },
];

const LINE_MANAGER_EMPLOYEES = [
  { id: "ONB-002", employee: "Leo Marin", project: "Nimbus", status: "Blocked", blocker: "Orion Portal approval", action: "Follow up with Access Support", owner: "Access Support", actionStatus: "Open" },
  { id: "ONB-002", employee: "Leo Marin", project: "Nimbus", status: "Blocked", blocker: "Helix account missing", action: "Request provisioning", owner: "Platform Team", actionStatus: "In Progress" },
  { id: "ONB-005", employee: "Eva Stone", project: "Orion", status: "Review", blocker: "No major practical blocker reported", action: "Check with employee", owner: "Eva Stone", actionStatus: "Open" },
  { id: "ONB-007", employee: "Iris Moon", project: "Nova", status: "Stale", blocker: "No recent progress update", action: "Contact employee", owner: "Line Manager", actionStatus: "Open" },
  { id: "ONB-008", employee: "Theo Park", project: "Pulse", status: "Blocked", blocker: "Blocker needs investigation", action: "Identify and assign owner", owner: "Unassigned", actionStatus: "Open" },
];

const TECHNICAL_LEAD_ACTIVITIES = [
  { id: "ONB-002", employee: "Leo Marin", project: "Nimbus", activity: "Project architecture", progress: "Not started", assessment: "Not assessed", ktOwner: "Unassigned" },
  { id: "ONB-002", employee: "Leo Marin", project: "Nimbus", activity: "Environment setup", progress: "Blocked by access", assessment: "Not assessed", ktOwner: "Access Support" },
  { id: "ONB-002", employee: "Leo Marin", project: "Nimbus", activity: "Codebase walkthrough", progress: "Not started", assessment: "Not assessed", ktOwner: "Unassigned" },
  { id: "ONB-005", employee: "Eva Stone", project: "Orion", activity: "Standard requests", progress: "Completed", assessment: "Demonstrated", ktOwner: "M. Chen" },
  { id: "ONB-005", employee: "Eva Stone", project: "Orion", activity: "Complex scenarios", progress: "Pending", assessment: "Not assessed", ktOwner: "M. Chen" },
  { id: "ONB-010", employee: "Owen Hart", project: "Vega", activity: "Daily standard activities", progress: "Independent execution", assessment: "Demonstrated", ktOwner: "A. North" },
  { id: "ONB-010", employee: "Owen Hart", project: "Vega", activity: "Exceptions and production changes", progress: "Supported execution needed", assessment: "Pending", ktOwner: "A. North" },
];

export async function getCases() {
  const cases = await getOverviewCases();
  return cases.map((item) => ({
    ...item,
    risk: item.status === "Blocked" ? "High" : item.project === null ? "High" : item.status === "Partially Ready" ? "Medium" : item.status === "Access Pending" ? "Medium" : "Low",
  }));
}

export async function getCase(id) {
  const item = (await getCases()).find((entry) => entry.case_id === id);
  if (!item) return null;

  return {
    ...item,
    ktStage: item.status === "Shadowing" ? "Shadowing" : item.status === "KT Started" ? "Supported execution" : "Independent execution",
    access: ACCESS_BY_CASE[id] || [],
    tasks: TASKS.filter((task) => task.caseId === id),
    evidence: item.case_id === "ONB-005"
      ? [
          { name: "TL practical assessment", result: "Ready with Support", date: "2026-10-13", reference: "Shared/Onboarding/Eva-ONB-005/Evidence/TL-assessment.pdf" },
          { name: "Line-manager observation", result: "Needs More Practice", date: "2026-10-13", reference: "Shared/Onboarding/Eva-ONB-005/Evidence/LM-observation.docx" },
        ]
      : [],
    conflict: item.case_id === "ONB-005"
      ? { technicalLead: "Ready with Support", lineManager: "Needs More Practice", message: "The two assessments conflict and must remain visible." }
      : null,
    stale: item.case_id === "ONB-007",
  };
}

export async function getTasks() {
  return TASKS;
}

export async function getFollowUps() {
  return FOLLOW_UPS;
}

export async function getResources() {
  return RESOURCES;
}

export async function getLearningActivities() {
  return LEARNING_ACTIVITIES;
}

export async function getValidationHistory() {
  return VALIDATION_HISTORY;
}

export async function getLocalChecklists() {
  return LOCAL_CHECKLISTS;
}

export async function getSupportActions() {
  return SUPPORT_ACTIONS;
}

export async function getStats() {
  const cases = await getCases();
  return {
    total: cases.length,
    blocked: cases.filter((item) => item.status === "Blocked").length,
    stale: cases.filter((item) => item.case_id === "ONB-007").length,
    missingInfo: cases.filter((item) => !item.project || !item.project_manager).length,
    overdue: cases.filter((item) => item.case_id === "ONB-009").length,
  };
}

export async function getLineManagerEmployees() {
  return LINE_MANAGER_EMPLOYEES;
}

export async function getTechnicalLeadActivities() {
  return TECHNICAL_LEAD_ACTIVITIES;
}
