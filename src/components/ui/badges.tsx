import type { Confidence, ScoutStatus } from "@/lib/types";
import {
  CONFIDENCE_META,
  RIPENESS_LABELS,
  STATUS_META,
} from "@/lib/format";
import type { Ripeness } from "@/lib/types";
import { clsx } from "@/lib/clsx";

/**
 * Status chip — icon + label + themed color. The icon means status is never
 * conveyed by color alone (accessibility + colorblind safety).
 */
export function StatusBadge({
  status,
  size = "md",
}: {
  status: ScoutStatus;
  size?: "sm" | "md" | "lg";
}) {
  const meta = STATUS_META[status];
  return (
    <span
      className={clsx(
        "badge gap-1.5 font-bold",
        meta.badgeClass,
        size === "sm" && "badge-md text-sm",
        size === "md" && "badge-lg text-base",
        size === "lg" && "badge-lg h-9 px-4 text-lg",
      )}
    >
      <span aria-hidden="true" className="font-black">
        {meta.icon}
      </span>
      {meta.label}
    </span>
  );
}

/**
 * Confidence badge. Visual weight scales with certainty so a low-confidence
 * call never shouts as loudly as a high-confidence one ("temper the alarm").
 */
export function ConfidenceBadge({
  confidence,
  size = "md",
}: {
  confidence: Confidence;
  size?: "sm" | "md";
}) {
  const meta = CONFIDENCE_META[confidence];
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full font-bold",
        size === "sm" ? "px-2.5 py-0.5 text-sm" : "px-3 py-1 text-base",
      )}
      style={meta.style}
    >
      {meta.label}
    </span>
  );
}

/** Small neutral ripeness pill (only meaningful when not "not_applicable"). */
export function RipenessBadge({ ripeness }: { ripeness: Ripeness }) {
  if (ripeness === "not_applicable") return null;
  return (
    <span className="inline-flex items-center rounded-full bg-accent/15 px-3 py-1 text-base font-bold text-accent-content/80">
      {RIPENESS_LABELS[ripeness]}
    </span>
  );
}
