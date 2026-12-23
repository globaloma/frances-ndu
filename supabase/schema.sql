-- Run once in the Supabase dashboard: SQL Editor > New query > paste > Run.

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text,
  interest text,
  message text not null
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  email text not null unique
);

-- RLS on with no policies: nothing is readable or writable with the public key.
-- Only the website's server, using the secret key, can add rows.
alter table public.contact_submissions enable row level security;
alter table public.newsletter_subscribers enable row level security;

revoke all on public.contact_submissions, public.newsletter_subscribers from anon, authenticated;
grant select, insert on public.contact_submissions, public.newsletter_subscribers to service_role;
