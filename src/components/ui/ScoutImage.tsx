import { STATUS_COLORS } from "@/lib/format";
import type { ScoutStatus } from "@/lib/types";
import { clsx } from "@/lib/clsx";

/**
 * Renders a scout photo, filling its (relatively-positioned) container. Falls
 * back to a themed placeholder when there's no image, so nothing ever renders a
 * broken image icon.
 *
 * Plain <img> (not next/image) is intentional: the image URLs are external
 * placeholders today and become per-project Supabase Storage URLs later, so we
 * avoid coupling the build to a remote-domain allowlist.
 */
export function ScoutImage({
  src,
  alt,
  status,
  className,
  eager = false,
}: {
  src: string | null;
  alt: string;
  status?: ScoutStatus;
  className?: string;
  eager?: boolean;
}) {
  if (!src) {
    return (
      <div
        className={clsx(
          "flex h-full w-full items-center justify-center bg-base-200",
          className,
        )}
        style={
          status ? { backgroundColor: `${STATUS_COLORS.na}22` } : undefined
        }
        aria-label={alt}
        role="img"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-12 w-12 text-base-content/25"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M27 5c0 12-8 19-16 20 0-1 0-2 .2-3C4 22 4 12 12 8c6-3 12-3 15-3Z" />
        </svg>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={clsx("h-full w-full object-cover", className)}
    />
  );
}
