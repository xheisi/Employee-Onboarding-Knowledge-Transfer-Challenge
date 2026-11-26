REVOKE ALL ON public.onboarding_overview, public.employee_credentials, public.manager_accounts, public.manager_case_assignments FROM anon, authenticated;

DROP POLICY IF EXISTS "Read sample onboarding cases" ON public.onboarding_overview;

GRANT SELECT ON public.onboarding_overview, public.employee_credentials, public.manager_accounts, public.manager_case_assignments TO service_role;
