-- Read-only permission smoke check for the Cost Center portfolio database.
-- Run after schema.sql. Every public browser role should have SELECT and no DML access.

select
  has_table_privilege('anon', 'public.employees', 'select') as anon_can_select_employees,
  has_table_privilege('anon', 'public.employees', 'insert') as anon_can_insert_employees,
  has_table_privilege('anon', 'public.employees', 'update') as anon_can_update_employees,
  has_table_privilege('anon', 'public.employees', 'delete') as anon_can_delete_employees,
  has_table_privilege('anon', 'public.monthly_allocations', 'select') as anon_can_select_allocations,
  has_table_privilege('anon', 'public.monthly_allocations', 'insert') as anon_can_insert_allocations;

-- Expected:
-- select = true
-- insert/update/delete = false
