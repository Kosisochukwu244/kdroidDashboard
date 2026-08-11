import type {
  Confidence,
  Ripeness,
  RobotStatus,
  ScoutStatus,
} from "./types";

/* ---------------------------------------------------------------------------
 * Status / confidence / ripeness presentation metadata.
 *
 * The four status colors are the validated data-viz *status palette* — the same
 * hexes power the overview donut and the field-map cells, so every surface that
 * says "healthy" or "diseased" reads as one system. Status color never carries
 * meaning alone: it always ships beside a label (and, in the donut legend, a
 * count).
 * ------------------------------------------------------------------------- */

export const STATUS_COLORS = {
  healthy: "#0ca30c", // good
  diseased: "#d03b3b", // critical
  caution: "#fab219", // warning  (unknown / low-confidence)
  na: "#a89f8d", // muted neutral (not_applicable / no data)
} as const;

interface StatusMeta {
  label: string;
  /** Fill color for charts / map cells. */
  color: string;
  /** DaisyUI badge modifier for inline chips. */
  badgeClass: string;
  /** Short emoji-free glyph so status is never color-only. */
  icon: string;
}

export const STATUS_META: Record<ScoutStatus, StatusMeta> = {
  healthy: {
    label: "Healthy",
    color: STATUS_COLORS.healthy,
    badgeClass: "badge-success",
    icon: "✓",
  },
  diseased: {
    label: "Diseased",
    color: STATUS_COLORS.diseased,
    badgeClass: "badge-error",
    icon: "!",
  },
  unknown: {
    label: "Unknown",
    color: STATUS_COLORS.caution,
    badgeClass: "badge-warning",
    icon: "?",
  },
  not_applicable: {
    label: "Not applicable",
    color: STATUS_COLORS.na,
    badgeClass: "badge-ghost",
    icon: "–",
  },
};

/**
 * Field-map cell color. Confidence *tempers* the map the same way it tempers
 * the attention list: a low-confidence or unknown read shows amber rather than
 * a confident green/red, so the map never over-states certainty.
 *
 * Precedence: no data / N/A → gray, unknown or low confidence → amber,
 * diseased → red, healthy → green.
 */
export function cellColor(
  status: ScoutStatus | null | undefined,
  confidence: Confidence | null | undefined,
): string {
  if (!status || status === "not_applicable") return STATUS_COLORS.na;
  if (status === "unknown" || confidence === "low") return STATUS_COLORS.caution;
  if (status === "diseased") return STATUS_COLORS.diseased;
  if (status === "healthy") return STATUS_COLORS.healthy;
  return STATUS_COLORS.na;
}

interface ConfidenceMeta {
  label: string;
  /** Inline style for the confidence badge — weight scales with certainty. */
  style: { background: string; color: string; border?: string };
}

/**
 * Confidence badges deliberately vary in visual weight: a high-confidence
 * diseased call is a solid red alarm; a low-confidence one is muted so it does
 * not shout with the same authority. This is the "temper the alarm" rule.
 */
export const CONFIDENCE_META: Record<Confidence, ConfidenceMeta> = {
  high: {
    label: "High confidence",
    style: { background: "#d03b3b", color: "#ffffff" },
  },
  medium: {
    label: "Medium confidence",
    style: { background: "#ec835a", color: "#2a2621" },
  },
  low: {
    label: "Low confidence",
    style: {
      background: "transparent",
      color: "#8a6d1f",
      border: "1.5px solid #fab219",
    },
  },
};

export const RIPENESS_LABELS: Record<Ripeness, string> = {
  ripe: "Ripe",
  unripe: "Unripe",
  not_applicable: "Not applicable",
};

export const ROBOT_STATUS_LABELS: Record<RobotStatus, string> = {
  online: "online",
  offline: "offline",
  scouting: "scouting",
};

/* ---------------------------------------------------------------------------
 * Time formatting — warm, human, glanceable.
 * ------------------------------------------------------------------------- */

/** "just now" / "3 hours ago" / "2 days ago" — relative to now. */
export function timeAgo(iso: string | null | undefined, now = Date.now()): string {
  if (!iso) return "never";
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "unknown";

  const diffMs = now - then;
  const sec = Math.round(diffMs / 1000);
  if (sec < 45) return "just now";
  const min = Math.round(sec / 60);
  if (min < 60) return `${min} minute${min === 1 ? "" : "s"} ago`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${hr} hour${hr === 1 ? "" : "s"} ago`;
  const day = Math.round(hr / 24);
  if (day === 1) return "yesterday";
  if (day < 30) return `${day} days ago`;
  const month = Math.round(day / 30);
  if (month < 12) return `${month} month${month === 1 ? "" : "s"} ago`;
  const year = Math.round(month / 12);
  return `${year} year${year === 1 ? "" : "s"} ago`;
}

/** Full human timestamp, e.g. "Aug 9, 2026, 2:14 PM". */
export function formatDateTime(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** "Row 2 · Plant 5" — with graceful fallbacks for missing grid position. */
export function locationLabel(
  row: number | null | undefined,
  plant: number | null | undefined,
): string {
  const parts: string[] = [];
  if (row != null) parts.push(`Row ${row}`);
  if (plant != null) parts.push(`Plant ${plant}`);
  return parts.length ? parts.join(" · ") : "Location unknown";
}
