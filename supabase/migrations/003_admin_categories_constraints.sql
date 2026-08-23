do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'categories_name_not_blank_check'
      and conrelid = 'public.categories'::regclass
  ) then
    alter table public.categories
      add constraint categories_name_not_blank_check
      check (btrim(name) <> '');
  end if;
end $$;

create unique index if not exists categories_restaurant_normalized_name_uidx
  on public.categories (restaurant_id, lower(btrim(name)));

create index if not exists categories_admin_order_idx
  on public.categories (restaurant_id, sort_order, created_at, id);
