-- Run this in Supabase Dashboard -> SQL Editor -> New query -> Run
create table if not exists public.kr_orders (
  id text primary key,
  mode text not null default 'Dine-in',
  customer text not null default 'Walk-in Guest',
  phone text default '',
  time text default '',
  items jsonb not null default '[]'::jsonb,
  subtotal integer not null default 0,
  discount integer not null default 0,
  gst integer not null default 0,
  total integer not null default 0,
  status text not null default 'recent',
  created_at timestamptz not null default now()
);

alter table public.kr_orders add column if not exists status text not null default 'recent';

grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on public.kr_orders to anon, authenticated, service_role;

alter table public.kr_orders enable row level security;

drop policy if exists "Allow public insert orders" on public.kr_orders;
drop policy if exists "Allow public read orders" on public.kr_orders;
drop policy if exists "Allow public update orders" on public.kr_orders;
drop policy if exists "Allow public delete orders" on public.kr_orders;

create policy "Allow public insert orders" on public.kr_orders for insert to anon, authenticated with check (true);
create policy "Allow public read orders" on public.kr_orders for select to anon, authenticated using (true);
create policy "Allow public update orders" on public.kr_orders for update to anon, authenticated using (true) with check (true);
create policy "Allow public delete orders" on public.kr_orders for delete to anon, authenticated using (true);
