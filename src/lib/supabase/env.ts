/**
 * Central place to read the public Supabase env vars.
 *
 * These are `NEXT_PUBLIC_*` so they are safe to inline into the client bundle.
 * We fall back to harmless placeholders so `next build` and local dev never
 * hard-crash before `.env.local` is filled in — `isSupabaseConfigured` lets the
 * app skip network calls (and auth gating) until real credentials exist.
 */
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://placeholder.supabase.co";

export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "placeholder-anon-key";

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);
