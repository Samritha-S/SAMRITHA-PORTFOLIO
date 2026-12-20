-- Private visitor analytics table for https://samritha-s.vercel.app
-- Run once in the Supabase SQL Editor.

create table if not exists public.visitor_events (
  id uuid primary key default gen_random_uuid(),
  visited_at timestamptz not null default now(),
  path text not null default '/',
  city text,
  region text,
  country text,
  referrer text,
  referrer_host text,
  device_type text not null default 'unknown',
  browser text,
  os text,
  user_agent text,
  visitor_hash text
);

create index if not exists idx_visitor_events_visited_at
  on public.visitor_events (visited_at desc);

create index if not exists idx_visitor_events_visitor_hash
  on public.visitor_events (visitor_hash);

-- Strictly private: RLS enabled with NO public policies.
-- Only the server-side SUPABASE_SECRET_KEY (`sb_secret_...`) can read or write rows.
alter table public.visitor_events enable row level security;
