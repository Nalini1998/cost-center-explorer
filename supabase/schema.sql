-- Cost Center Portfolio Demo
-- All records must be synthetic. This schema intentionally grants public SELECT only.
-- Run in the Supabase SQL Editor before importing the CSV files.

create table if not exists public.employees (
  employee_code text primary key,
  display_name text not null,
  display_email text not null,
  english_name text not null
);

create table if not exists public.cost_centers (
  cost_center_code text primary key,
  cost_center_name text not null unique,
  team_name text not null
);

create table if not exists public.monthly_allocations (
  record_key text primary key,
  month_start date not null,
  employee_code text not null references public.employees(employee_code),
  team_name text not null,
  cost_center_code text not null references public.cost_centers(cost_center_code),
  active boolean not null default true,
  status_change text not null check (
    status_change in ('Baseline', 'Continuing', 'New joiner', 'Leaver')
  ),
  cost_center_change text,
  note text,
  constraint monthly_allocations_employee_month_unique unique (month_start, employee_code)
);

create index if not exists monthly_allocations_month_idx
  on public.monthly_allocations(month_start);
create index if not exists monthly_allocations_employee_idx
  on public.monthly_allocations(employee_code);
create index if not exists monthly_allocations_cost_center_idx
  on public.monthly_allocations(cost_center_code);
create index if not exists monthly_allocations_team_idx
  on public.monthly_allocations(team_name);

-- Enable Row Level Security on all tables exposed to the browser.
alter table public.employees enable row level security;
alter table public.cost_centers enable row level security;
alter table public.monthly_allocations enable row level security;

-- Restrict browser roles to read-only access.
revoke all on table public.employees, public.cost_centers, public.monthly_allocations
  from anon, authenticated;

grant select on table public.employees, public.cost_centers, public.monthly_allocations
  to anon, authenticated;

drop policy if exists "Public can read demo employees" on public.employees;
create policy "Public can read demo employees"
  on public.employees for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read demo cost centers" on public.cost_centers;
create policy "Public can read demo cost centers"
  on public.cost_centers for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read demo monthly allocations" on public.monthly_allocations;
create policy "Public can read demo monthly allocations"
  on public.monthly_allocations for select
  to anon, authenticated
  using (true);

-- A read-only joined view keeps the frontend simple.
-- security_invoker ensures the base-table RLS rules are applied (Postgres 15+).
create or replace view public.cost_center_records
with (security_invoker = true)
as
select
  a.record_key,
  a.month_start,
  a.employee_code,
  e.display_name,
  a.team_name,
  c.cost_center_name,
  a.cost_center_code,
  e.display_email,
  e.english_name,
  a.active,
  a.status_change,
  a.cost_center_change,
  a.note
from public.monthly_allocations a
join public.employees e on e.employee_code = a.employee_code
join public.cost_centers c on c.cost_center_code = a.cost_center_code;

revoke all on table public.cost_center_records from anon, authenticated;
grant select on table public.cost_center_records to anon, authenticated;

-- No INSERT, UPDATE or DELETE grants/policies are created for anon/authenticated.
-- Import/update data as an administrator through the Supabase dashboard, never from
-- the public browser using a service_role key.
