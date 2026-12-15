-- 20261215000006_phase2_ops_and_payments.sql
-- Manual UPI / invoice links, partner workflow statuses, and initial Bengaluru partners.

alter table public.site_settings
  add column if not exists upi_id text not null default '',
  add column if not exists upi_payee_name text not null default 'TechKnowHub',
  add column if not exists payment_instructions text not null default 'Pay via UPI and submit your UTR / transaction reference. Our team verifies and activates within a few hours.',
  add column if not exists whatsapp_number text not null default '';

alter table public.orders
  add column if not exists payment_method text not null default 'upi',
  add column if not exists payment_reference text,
  add column if not exists invoice_url text;

alter table public.membership_requests
  add column if not exists payment_reference text,
  add column if not exists invoice_url text;

drop policy if exists "Users can update payment ref on own pending orders" on public.orders;
create policy "Users can update payment ref on own pending orders"
  on public.orders for update
  to authenticated
  using ((select auth.uid()) = user_id and status = 'pending')
  with check ((select auth.uid()) = user_id and status = 'pending');

drop policy if exists "Users can update payment ref on own pending membership" on public.membership_requests;
create policy "Users can update payment ref on own pending membership"
  on public.membership_requests for update
  to authenticated
  using ((select auth.uid()) = user_id and status = 'pending')
  with check ((select auth.uid()) = user_id and status = 'pending');

alter table public.service_requests drop constraint if exists service_requests_status_check;
alter table public.service_requests
  add constraint service_requests_status_check
  check (status in ('new', 'triaged', 'quoted', 'accepted', 'paid', 'in_progress', 'in_review', 'delivered', 'completed', 'cancelled'));

insert into public.partners (name, city, categories, contact_email, verified)
select 'Koramangala Legal & Tax Associates', 'Bengaluru', ARRAY['Launch & Compliance', 'Legal & Documentation'], 'legal-partner@techknowhub.in', true
where not exists (select 1 from public.partners);

insert into public.partners (name, city, categories, contact_email, verified)
select 'Indiranagar Studio & Brand Lab', 'Bengaluru', ARRAY['Branding & Design', 'Content & Creative', 'Website & Digital Presence'], 'studio-partner@techknowhub.in', true
where not exists (select 1 from public.partners where name = 'Indiranagar Studio & Brand Lab');
