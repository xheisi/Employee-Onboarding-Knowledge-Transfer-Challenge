-- Sample data (OWNER: Person 1). Run AFTER schema.sql. Fictional data from the starter pack only.
insert into projects (name) values ('Aurora'),('Nimbus'),('Helios'),('Orion'),('Atlas'),('Nova'),('Pulse'),('Vega')
on conflict do nothing;

insert into employees (full_name) values
('Mila Rowan'),('Leo Marin'),('Nora Venn'),('Aron Bell'),('Eva Stone'),
('Noah Lane'),('Iris Moon'),('Theo Park'),('Lina West'),('Owen Hart');

insert into onboarding_cases (id, employee_id, start_date, movement_type, project_id, manager_name, status, last_update) values
('ONB-001',1,'2026-10-05','New Hire',(select id from projects where name='Aurora'),'Jon Vale','Shadowing','2026-10-13'),
('ONB-002',2,'2026-10-07','Reallocation',(select id from projects where name='Nimbus'),'Sara Neri','Access Pending','2026-10-14'),
('ONB-003',3,'2026-09-28','New Hire',null,'Tomas Reed','On Track','2026-09-30'),
('ONB-004',4,'2026-10-01','Reallocation',(select id from projects where name='Helios'),null,'KT Started','2026-10-11'),
('ONB-005',5,'2026-09-21','New Hire',(select id from projects where name='Orion'),'Luca Gray','Ready with Support','2026-10-13'),
('ONB-006',6,'2026-10-12','New Hire',(select id from projects where name='Atlas'),'Maya Ford','Pre-Onboarding','2026-10-12'),
('ONB-007',7,'2026-09-15','Reallocation',(select id from projects where name='Nova'),'Rita Cole','On Track','2026-09-20'),
('ONB-008',8,'2026-10-03','New Hire',(select id from projects where name='Pulse'),'Mark Hale','Blocked','2026-10-14'),
('ONB-009',9,'2026-10-06','Reallocation',null,'Nina Cross','KT Started','2026-10-09'),
('ONB-010',10,'2026-09-29','New Hire',(select id from projects where name='Vega'),'Alex North','Partially Ready','2026-10-14');

-- Leo Marin access (Emails 1 and 2). "Active" is reported by Access Support but not yet confirmed usable.
insert into access_items (case_id, system_name, state, requested_on, owner, next_followup, note) values
('ONB-002','Nova VPN','approved','2026-10-07','Access Support',null,'Reported active 14 Oct; usability not confirmed by Leo'),
('ONB-002','Orion Portal','requested','2026-10-07','Application owner',null,'Awaiting application-owner approval'),
('ONB-002','Helix Service Desk','requested','2026-10-07','Access Support',null,'Not yet provisioned');

-- Evidence from the starter pack emails/updates.
insert into evidence (case_id, source, source_date, summary, reliability) values
('ONB-002','Email 1 - Project Manager','2026-10-07','Requested Nova VPN, Orion Portal, Helix Service Desk (code NIM-482)','reliable'),
('ONB-002','Email 2 - Access Support','2026-10-14','VPN active; Orion awaiting approval; Helix not provisioned','reliable'),
('ONB-005','Email 3 - Technical Lead','2026-10-13','Standard requests OK, two complex scenarios pending; Ready with Support','reliable'),
('ONB-005','Email 4 - Line Manager','2026-10-13','Says onboarding closed, working independently','conflicting'),
('ONB-009','Email 5 - PMO Coordinator','2026-10-08','Role, KT owner, readiness date requested; no response by 14 Oct','missing'),
('ONB-010','Update 6 - Employee','2026-10-14','Needs help for exceptions and production changes; no readiness review date','reliable'),
('ONB-007','Update 7 - Tracker','2026-09-20','On Track, access expected next week; no later update','stale'),
('ONB-006','Email 8 - KT Owner (Atlas)','2026-10-11','Docs in /Team/Operations/Onboarding; keep only folder reference, do not copy','reliable');
