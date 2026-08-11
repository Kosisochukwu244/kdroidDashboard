import Link from "next/link";

/**
 * "Needs Attention" call-out on the overview. Only rendered when there's at
 * least one diseased plant, so it's a real signal rather than permanent chrome.
 * Red accent + count badge, and the whole banner is one large tap target that
 * routes to the filtered attention list.
 */
export function AttentionBanner({ count }: { count: number }) {
  if (count <= 0) return null;

  const plants = count === 1 ? "plant needs" : "plants need";

  return (
    <Link
      href="/dashboard/attention"
      className="group flex items-center gap-4 rounded-2xl border-2 border-error/30 bg-error/10 px-5 py-4 transition-colors hover:border-error/50 hover:bg-error/15"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-error text-2xl font-black text-error-content">
        {count}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-extrabold text-base-content">
          {count} {plants} attention
        </span>
        <span className="block text-base font-medium text-base-content/70">
          Diseased plants found in the latest scout. Tap to review them.
        </span>
      </span>
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6 shrink-0 text-error transition-transform group-hover:translate-x-1"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </Link>
  );
}
