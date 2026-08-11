import { clsx } from "@/lib/clsx";

export interface DonutSegment {
  key: string;
  label: string;
  value: number;
  color: string;
}

const RADIUS = 74; // mid-line of the ring (stroke is centered on this)
const STROKE = 30; // ring thickness → inner hole ≈ 44 in a 200 box
const GAP = 1.4; // gap between segments, in pathLength units (0–100)

/**
 * Part-to-whole donut for the status mix. Server-rendered SVG so it inherits
 * the theme with zero client JS. Every slice is direct-labeled in the legend
 * (label + count + %), so all values are readable without hover — the right
 * call for a touch-first farm dashboard. Colors are the reserved status palette
 * and never carry meaning without their label.
 */
export function DonutChart({
  segments,
  centerValue,
  centerLabel,
  className,
}: {
  segments: DonutSegment[];
  centerValue: number | string;
  centerLabel: string;
  className?: string;
}) {
  const visible = segments.filter((s) => s.value > 0);
  const total = visible.reduce((sum, s) => sum + s.value, 0);
  const single = visible.length === 1;

  let cursor = 0; // running position in pathLength units (0–100)

  return (
    <div className={clsx("flex flex-col items-center gap-6 sm:flex-row sm:gap-8", className)}>
      <div className="relative shrink-0">
        <svg
          viewBox="0 0 200 200"
          className="h-52 w-52"
          role="img"
          aria-label={`Status breakdown of ${total} plants`}
        >
          {/* track */}
          <circle
            cx="100"
            cy="100"
            r={RADIUS}
            fill="none"
            stroke="var(--color-base-200)"
            strokeWidth={STROKE}
          />
          {total > 0 &&
            visible.map((seg) => {
              const pct = (seg.value / total) * 100;
              const gap = single ? 0 : GAP;
              const dash = Math.max(pct - gap, 0.5);
              const rotation = (cursor / 100) * 360 - 90;
              cursor += pct;
              return (
                <circle
                  key={seg.key}
                  cx="100"
                  cy="100"
                  r={RADIUS}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={STROKE}
                  strokeLinecap="butt"
                  pathLength={100}
                  strokeDasharray={`${dash} ${100 - dash}`}
                  transform={`rotate(${rotation} 100 100)`}
                />
              );
            })}
        </svg>
        {/* center hero number */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-extrabold leading-none tabular-nums text-base-content">
            {centerValue}
          </span>
          <span className="mt-1 text-sm font-semibold uppercase tracking-wide text-base-content/55">
            {centerLabel}
          </span>
        </div>
      </div>

      {/* legend — direct labels with counts + percentages */}
      <ul className="w-full min-w-0 flex-1 space-y-2.5">
        {segments.map((seg) => {
          const pct = total > 0 ? Math.round((seg.value / total) * 100) : 0;
          return (
            <li key={seg.key} className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-4 w-4 shrink-0 rounded-[5px]"
                style={{ backgroundColor: seg.color }}
              />
              <span className="text-lg font-semibold text-base-content">
                {seg.label}
              </span>
              <span className="ml-auto flex items-baseline gap-2 tabular-nums">
                <span className="text-lg font-extrabold text-base-content">
                  {seg.value}
                </span>
                <span className="w-12 text-right text-base font-semibold text-base-content/55">
                  {pct}%
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
