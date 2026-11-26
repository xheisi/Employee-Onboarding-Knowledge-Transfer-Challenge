CREATE TABLE public.onboarding_overview (
    case_id TEXT PRIMARY KEY,
    employee TEXT NOT NULL,
    start_date DATE NOT NULL,
    movement TEXT NOT NULL,
    project TEXT,
    project_manager TEXT,
    status TEXT NOT NULL,
    last_update DATE
);

INSERT INTO public.onboarding_overview
(case_id, employee, start_date, movement, project, project_manager, status, last_update)
VALUES
('ONB-001','Mila Rowan','2026-10-05','New Hire','Aurora','Jon Vale','Shadowing','2026-10-13'),
('ONB-002','Leo Marin','2026-10-07','Reallocation','Nimbus','Sara Neri','Access Pending','2026-10-14'),
('ONB-003','Nora Venn','2026-09-28','New Hire',NULL,'Tomas Reed','On Track','2026-09-30'),
('ONB-004','Aron Bell','2026-10-01','Reallocation','Helios',NULL,'KT Started','2026-10-11'),
('ONB-005','Eva Stone','2026-09-21','New Hire','Orion','Luca Gray','Ready with Support','2026-10-13'),
('ONB-006','Noah Lane','2026-10-12','New Hire','Atlas','Maya Ford','Pre-Onboarding','2026-10-12'),
('ONB-007','Iris Moon','2026-09-15','Reallocation','Nova','Rita Cole','On Track','2026-09-20'),
('ONB-008','Theo Park','2026-10-03','New Hire','Pulse','Mark Hale','Blocked','2026-10-14'),
('ONB-009','Lina West','2026-10-06','Reallocation',NULL,'Nina Cross','KT Started','2026-10-09'),
('ONB-010','Owen Hart','2026-09-29','New Hire','Vega','Alex North','Partially Ready','2026-10-14');

ALTER TABLE public.onboarding_overview ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.onboarding_overview FROM anon, authenticated;
GRANT SELECT ON TABLE public.onboarding_overview TO anon, authenticated;
CREATE POLICY "Read sample onboarding cases"
ON public.onboarding_overview FOR SELECT TO anon, authenticated USING (true);
