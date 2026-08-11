import Link from "next/link";
import { clsx } from "@/lib/clsx";

/**
 * Prev/next pager for the gallery. Server-rendered links (real URLs, so the
 * browser back button and sharing both work). Big tap targets; the disabled
 * edge is a non-interactive span rather than a dead link.
 */
export function GalleryPager({
  page,
  totalPages,
}: {
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  const base =
    "inline-flex min-h-12 items-center gap-2 rounded-xl px-5 text-lg font-bold transition-colors";
  const enabled =
    "bg-base-100 text-base-content border border-base-300 hover:bg-base-200";
  const disabled =
    "cursor-not-allowed border border-base-200 bg-base-100 text-base-content/30";

  return (
    <nav
      aria-label="Gallery pages"
      className="flex items-center justify-between gap-3"
    >
      {hasPrev ? (
        <Link href={`/dashboard/gallery?page=${page - 1}`} className={clsx(base, enabled)}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
          Previous
        </Link>
      ) : (
        <span className={clsx(base, disabled)} aria-disabled="true">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m15 6-6 6 6 6" />
          </svg>
          Previous
        </span>
      )}

      <span className="text-base font-semibold text-base-content/60">
        Page {page} of {totalPages}
      </span>

      {hasNext ? (
        <Link href={`/dashboard/gallery?page=${page + 1}`} className={clsx(base, enabled)}>
          Next
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </Link>
      ) : (
        <span className={clsx(base, disabled)} aria-disabled="true">
          Next
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 6 6 6-6 6" />
          </svg>
        </span>
      )}
    </nav>
  );
}
