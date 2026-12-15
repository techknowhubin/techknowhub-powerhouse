-- 20261215000005_security_and_localisation.sql
-- Security hardening, server-side checkout/membership enforcement, partner & audit tables, and Bengaluru defaults.

create or replace function private.guard_profile_privileged_columns()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  is_admin boolean;
begin
  is_admin := coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false);
  if not is_admin then
    new.tier := old.tier;
    new.member_id := old.member_id;
  end if;
  return new;
end;
$$;

drop trigger if exists on_profile_guard_privileged on public.profiles;
create trigger on_profile_guard_privileged
  before update on public.profiles
  for each row execute function private.guard_profile_privileged_columns();

create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  seq_num bigint;
  city_val text;
  city_code text;
  state_code text;
  gen_member_id text;
begin
  seq_num := nextval('private.member_id_seq');
  city_val := coalesce(nullif(trim(new.raw_user_meta_data ->> 'city'), ''), 'Bengaluru');

  case lower(city_val)
    when 'bengaluru' then state_code := 'KA'; city_code := 'BLR';
    when 'bangalore' then state_code := 'KA'; city_code := 'BLR'; city_val := 'Bengaluru';
    when 'hyderabad' then state_code := 'TG'; city_code := 'HYD';
    when 'vijayawada' then state_code := 'AP'; city_code := 'VJA';
    when 'visakhapatnam' then state_code := 'AP'; city_code := 'VIZ';
    when 'chennai' then state_code := 'TN'; city_code := 'MAA';
    when 'mumbai' then state_code := 'MH'; city_code := 'BOM';
    else state_code := 'IN'; city_code := 'TKH';
  end case;

  gen_member_id := 'TKH-' || state_code || '-' || city_code || '-' || lpad(seq_num::text, 5, '0');

  insert into public.profiles (id, member_id, full_name, role, city)
  values (
    new.id,
    gen_member_id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(coalesce(new.email, 'member'), '@', 1)),
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'role'), ''), 'Founder'),
    city_val
  );
  return new;
end;
$$;

alter table public.profiles alter column city set default 'Bengaluru';

create or replace function public.checkout_cart()
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  uid uuid;
  computed_total int;
  new_order_id uuid;
begin
  uid := (select auth.uid());
  if uid is null then
    raise exception 'Authentication required';
  end if;

  select coalesce(sum(r.price * ci.quantity), 0)
  into computed_total
  from public.cart_items ci
  join public.resources r on r.id = ci.resource_id
  where ci.user_id = uid;

  if not exists (select 1 from public.cart_items where user_id = uid) then
    raise exception 'Cart is empty';
  end if;

  insert into public.orders (user_id, status, total_amount, currency)
  values (
    uid,
    case when computed_total = 0 then 'fulfilled' else 'pending' end,
    computed_total,
    'INR'
  )
  returning id into new_order_id;

  insert into public.order_items (order_id, resource_id, title, unit_price, quantity)
  select new_order_id, r.id, r.title, r.price, ci.quantity
  from public.cart_items ci
  join public.resources r on r.id = ci.resource_id
  where ci.user_id = uid;

  delete from public.cart_items where user_id = uid;

  return new_order_id;
end;
$$;

create or replace function private.enforce_membership_request()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  expected_amount int;
begin
  if new.requested_tier = 'Community' then
    expected_amount := 0;
  elsif new.requested_tier = 'Connect' then
    expected_amount := case when new.billing_cycle = 'yearly' then 4990 else 499 end;
  elsif new.requested_tier = 'Powerhouse' then
    expected_amount := case when new.billing_cycle = 'yearly' then 14990 else 1499 end;
  else
    raise exception 'Invalid membership tier';
  end if;

  new.amount := expected_amount;
  if tg_op = 'INSERT' then
    new.status := case when expected_amount = 0 then 'active' else 'pending' end;
  end if;

  return new;
end;
$$;

drop trigger if exists on_membership_request_enforce on public.membership_requests;
create trigger on_membership_request_enforce
  before insert or update on public.membership_requests
  for each row execute function private.enforce_membership_request();

create or replace function private.sync_profile_tier_on_membership()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status = 'active' and (tg_op = 'INSERT' or old.status is distinct from 'active') then
    update public.profiles
    set tier = new.requested_tier, updated_at = now()
    where id = new.user_id;
  end if;
  return new;
end;
$$;

drop trigger if exists on_membership_active_sync_profile on public.membership_requests;
create trigger on_membership_active_sync_profile
  after insert or update on public.membership_requests
  for each row execute function private.sync_profile_tier_on_membership();

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null default 'Bengaluru',
  categories text[] not null default '{}',
  contact_email text not null,
  contact_phone text,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.partners enable row level security;

drop policy if exists "Verified partners are viewable by authenticated users" on public.partners;
create policy "Verified partners are viewable by authenticated users"
  on public.partners for select
  to authenticated
  using (verified = true or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins can manage partners" on public.partners;
create policy "Admins can manage partners"
  on public.partners for all
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

alter table public.service_requests
  add column if not exists partner_id uuid references public.partners(id) on delete set null,
  add column if not exists partner_name text,
  add column if not exists quoted_amount int,
  add column if not exists internal_notes text not null default '';

create index if not exists idx_service_requests_partner_id on public.service_requests (partner_id);

create table if not exists public.service_events (
  id uuid primary key default gen_random_uuid(),
  service_request_id uuid not null references public.service_requests(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  actor_label text not null default 'System',
  status text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

alter table public.service_events enable row level security;

drop policy if exists "Users can view events for own service requests" on public.service_events;
create policy "Users can view events for own service requests"
  on public.service_events for select
  to authenticated
  using (
    exists (
      select 1 from public.service_requests sr
      where sr.id = service_request_id and sr.user_id = (select auth.uid())
    )
    or ((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );

drop policy if exists "Admins can insert service events" on public.service_events;
create policy "Admins can insert service events"
  on public.service_events for insert
  to authenticated
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

create index if not exists idx_service_events_request_id on public.service_events (service_request_id);

create table if not exists public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  target_table text not null,
  target_id text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.audit_log enable row level security;

drop policy if exists "Admins can view and insert audit log" on public.audit_log;
create policy "Admins can view and insert audit log"
  on public.audit_log for all
  to authenticated
  using (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  with check (((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

alter table public.site_settings alter column support_city set default 'Bengaluru';
update public.site_settings set support_city = 'Bengaluru' where id = 'default';
