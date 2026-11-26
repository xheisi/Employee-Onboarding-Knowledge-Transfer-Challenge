-- Database schema (OWNER: Person 1). Run FIRST in Supabase > SQL Editor, then run seed.sql.
-- Access states follow Reference A: requested, approved and usable are DIFFERENT.
-- Never store passwords or credentials in any table.

create table if not exists projects (
  id serial primary key,
  name text unique not null
);

create table if not exists employees (
  id serial primary key,
  full_name text not null
);

create table if not exists onboarding_cases (
  id text primary key,                         -- e.g. ONB-001
  employee_id int references employees(id),
  start_date date,
  movement_type text,                          -- New Hire | Reallocation
  project_id int references projects(id),      -- nullable: missing info is a valid case
  manager_name text,                           -- nullable on purpose
  status text not null,
  last_update date
);

create table if not exists access_items (
  id serial primary key,
  case_id text references onboarding_cases(id),
  system_name text not null,
  state text check (state in ('requested','approved','usable')) default 'requested',
  requested_on date,
  owner text,
  next_followup date,
  note text
);

create table if not exists kt_tasks (
  id serial primary key,
  case_id text references onboarding_cases(id),
  topic text not null,
  stage text check (stage in ('shadowing','supported','independent')),
  kt_owner text
);

create table if not exists evidence (
  id serial primary key,
  case_id text references onboarding_cases(id),
  source text,                                 -- e.g. Technical Lead email
  source_date date,
  summary text,
  reliability text check (reliability in ('reliable','conflicting','stale','missing'))
);

create table if not exists ai_insights (
  id serial primary key,
  case_id text references onboarding_cases(id),
  summary text,
  created_at timestamptz default now()
);

-- Flat view the frontend reads through getCases() in lib/queries.js
create or replace view case_overview as
select c.id, e.full_name as employee, c.start_date, c.movement_type as movement,
       p.name as project, c.manager_name as manager, c.status, c.last_update
from onboarding_cases c
join employees e on e.id = c.employee_id
left join projects p on p.id = c.project_id;

-- TODO (Person 1): enable Row Level Security and add read policies before the final demo:
-- alter table onboarding_cases enable row level security;
-- create policy "read all (demo)" on onboarding_cases for select using (true);
