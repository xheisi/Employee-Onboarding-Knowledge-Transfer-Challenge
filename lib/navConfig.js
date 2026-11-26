export const NAV = {
  pmo: [
    { label: "Dashboard", href: "/pmo" },
    { label: "Case tracker", href: "/pmo/cases" },
    { label: "Tasks & blockers", href: "/pmo/tasks" },
    { label: "Follow-ups", href: "/pmo/follow-ups" },
    { label: "Knowledge resources", href: "/pmo/resources" },
  ],
  "technical-lead": [
    { label: "Dashboard", href: "/technical-lead" },
    { label: "Learning activities", href: "/technical-lead/learning" },
    { label: "Evidence review", href: "/technical-lead/evidence" },
    { label: "Readiness validation", href: "/technical-lead/validation" },
  ],
  "line-manager": [
    { label: "Dashboard", href: "/line-manager" },
    { label: "My team", href: "/line-manager/team" },
    { label: "Onboarding checklist", href: "/line-manager/checklist" },
    { label: "Support actions", href: "/line-manager/support" },
    { label: "Observations", href: "/line-manager/observations" },
  ],
  hr: [],
  employee: [],
  management: [],
};

export const ROLE_ROUTES = {
  pmo: "/pmo",
  "technical-lead": "/technical-lead",
  "line-manager": "/line-manager",
  hr: "/dashboards/hr",
  employee: "/dashboards/employee",
  management: "/dashboards/management",
};
