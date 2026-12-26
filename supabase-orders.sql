-- EA Technic Garage — Supabase Siparişler (orders) Tablosu Kurulumu
-- Bu SQL kodunu Supabase Dashboard -> SQL Editor bölümünde çalıştırın.

create table if not exists public.orders (
  id uuid default gen_random_uuid() primary key,
  order_code text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  customer_phone text not null,
  customer_email text not null,
  city text not null,
  address text not null,
  vehicle_vin text,
  payment_method text not null,
  note text,
  items jsonb not null,
  subtotal numeric not null,
  shipping_fee numeric not null default 0,
  total_amount numeric not null,
  status text not null default 'Alındı',
  created_at timestamptz default now()
);

alter table public.orders enable row level security;

-- Yalnızca giriş yapmış üyeler kendi adlarına sipariş oluşturabilsin
drop policy if exists "Anyone can create orders" on public.orders;
create policy "Authenticated users can create own orders"
  on public.orders
  for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Üyeler yalnızca kendi siparişlerini görüntüleyebilsin
create policy "Users can view own orders"
  on public.orders
  for select
  to authenticated
  using (auth.uid() = user_id);
