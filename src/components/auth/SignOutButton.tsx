import { clsx } from "@/lib/clsx";

/**
 * Sign-out control. A plain form POST to the server route handler — works
 * without JS and reliably clears the auth cookies.
 */
export function SignOutButton({ className }: { className?: string }) {
  return (
    <form action="/auth/signout" method="post" className={className}>
      <button
        type="submit"
        className={clsx(
          "btn btn-ghost btn-sm h-11 min-h-11 gap-2 rounded-xl text-base font-semibold",
          "text-base-content/70 hover:text-base-content",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
        </svg>
        <span className="hidden sm:inline">Sign out</span>
      </button>
    </form>
  );
}
