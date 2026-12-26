-- EA Technic Garage — Supabase Siparişler, Üyeler ve Yönetici Paneli Kurulumu
-- Bu SQL kodunu Supabase Dashboard -> SQL Editor bölümünde çalıştırın.
-- NOT: Aşağıdaki 'info@eatechnicgarage.com' adresini kendi yönetici giriş e-postanızla değiştirin!

-- 1. Siparişler Tablosu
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
drop policy if exists "Authenticated users can create own orders" on public.orders;
create policy "Authenticated users can create own orders"
  on public.orders
  for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Üyeler kendi siparişlerini, yönetici ise tüm siparişleri görebilsin
drop policy if exists "Users can view own orders" on public.orders;
create policy "Users can view own orders"
  on public.orders
  for select
  to authenticated
  using (
    auth.uid() = user_id
    or (auth.jwt() ->> 'email') = 'info@eatechnicgarage.com'
  );

-- Yönetici sipariş durumlarını güncelleyebilsin
drop policy if exists "Admin can update orders" on public.orders;
create policy "Admin can update orders"
  on public.orders
  for update
  to authenticated
  using ((auth.jwt() ->> 'email') = 'info@eatechnicgarage.com')
  with check ((auth.jwt() ->> 'email') = 'info@eatechnicgarage.com');

-- 2. Üyeler (Profiles) Tablosu — Yönetici Panelinde Üyeleri Görmek İçin
create table if not exists public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text,
  full_name text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users or admin can view profiles" on public.profiles;
create policy "Users or admin can view profiles"
  on public.profiles
  for select
  to authenticated
  using (
    auth.uid() = id
    or (auth.jwt() ->> 'email') = 'info@eatechnicgarage.com'
  );

-- Yeni üye kayıt olduğunda otomatik olarak profiles tablosuna ekle
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
