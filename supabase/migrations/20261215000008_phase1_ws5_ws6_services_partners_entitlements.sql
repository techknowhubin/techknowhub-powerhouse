-- Phase 1 (WS5 + WS6): Partner Portal & Service Engine, Service Messaging Thread,
-- Founder Quote/Delivery Actions, Membership Entitlements, and Tier-Discounted Checkout.

-- 1. Partner Users linking Supabase Auth users to public.partners
create table if not exists public.partner_users (
  id uuid primary key default gen_random_uuid(),
  partner_id uuid not null references public.partners(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner', 'manager')),
  created_at timestamptz not null default now(),
  unique (partner_id, user_id)
);

create index if not exists idx_partner_users_user_id on public.partner_users(user_id);
create index if not exists idx_partner_users_partner_id on public.partner_users(partner_id);

alter table public.partner_users enable row level security;

drop policy if exists "Users can view own partner memberships" on public.partner_users;
create policy "Users can view own partner memberships"
  on public.partner_users for select
  to authenticated
  using (user_id = (select auth.uid()) or public.is_staff());

drop policy if exists "Staff manage partner users" on public.partner_users;
create policy "Staff manage partner users"
  on public.partner_users for all
  to authenticated
  using (public.is_staff())
  with check (public.is_staff());

-- Helper: check if current user belongs to a partner_id
create or replace function public.is_partner_member(p_partner_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select p_partner_id is not null and exists (
    select 1
    from public.partner_users pu
    where pu.partner_id = p_partner_id
      and pu.user_id = (select auth.uid())
  );
$$;

-- Allow partners to view service_requests assigned to their partner_id
drop policy if exists "Partners can view assigned service requests" on public.service_requests;
create policy "Partners can view assigned service requests"
  on public.service_requests for select
  to authenticated
  using (public.is_partner_member(partner_id));

-- Allow partners to view service_events for assigned service_requests
drop policy if exists "Partners can view assigned service events" on public.service_events;
create policy "Partners can view assigned service events"
  on public.service_events for select
  to authenticated
  using (
    exists (
      select 1
      from public.service_requests sr
      where sr.id = service_events.service_request_id
        and public.is_partner_member(sr.partner_id)
    )
  );

-- 2. Service Messages (Order-scoped conversation between Founder, Partner, and Staff)
create table if not exists public.service_messages (
  id uuid primary key default gen_random_uuid(),
  service_request_id uuid not null references public.service_requests(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  sender_role text not null check (sender_role in ('founder', 'partner', 'admin')),
  sender_name text not null,
  body text not null check (char_length(trim(body)) > 0),
  created_at timestamptz not null default now()
);

create index if not exists idx_service_messages_req_id on public.service_messages(service_request_id, created_at);

alter table public.service_messages enable row level security;

drop policy if exists "Service message participants can read" on public.service_messages;
create policy "Service message participants can read"
  on public.service_messages for select
  to authenticated
  using (
    public.is_staff()
    or exists (
      select 1
      from public.service_requests sr
      where sr.id = service_messages.service_request_id
        and (
          sr.user_id = (select auth.uid())
          or public.is_partner_member(sr.partner_id)
        )
    )
  );

drop policy if exists "Service message participants can send" on public.service_messages;
create policy "Service message participants can send"
  on public.service_messages for insert
  to authenticated
  with check (
    sender_id = (select auth.uid())
    and (
      public.is_staff()
      or exists (
        select 1
        from public.service_requests sr
        where sr.id = service_messages.service_request_id
          and (
            sr.user_id = (select auth.uid())
            or public.is_partner_member(sr.partner_id)
          )
      )
    )
  );

-- 3. Partner & Founder RPCs for Service Lifecycle Transitions
create or replace function public.partner_update_service_request(
  p_request_id uuid,
  p_status text,
  p_quoted_amount numeric default null,
  p_note text default ''
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid;
  v_req public.service_requests%rowtype;
  v_partner_name text;
begin
  uid := (select auth.uid());
  if uid is null then
    raise exception 'Authentication required';
  end if;

  select * into v_req from public.service_requests where id = p_request_id;
  if not found then
    raise exception 'Service request not found';
  end if;

  if not (public.is_staff() or public.is_partner_member(v_req.partner_id)) then
    raise exception 'Not authorized to update this service request';
  end if;

  if p_status not in ('quoted', 'in_progress', 'in_review', 'delivered') then
    raise exception 'Invalid partner status transition: %', p_status;
  end if;

  select name into v_partner_name from public.partners where id = v_req.partner_id;

  update public.service_requests
  set
    status = p_status,
    quoted_amount = coalesce(p_quoted_amount, quoted_amount),
    updated_at = now()
  where id = p_request_id;

  insert into public.service_events (service_request_id, actor_id, actor_label, status, note)
  values (
    p_request_id,
    uid,
    coalesce(v_partner_name, 'Assigned Partner'),
    p_status,
    coalesce(nullif(trim(p_note), ''), 'Partner updated status to ' || p_status)
  );
end;
$$;

create or replace function public.founder_respond_service_request(
  p_request_id uuid,
  p_action text,
  p_note text default ''
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid;
  v_req public.service_requests%rowtype;
  v_next_status text;
  v_default_note text;
begin
  uid := (select auth.uid());
  if uid is null then
    raise exception 'Authentication required';
  end if;

  select * into v_req from public.service_requests where id = p_request_id;
  if not found then
    raise exception 'Service request not found';
  end if;

  if v_req.user_id <> uid and not public.is_staff() then
    raise exception 'Not authorized';
  end if;

  if p_action = 'accept_quote' then
    v_next_status := 'accepted';
    v_default_note := 'Founder accepted quote (direct partner invoicing)';
  elsif p_action = 'approve_delivery' then
    v_next_status := 'completed';
    v_default_note := 'Founder approved final deliverable';
  elsif p_action = 'request_revision' then
    v_next_status := 'in_progress';
    v_default_note := 'Founder requested a revision';
  else
    raise exception 'Unknown founder action: %', p_action;
  end if;

  update public.service_requests
  set status = v_next_status, updated_at = now()
  where id = p_request_id;

  insert into public.service_events (service_request_id, actor_id, actor_label, status, note)
  values (
    p_request_id,
    uid,
    coalesce(v_req.name, 'Founder'),
    v_next_status,
    coalesce(nullif(trim(p_note), ''), v_default_note)
  );
end;
$$;

-- 4. WS6: Plans & Entitlements
create table if not exists public.plans (
  code text primary key check (code in ('Community', 'Connect', 'Powerhouse')),
  monthly_price_inr int not null,
  yearly_price_inr int not null,
  active boolean not null default true
);

create table if not exists public.plan_entitlements (
  plan_code text not null references public.plans(code) on delete cascade,
  entitlement_key text not null,
  value_json jsonb not null,
  primary key (plan_code, entitlement_key)
);

alter table public.plans enable row level security;
alter table public.plan_entitlements enable row level security;

drop policy if exists "Plans are readable by everyone" on public.plans;
create policy "Plans are readable by everyone"
  on public.plans for select to anon, authenticated using (true);

drop policy if exists "Plan entitlements are readable by everyone" on public.plan_entitlements;
create policy "Plan entitlements are readable by everyone"
  on public.plan_entitlements for select to anon, authenticated using (true);

insert into public.plans (code, monthly_price_inr, yearly_price_inr, active)
values
  ('Community', 0, 0, true),
  ('Connect', 499, 4990, true),
  ('Powerhouse', 1499, 14990, true)
on conflict (code) do update
  set monthly_price_inr = excluded.monthly_price_inr,
      yearly_price_inr = excluded.yearly_price_inr;

insert into public.plan_entitlements (plan_code, entitlement_key, value_json)
values
  ('Community', 'marketplace_discount_pct', '0'::jsonb),
  ('Community', 'can_post_ideas', 'false'::jsonb),
  ('Community', 'can_request_intros', 'false'::jsonb),
  ('Community', 'can_checkin', 'false'::jsonb),
  ('Community', 'consultation_calls_per_month', '0'::jsonb),
  ('Connect', 'marketplace_discount_pct', '20'::jsonb),
  ('Connect', 'can_post_ideas', 'true'::jsonb),
  ('Connect', 'can_request_intros', 'true'::jsonb),
  ('Connect', 'can_checkin', 'true'::jsonb),
  ('Connect', 'consultation_calls_per_month', '0'::jsonb),
  ('Powerhouse', 'marketplace_discount_pct', '100'::jsonb),
  ('Powerhouse', 'can_post_ideas', 'true'::jsonb),
  ('Powerhouse', 'can_request_intros', 'true'::jsonb),
  ('Powerhouse', 'can_checkin', 'true'::jsonb),
  ('Powerhouse', 'consultation_calls_per_month', '2'::jsonb)
on conflict (plan_code, entitlement_key) do update
  set value_json = excluded.value_json;

create or replace function public.get_my_entitlements()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  uid uuid;
  v_tier text;
  v_entitlements jsonb;
begin
  uid := (select auth.uid());
  if uid is null then
    v_tier := 'Community';
  else
    select coalesce(p.tier, 'Community') into v_tier
    from public.profiles p
    where p.id = uid;
    v_tier := coalesce(v_tier, 'Community');
  end if;

  select coalesce(jsonb_object_agg(pe.entitlement_key, pe.value_json), '{}'::jsonb)
  into v_entitlements
  from public.plan_entitlements pe
  where pe.plan_code = v_tier;

  return jsonb_build_object(
    'tier', v_tier,
    'entitlements', v_entitlements
  );
end;
$$;

-- Update checkout_cart() to apply server-side tier discount (Connect 20%, Powerhouse 100%)
create or replace function public.checkout_cart()
returns uuid
language plpgsql
set search_path = ''
as $$
declare
  uid uuid;
  v_tier text;
  v_discount_pct int;
  raw_total int;
  computed_total int;
  new_order_id uuid;
begin
  uid := (select auth.uid());
  if uid is null then
    raise exception 'Authentication required';
  end if;

  if not exists (select 1 from public.cart_items where user_id = uid) then
    raise exception 'Cart is empty';
  end if;

  select coalesce(p.tier, 'Community') into v_tier
  from public.profiles p
  where p.id = uid;

  select coalesce((pe.value_json)::int, 0) into v_discount_pct
  from public.plan_entitlements pe
  where pe.plan_code = coalesce(v_tier, 'Community')
    and pe.entitlement_key = 'marketplace_discount_pct';

  v_discount_pct := coalesce(v_discount_pct, 0);

  select coalesce(sum(r.price * ci.quantity), 0)
  into raw_total
  from public.cart_items ci
  join public.resources r on r.id = ci.resource_id
  where ci.user_id = uid;

  computed_total := greatest(0, round(raw_total * (100 - v_discount_pct) / 100.0)::int);

  insert into public.orders (user_id, status, total_amount, currency)
  values (
    uid,
    case when computed_total = 0 then 'fulfilled' else 'pending' end,
    computed_total,
    'INR'
  )
  returning id into new_order_id;

  insert into public.order_items (order_id, resource_id, title, unit_price, quantity)
  select
    new_order_id,
    r.id,
    r.title,
    greatest(0, round(r.price * (100 - v_discount_pct) / 100.0)::int),
    ci.quantity
  from public.cart_items ci
  join public.resources r on r.id = ci.resource_id
  where ci.user_id = uid;

  delete from public.cart_items where user_id = uid;

  return new_order_id;
end;
$$;
