import { clsx } from "@/lib/clsx";

/**
 * Kdroid wordmark: a simple, friendly leaf mark + the name. Used on the landing
 * hero, the auth screens and the dashboard nav so the brand reads consistently.
 */
export function Logo({
  className,
  markOnly = false,
}: {
  className?: string;
  markOnly?: boolean;
}) {
  return (
    <span className={clsx("inline-flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="h-[1.2em] w-[1.2em] shrink-0 text-primary"
      >
        {/* leaf */}
        <path
          d="M27 5c0 12-8 19-16 20 0-1 0-2 .2-3C4 22 4 12 12 8c6-3 12-3 15-3Z"
          fill="currentColor"
        />
        {/* mid-rib + veins, drawn in the surface color for a cut-out look */}
        <path
          d="M22 9C16 12 12 17 10 25"
          fill="none"
          stroke="var(--color-base-100)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M17 12.5 16.5 17M20.5 14.5 18.5 18.5M13.5 16.5 13 20.5"
          fill="none"
          stroke="var(--color-base-100)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      {!markOnly && (
        <span className="font-extrabold tracking-tight text-base-content">
          Kdroid
        </span>
      )}
    </span>
  );
}
