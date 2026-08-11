-- Kdroid initial schema: farms, robots, scout_records.
-- Run this in the Supabase SQL editor (or via the Supabase CLI) once per project.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.farms (
  farm_id     text primary key,
  name        text not null,
  owner_name  text,
  created_at  timestamptz not null default now()
);

create table if not exists public.robots (
  robot_id      text primary key,
  name          text not null,
  farm_id       text references public.farms (farm_id),
  last_seen_at  timestamptz,
  status        text -- "online" | "offline" | "scouting"
);

create table if not exists public.scout_records (
  id                uuid primary key default gen_random_uuid(),
  capture_id        text unique not null,
  robot_id          text references public.robots (robot_id),
  farm_id           text references public.farms (farm_id),
  captured_at       timestamptz not null,
  row_number        int,
  plant_index       int,
  crop              text not null,
  status            text not null, -- "healthy" | "diseased" | "unknown" | "not_applicable"
  disease_guess     text,
  ripeness          text not null, -- "ripe" | "unripe" | "not_applicable"
  confidence        text not null, -- "high" | "medium" | "low"
  notes             text,
  soil_moisture_pct double precision,
  temperature_c     double precision,
  humidity_pct      double precision,
  image_url         text,
  synced_at         timestamptz not null default now()
);

-- Indexes for the dashboard's common access patterns.
create index if not exists scout_records_captured_at_idx
  on public.scout_records (captured_at desc);
create index if not exists scout_records_status_idx
  on public.scout_records (status);
create index if not exists scout_records_farm_id_idx
  on public.scout_records (farm_id);
create index if not exists scout_records_grid_idx
  on public.scout_records (row_number, plant_index);

-- ---------------------------------------------------------------------------
-- Row Level Security
--
-- Single-tenant for now: any authenticated user may READ everything. No write
-- policy exists for anon/authenticated, so with RLS enabled all INSERT/UPDATE/
-- DELETE from the client are denied by default. The service_role key bypasses
-- RLS entirely, so the seed script and the (future) robot sync route can write.
-- ---------------------------------------------------------------------------

alter table public.farms         enable row level security;
alter table public.robots        enable row level security;
alter table public.scout_records enable row level security;

drop policy if exists "Authenticated can read farms" on public.farms;
create policy "Authenticated can read farms"
  on public.farms for select
  to authenticated
  using (true);

drop policy if exists "Authenticated can read robots" on public.robots;
create policy "Authenticated can read robots"
  on public.robots for select
  to authenticated
  using (true);

drop policy if exists "Authenticated can read scout_records" on public.scout_records;
create policy "Authenticated can read scout_records"
  on public.scout_records for select
  to authenticated
  using (true);
