import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { Logo } from "@/components/Logo";

/**
 * Public landing page. The single call-to-action routes based on auth:
 * signed-in visitors go straight to the dashboard, everyone else to /login.
 */
export default async function LandingPage() {
  let signedIn = false;
  if (isSupabaseConfigured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    signedIn = Boolean(user);
  }
  const ctaHref = signedIn ? "/dashboard" : "/login";

  return (
    <main className="relative flex min-h-dvh flex-col overflow-hidden">
      {/* Warm, organic backdrop: sunlight glow over soil/leaf tones. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 78% 8%, #fbe7b0 0%, rgba(251,231,176,0) 46%), " +
            "radial-gradient(120% 100% at 12% 100%, #cfe3c4 0%, rgba(207,227,196,0) 55%), " +
            "linear-gradient(180deg, #fbf8f1 0%, #f2ebdd 100%)",
        }}
      />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <Logo className="text-2xl" />
      </header>

      <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-16">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-base font-semibold text-primary">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full bg-primary"
              aria-hidden="true"
            />
            Autonomous crop scouting
          </p>

          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-base-content sm:text-5xl lg:text-6xl">
            Kdroid, your personal farming agent.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-base-content/75 sm:text-xl">
            Your robot walks the rows so you don&apos;t have to — quietly
            scouting every plant and bringing the health of your whole field
            home to one calm dashboard.
          </p>

          <div className="mt-10">
            <Link
              href={ctaHref}
              className="btn btn-primary btn-lg h-14 min-h-14 rounded-2xl px-8 text-lg font-bold shadow-md transition-transform hover:-translate-y-0.5"
            >
              See your farm status
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="ml-1 h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <footer className="mx-auto w-full max-w-6xl px-6 py-8 text-base text-base-content/50">
        Growing something good, one row at a time.
      </footer>
    </main>
  );
}
