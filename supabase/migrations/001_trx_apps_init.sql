-- Additive starter schema. Existing WhatsApp objects are not modified.
create extension if not exists pgcrypto;
create table if not exists public.trx_apps_items (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(trim(name)) between 1 and 120),
 description text check (description is null or char_length(description)<=500),
 is_completed boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
create index if not exists trx_apps_items_created_at_idx on public.trx_apps_items(created_at desc);
create or replace function public.trx_apps_set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at=now(); return new; end; $$;
drop trigger if exists trx_apps_items_set_updated_at on public.trx_apps_items;
create trigger trx_apps_items_set_updated_at before update on public.trx_apps_items for each row execute function public.trx_apps_set_updated_at();
alter table public.trx_apps_items enable row level security;
-- Public demo CRUD: use only for non-sensitive data. Replace with scoped policies before production private data.
drop policy if exists trx_apps_items_anon_select on public.trx_apps_items;
create policy trx_apps_items_anon_select on public.trx_apps_items for select to anon using (true);
drop policy if exists trx_apps_items_anon_insert on public.trx_apps_items;
create policy trx_apps_items_anon_insert on public.trx_apps_items for insert to anon with check (true);
drop policy if exists trx_apps_items_anon_update on public.trx_apps_items;
create policy trx_apps_items_anon_update on public.trx_apps_items for update to anon using (true) with check (true);
drop policy if exists trx_apps_items_anon_delete on public.trx_apps_items;
create policy trx_apps_items_anon_delete on public.trx_apps_items for delete to anon using (true);
grant select,insert,update,delete on public.trx_apps_items to anon,authenticated;
