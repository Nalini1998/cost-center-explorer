-- The import RPC is SECURITY INVOKER and runs as service_role.
-- Grant only the DML privileges needed by that backend role.
-- Public browser roles remain SELECT-only under RLS.
grant select, insert, update on table public.employees to service_role;
grant select, insert, update on table public.cost_centers to service_role;
grant select, insert, update on table public.monthly_allocations to service_role;
