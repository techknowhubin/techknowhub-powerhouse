-- Phase 0 (WS1): Cities, User Roles, Profile Privacy & Column Protection,
-- Server-side Membership Pricing Enforcement, and Automatic Audit Triggers.

-- 1. Cities table (Bengaluru active at launch; other hubs on waitlist)
create table if not exists public.cities (
  id text primary key,
  name text not null unique,
  state text not null,
  state_code text not null,
  city_code text not null,
  active boolean not null default false,
  launch_date date,
  sort_order int not null default 100,
  created_at timestamptz not null default now()
);

alter table public.cities enable row level security;

drop policy if exists "Cities are viewable by everyone" on public.cities;
create policy "Cities are viewable by everyone"
  on public.cities for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can manage cities" on public.cities;
create policy "Admins can manage cities"
  on public.cities for all
  to authenticated
  using (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false))
  with check (coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false));

insert into public.cities (id, name, state, state_code, city_code, active, launch_date, sort_order)
values
  ('bengaluru', 'Bengaluru', 'Karnataka', 'KA', 'BLR', true, '2026-12-15', 1),
  ('hyderabad', 'Hyderabad', 'Telangana', 'TG', 'HYD', false, null, 2),
  ('chennai', 'Chennai', 'Tamil Nadu', 'TN', 'MAA', false, null, 3),
  ('mumbai', 'Mumbai', 'Maharashtra', 'MH', 'BOM', false, null, 4),
  ('vijayawada', 'Vijayawada', 'Andhra Pradesh', 'AP', 'VJA', false, null, 5),
  ('visakhapatnam', 'Visakhapatnam', 'Andhra Pradesh', 'AP', 'VIZ', false, null, 6)
on conflict (id) do nothing;

-- 2. User Roles table & helper functions
create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (
    role in (
      'super_admin',
      'ops_manager',
      'support',
      'finance',
      'content_editor',
      'moderator',
      'partner',
      'venue_manager',
      'member'
    )
  ),
  scope text not null default 'global',
  created_at timestamptz not null default now(),
  unique (user_id, role, scope)
);

create index if not exists idx_user_roles_user_id on public.user_roles(user_id);

alter table public.user_roles enable row level security;

create or replace function public.has_role(target_role text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false)
    or exists (
      select 1
      from public.user_roles ur
      where ur.user_id = (select auth.uid())
        and ur.role = target_role
    );
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    coalesce(((select auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin', false)
    or exists (
      select 1
      from public.user_roles ur
      where ur.user_id = (select auth.uid())
        and ur.role in ('super_admin', 'ops_manager', 'support', 'finance', 'content_editor', 'moderator')
    );
$$;

drop policy if exists "Users can view own roles" on public.user_roles;
create policy "Users can view own roles"
  on public.user_roles for select
  to authenticated
  using (user_id = (select auth.uid()) or public.has_role('super_admin'));

drop policy if exists "Super admins manage roles" on public.user_roles;
create policy "Super admins manage roles"
  on public.user_roles for all
  to authenticated
  using (public.has_role('super_admin'))
  with check (public.has_role('super_admin'));

-- Seed super_admin role for the primary operator account if present
insert into public.user_roles (user_id, role, scope)
select id, 'super_admin', 'global'
from auth.users
where email = 'techknowhub.in@gmail.com'
on conflict (user_id, role, scope) do nothing;

-- 3. Profile privacy & immutable column protection
alter table public.profiles
  add column if not exists profile_visibility text not null default 'public'
  check (profile_visibility in ('public', 'city_only', 'hidden'));

create or replace view public.public_profiles
with (security_invoker = true)
as
select
  id,
  member_id,
  full_name,
  role,
  city,
  tier,
  skills,
  open_to,
  bio,
  online,
  profile_visibility,
  created_at
from public.profiles
where profile_visibility <> 'hidden';

create or replace function private.protect_profile_immutable_columns()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Allow postgres / service_role / staff admins to update tier or member_id
  if current_user in ('postgres', 'supabase_admin')
     or coalesce((select auth.role()), '') = 'service_role'
     or public.is_staff() then
    return new;
  end if;

  if new.tier is distinct from old.tier then
    raise exception 'Members cannot change their own tier directly.';
  end if;

  if new.member_id is distinct from old.member_id then
    raise exception 'Member ID is immutable.';
  end if;

  if new.id is distinct from old.id then
    raise exception 'Profile ID is immutable.';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_protect_profile_columns on public.profiles;
create trigger trg_protect_profile_columns
  before update on public.profiles
  for each row
  execute function private.protect_profile_immutable_columns();

-- 4. Update handle_new_user() to derive state/city codes from public.cities (default Bengaluru)
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  seq_num bigint;
  city_val text;
  v_city_code text;
  v_state_code text;
  gen_member_id text;
begin
  seq_num := nextval('private.member_id_seq');
  city_val := coalesce(nullif(trim(new.raw_user_meta_data ->> 'city'), ''), 'Bengaluru');

  if lower(city_val) = 'bangalore' then
    city_val := 'Bengaluru';
  end if;

  select c.state_code, c.city_code, c.name
    into v_state_code, v_city_code, city_val
  from public.cities c
  where lower(c.name) = lower(city_val)
  limit 1;

  if v_state_code is null or v_city_code is null then
    v_state_code := 'KA';
    v_city_code := 'BLR';
    city_val := 'Bengaluru';
  end if;

  gen_member_id := 'TKH-' || v_state_code || '-' || v_city_code || '-' || lpad(seq_num::text, 5, '0');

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

-- 5. Server-side pricing enforcement on membership_requests
create or replace function private.enforce_membership_request_pricing()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  expected_amt numeric;
begin
  if new.requested_tier = 'Connect' then
    expected_amt := case when new.billing_cycle = 'yearly' then 4990 else 499 end;
  elsif new.requested_tier = 'Powerhouse' then
    expected_amt := case when new.billing_cycle = 'yearly' then 14990 else 1499 end;
  else
    expected_amt := 0;
  end if;

  new.amount := expected_amt;

  if not (current_user in ('postgres', 'supabase_admin') or coalesce((select auth.role()), '') = 'service_role' or public.is_staff()) then
    new.status := 'pending';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_enforce_membership_pricing on public.membership_requests;
create trigger trg_enforce_membership_pricing
  before insert on public.membership_requests
  for each row
  execute function private.enforce_membership_request_pricing();

-- 6. Automatic audit_log triggers for sensitive tier & status transitions
create or replace function private.log_sensitive_changes()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_actor uuid;
  v_action text;
  v_details jsonb;
begin
  v_actor := (select auth.uid());

  if tg_table_name = 'profiles' and new.tier is distinct from old.tier then
    v_action := 'profile.tier_changed';
    v_details := jsonb_build_object('old_tier', old.tier, 'new_tier', new.tier);
    insert into public.audit_log (actor_id, action, target_table, target_id, details)
    values (v_actor, v_action, tg_table_name, new.id::text, v_details);
  elsif tg_table_name in ('orders', 'membership_requests', 'service_requests') and new.status is distinct from old.status then
    v_action := tg_table_name || '.status_changed';
    v_details := jsonb_build_object('old_status', old.status, 'new_status', new.status);
    insert into public.audit_log (actor_id, action, target_table, target_id, details)
    values (v_actor, v_action, tg_table_name, new.id::text, v_details);
  end if;

  return new;
end;
$$;

drop trigger if exists trg_audit_profiles_tier on public.profiles;
create trigger trg_audit_profiles_tier
  after update on public.profiles
  for each row
  execute function private.log_sensitive_changes();

drop trigger if exists trg_audit_orders_status on public.orders;
create trigger trg_audit_orders_status
  after update on public.orders
  for each row
  execute function private.log_sensitive_changes();

drop trigger if exists trg_audit_membership_status on public.membership_requests;
create trigger trg_audit_membership_status
  after update on public.membership_requests
  for each row
  execute function private.log_sensitive_changes();

drop trigger if exists trg_audit_service_status on public.service_requests;
create trigger trg_audit_service_status
  after update on public.service_requests
  for each row
  execute function private.log_sensitive_changes();
