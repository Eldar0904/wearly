-- Wearly waitlist table for Supabase.
-- Run once in the Supabase dashboard: SQL Editor → New query → paste → Run.
--
-- Security model: the website uses the public "anon" key, which is safe to publish
-- ONLY because Row Level Security below lets anonymous visitors INSERT a signup and
-- nothing else. They cannot read, update or delete any rows. You read the list in the
-- dashboard (Table Editor → waitlist), which uses your owner access.

create table if not exists public.waitlist (
  id            uuid primary key default gen_random_uuid(),
  email         text not null
                check (char_length(email) <= 254
                       and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  consent       boolean not null check (consent = true),
  page          text check (char_length(page) <= 40),
  utm_source    text check (char_length(utm_source) <= 100),
  utm_medium    text check (char_length(utm_medium) <= 100),
  utm_campaign  text check (char_length(utm_campaign) <= 100),
  created_at    timestamptz not null default now()
);

-- One row per address, case-insensitive. A repeat signup returns HTTP 409, which the
-- site treats as success (so it never reveals whether an address is already listed).
create unique index if not exists waitlist_email_unique on public.waitlist (lower(email));

alter table public.waitlist enable row level security;

-- Make sure the anon role has no table privileges beyond INSERT.
revoke all on table public.waitlist from anon, authenticated;
grant insert (email, consent, page, utm_source, utm_medium, utm_campaign)
  on table public.waitlist to anon;

drop policy if exists "Anyone can join the waitlist" on public.waitlist;
create policy "Anyone can join the waitlist"
  on public.waitlist
  for insert
  to anon
  with check (consent = true);

-- No SELECT / UPDATE / DELETE policies for anon: those operations are denied.

-- To remove someone who asks (US privacy requests), run in the SQL Editor:
--   delete from public.waitlist where lower(email) = lower('person@example.com');
-- To export: Table Editor → waitlist → Export to CSV.
