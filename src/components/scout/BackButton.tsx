"use client";

import { useRouter } from "next/navigation";

/**
 * Contextual "Back" control. The plant detail view is reachable from the
 * attention list, the field map and the gallery, so router.back() returns the
 * farmer to wherever they came from. Falls back to the gallery if there's no
 * history (e.g. the detail URL was opened directly / shared).
 */
export function BackButton() {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) router.back();
    else router.push("/dashboard/gallery");
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-lg font-bold text-base-content/70 transition-colors hover:bg-base-200 hover:text-base-content"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m15 6-6 6 6 6" />
      </svg>
      Back
    </button>
  );
}
