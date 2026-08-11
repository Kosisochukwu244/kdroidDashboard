import { clsx } from "@/lib/clsx";

/** Friendly, calm empty state — used when a view has no records to show. */
export function EmptyState({
  title,
  message,
  className,
}: {
  title: string;
  message: string;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-base-300 bg-base-100 px-6 py-16 text-center",
        className,
      )}
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
        <svg
          viewBox="0 0 32 32"
          className="h-9 w-9 text-primary"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M27 5c0 12-8 19-16 20 0-1 0-2 .2-3C4 22 4 12 12 8c6-3 12-3 15-3Z" />
        </svg>
      </div>
      <h2 className="text-2xl font-extrabold text-base-content">{title}</h2>
      <p className="mt-2 max-w-md text-lg text-base-content/70">{message}</p>
    </div>
  );
}
