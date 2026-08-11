# 🌱 Kdroid Dashboard

A warm, glanceable web dashboard for farmers to monitor crop health data collected by **Kdroid**, an autonomous farming robot. Kdroid scouts the field row by row, photographing each plant and classifying its health; this dashboard turns those scout runs into something a farmer can read at a glance on a phone, in bright sunlight.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS + DaisyUI + Supabase**, and designed to deploy on **Vercel**.

## Features

- **Overview** — farm + robot status, a plant-health donut, big scoreboard numbers, and a "Needs Attention" banner when disease is detected.
- **Needs Attention** — the diseased plants, newest first, with a confidence badge that tempers how loud each alarm reads.
- **Field Map** — the field laid out as a grid (one cell per plant), color-coded by health, with gaps for un-scouted plants.
- **Gallery** — a paginated photo grid of every capture.
- **Plant detail** — full photo and every reading for a single plant, reachable from anywhere.
- Email/password auth, a warm public landing page, and a fully mobile-usable layout with large tap targets.

---

## Prerequisites

- **Node.js 18.18+** (Node 20 LTS recommended)
- A free **[Supabase](https://supabase.com)** project

---

## 1. Install

```bash
npm install
```

## 2. Set up Supabase

### a. Create the database schema

In your Supabase project, open **SQL Editor** and run the migration at
[`supabase/migrations/0001_init.sql`](supabase/migrations/0001_init.sql). It creates the three tables (`farms`, `robots`, `scout_records`), enables Row Level Security, and adds the policies:

- **authenticated** users may `SELECT` all rows (single-tenant demo).
- Only the **service_role** key may `INSERT` / `UPDATE` — the web app never writes scout data; only the robot's sync script (and the seed script) do.

### b. Turn off email confirmation (demo)

Under **Authentication → Sign In / Providers → Email**, turn **"Confirm email" off**. Signup then returns an immediately usable session, so a new farmer lands straight in the dashboard — no verification email.

> ⚠️ Open, unverified signup is fine for a demo but **not** meant to stay that way. Before any real farmer data or wider sharing, turn email confirmation back on and/or add an invite-only or admin-approval flow.

### c. Get your keys

In **Project Settings → API**, copy:

- **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- **anon / public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **service_role** key → `SUPABASE_SERVICE_ROLE_KEY` _(server-side only — never expose this in the client)_

## 3. Configure environment variables

Copy the example file and fill in your values:

```bash
cp .env.local.example .env.local
```

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

- The two `NEXT_PUBLIC_*` vars are bundled into the browser and are safe to expose.
- `SUPABASE_SERVICE_ROLE_KEY` is **server-side only**. It bypasses RLS, so it must never reach the client bundle. It's used only by the seed script (and, in production, the robot's sync job).

## 4. Seed demo data

```bash
npm run seed
```

This inserts one farm (**Green Valley Farm**), one robot (**Kdroid #1**, online), and ~25 scout records across a 3-row pepper field — mostly healthy, with a small disease cluster and a few low-confidence reads so every view has something to show. It's safe to re-run (it clears and re-inserts the demo farm's records).

> The seeded `image_url`s are [Lorem Picsum](https://picsum.photos) placeholders, stable per capture. Replace them with real **Supabase Storage** URLs once the robot syncs actual photos.

## 5. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create an account from the landing page → **See your farm status**, and you'll land in the dashboard. Confirm data shows up across **all four views** (Overview, Needs Attention, Field Map, Gallery).

---

## Deploying to Vercel

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com/new), **import** the repo. It auto-detects Next.js — no build config needed.
3. **Before the first deploy**, add all three environment variables in **Project → Settings → Environment Variables** (for the Production environment):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`

   > The `NEXT_PUBLIC_*` vars are inlined **at build time**, so they must exist before the first build — otherwise the deployed app won't be able to reach Supabase until you redeploy.
4. **Deploy.**
5. Run the seed script once against your Supabase project (locally with your `.env.local`, `npm run seed`) so production has data.

The service-role key lives only in Vercel's server environment; it is never sent to the browser.

---

## Project structure

```
src/
  app/
    (landing)               Public landing page + auth pages
    dashboard/              Authenticated shell + the four views + plant detail
  components/
    nav/                    Sidebar, mobile tab bar, header
    overview/  attention/   Per-view components
    map/  gallery/  scout/
    ui/                     Badges, images, empty states
  lib/
    supabase/               Server/browser/admin clients + env helpers
    data.ts                 Server-side queries + status aggregation
    format.ts  types.ts     Presentation helpers + shared types
supabase/migrations/        SQL schema + RLS policies
scripts/seed.ts             Demo data seeder
```

## Tech notes

- **Auth** uses `@supabase/ssr` with the App Router (server components + middleware session refresh) — not the legacy auth-helpers.
- Data is fetched in **server components**; only small interactive pieces (nav, back button) are client components.
- The status donut is a hand-rendered SVG (zero chart-library dependency) so it fully inherits the theme.
- The app **degrades gracefully** before Supabase is configured: `next build` succeeds and views render calm empty states rather than crashing.
