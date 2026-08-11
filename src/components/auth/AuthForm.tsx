"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { Logo } from "@/components/Logo";

type Mode = "login" | "signup";

/**
 * Shared auth form for /login and /signup. Minimal friction: signup collects
 * name + email + password and stores the name as `full_name` user metadata;
 * both flows land on /dashboard immediately (email confirmation is disabled at
 * the Supabase project level for this demo).
 */
export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isSignup = mode === "signup";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured) {
      setError(
        "Supabase isn't configured yet. Add your keys to .env.local and restart the dev server.",
      );
      return;
    }

    setLoading(true);
    const supabase = createClient();

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name.trim() } },
        });
        if (error) throw error;
        // With email confirmation off, signUp returns a live session.
        if (!data.session) {
          setError(
            "Account created, but no session was returned — email confirmation may still be enabled in Supabase. Turn it off (Authentication → Providers → Email) and try again.",
          );
          setLoading(false);
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }

      // Ensure the server picks up the new session cookie before we land.
      router.refresh();
      router.replace("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 flex flex-col items-center text-center">
        <Link href="/" className="mb-6 text-2xl">
          <Logo />
        </Link>
        <h1 className="text-3xl font-extrabold tracking-tight text-base-content">
          {isSignup ? "Create your account" : "Welcome back"}
        </h1>
        <p className="mt-2 text-lg text-base-content/70">
          {isSignup
            ? "Start keeping an eye on your field."
            : "Let's check on your farm."}
        </p>
      </div>

      <div className="card border border-base-300 bg-base-100 shadow-sm">
        <form onSubmit={handleSubmit} className="card-body gap-5 p-6 sm:p-8">
          {error && (
            <div role="alert" className="alert alert-error text-base">
              <span>{error}</span>
            </div>
          )}

          {isSignup && (
            <div className="form-control">
              <label htmlFor="name" className="mb-1.5 block text-base font-semibold">
                Name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jordan Farmer"
                className="input input-bordered h-14 w-full rounded-xl text-lg"
              />
            </div>
          )}

          <div className="form-control">
            <label htmlFor="email" className="mb-1.5 block text-base font-semibold">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@farm.com"
              className="input input-bordered h-14 w-full rounded-xl text-lg"
            />
          </div>

          <div className="form-control">
            <label
              htmlFor="password"
              className="mb-1.5 block text-base font-semibold"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignup ? "At least 6 characters" : "Your password"}
              className="input input-bordered h-14 w-full rounded-xl text-lg"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary btn-lg mt-1 h-14 min-h-14 rounded-xl text-lg font-bold"
          >
            {loading && <span className="loading loading-spinner" />}
            {isSignup ? "Create account" : "Log in"}
          </button>

          <p className="pt-1 text-center text-base text-base-content/70">
            {isSignup ? (
              <>
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-bold text-primary underline-offset-4 hover:underline"
                >
                  Log in
                </Link>
              </>
            ) : (
              <>
                New here?{" "}
                <Link
                  href="/signup"
                  className="font-bold text-primary underline-offset-4 hover:underline"
                >
                  Create an account
                </Link>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
