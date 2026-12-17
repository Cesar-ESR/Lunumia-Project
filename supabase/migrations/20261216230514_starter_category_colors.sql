create function private.starter_expense_category_palette()
returns table (name text, normalized_name text, color text)
language sql
immutable
security invoker
set search_path = ''
as $function$
  select template.name, pg_catalog.lower(template.name), template.color
  from (values
    ('Alimentación', '#DC2626'),
    ('Transporte', '#EA580C'),
    ('Vivienda', '#CA8A04'),
    ('Servicios básicos', '#16A34A'),
    ('Salud', '#0D9488'),
    ('Entretenimiento', '#2563EB'),
    ('Compras personales', '#4F46E5'),
    ('Educación', '#9333EA'),
    ('Otros', '#DB2777')
  ) as template(name, color);
$function$;

revoke all on function private.starter_expense_category_palette()
  from public, anon, authenticated, service_role;

create or replace function private.provision_default_expense_categories(
  p_user_id uuid
)
returns integer
language plpgsql
security invoker
set search_path = ''
as $function$
declare
  inserted_count integer;
begin
  if p_user_id is null then
    raise exception 'default_category_owner_required' using errcode = '22004';
  end if;

  if exists (
    select 1
    from public.categories as category
    where category.user_id = p_user_id
      and category.deleted_at is null
      and category.is_system = false
  ) then
    return 0;
  end if;

  insert into public.categories (
    id, user_id, name, normalized_name, color, icon, is_system
  )
  select
    pg_catalog.gen_random_uuid(), p_user_id, template.name,
    template.normalized_name, template.color, null, false
  from private.starter_expense_category_palette() as template
  where not exists (
    select 1
    from public.categories as history
    where history.user_id = p_user_id
      and history.normalized_name = template.normalized_name
  )
  on conflict do nothing;

  get diagnostics inserted_count = row_count;
  return inserted_count;
end;
$function$;

-- Provisioning created the original templates in a single batch per owner.
-- Require that evidence of the original batch and an unedited target row.
with starter_batches as (
  select category.id, template.color,
    count(*) over (partition by category.user_id, category.created_at) as batch_size
  from public.categories as category
  join private.starter_expense_category_palette() as template
    on template.name = category.name
  where category.is_system = false
)
update public.categories as category
set color = starter_batches.color
from starter_batches
where category.id = starter_batches.id
  and starter_batches.batch_size > 1
  and category.deleted_at is null
  and category.created_at = category.updated_at
  and category.icon is null
  and category.color = '#2F6FED';
