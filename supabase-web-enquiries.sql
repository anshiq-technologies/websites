-- Website enquiries (anshiq.co.uk and frytill.com forms). Run once in Supabase > SQL Editor
-- (signed in as support@anshiq.co.uk, project white-gold-pos).
-- Only the website's server function (service key) can read or write it: no public access.
create table if not exists public.web_enquiries (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  site text not null check (site in ('anshiq', 'frytill')),
  kind text not null check (kind in ('project', 'contact', 'trial')),
  name text not null,
  email text not null,
  phone text, company text, shop text, tills text, plan text, country text, "businessType" text,
  services text[] not null default '{}',
  budget text, timeframe text, "contactBy" text,
  message text
);
alter table public.web_enquiries enable row level security;
-- no policies on purpose: anon and logged-in app users cannot see or add rows

-- privacy policy: enquiries are kept up to 12 months
create or replace function public.web_enquiries_cleanup() returns void language sql security definer set search_path = public as $$
  delete from public.web_enquiries where created_at < now() - interval '12 months';
$$;
revoke all on function public.web_enquiries_cleanup() from public, anon, authenticated;
-- run daily if pg_cron is enabled (Database > Extensions > pg_cron):
-- select cron.schedule('web-enquiries-cleanup', '17 3 * * *', 'select public.web_enquiries_cleanup()');
