create or replace function public.import_cost_center_dataset(
  p_employees jsonb,
  p_cost_centers jsonb,
  p_allocations jsonb
)
returns jsonb
language plpgsql
security invoker
set search_path = pg_catalog, public
as $$
declare
  v_employees integer;
  v_cost_centers integer;
  v_allocations integer;
begin
  if jsonb_typeof(p_employees) <> 'array' or jsonb_typeof(p_cost_centers) <> 'array' or jsonb_typeof(p_allocations) <> 'array' then
    raise exception 'All import parameters must be JSON arrays';
  end if;
  v_employees := jsonb_array_length(p_employees);
  v_cost_centers := jsonb_array_length(p_cost_centers);
  v_allocations := jsonb_array_length(p_allocations);
  if v_employees > 500 or v_cost_centers > 100 or v_allocations > 10000 then
    raise exception 'Import exceeds the allowed row limits';
  end if;

  insert into public.employees (employee_code, display_name, display_email, english_name)
  select employee_code, display_name, display_email, english_name
  from jsonb_to_recordset(p_employees) as x(employee_code text, display_name text, display_email text, english_name text)
  on conflict (employee_code) do update set display_name=excluded.display_name, display_email=excluded.display_email, english_name=excluded.english_name;

  insert into public.cost_centers (cost_center_code, cost_center_name, team_name)
  select cost_center_code, cost_center_name, team_name
  from jsonb_to_recordset(p_cost_centers) as x(cost_center_code text, cost_center_name text, team_name text)
  on conflict (cost_center_code) do update set cost_center_name=excluded.cost_center_name, team_name=excluded.team_name;

  insert into public.monthly_allocations (record_key, month_start, employee_code, team_name, cost_center_code, active, status_change, cost_center_change, note)
  select record_key, month_start, employee_code, team_name, cost_center_code, active, status_change, cost_center_change, note
  from jsonb_to_recordset(p_allocations) as x(record_key text, month_start date, employee_code text, team_name text, cost_center_code text, active boolean, status_change text, cost_center_change text, note text)
  on conflict (record_key) do update set
    month_start=excluded.month_start, employee_code=excluded.employee_code, team_name=excluded.team_name,
    cost_center_code=excluded.cost_center_code, active=excluded.active, status_change=excluded.status_change,
    cost_center_change=excluded.cost_center_change, note=excluded.note;

  return jsonb_build_object('upserted_employees',v_employees,'upserted_cost_centers',v_cost_centers,'upserted_allocations',v_allocations);
end;
$$;
revoke all on function public.import_cost_center_dataset(jsonb,jsonb,jsonb) from public, anon, authenticated;
grant execute on function public.import_cost_center_dataset(jsonb,jsonb,jsonb) to service_role;
