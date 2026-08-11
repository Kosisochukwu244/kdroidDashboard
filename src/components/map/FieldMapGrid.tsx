import Link from "next/link";
import type { ScoutRecord } from "@/lib/types";
import { cellColor, locationLabel, STATUS_META } from "@/lib/format";

/** Legend entry — color always ships with a written label, never alone. */
const LEGEND: { label: string; color: string }[] = [
  { label: "Healthy", color: STATUS_META.healthy.color },
  { label: "Diseased", color: STATUS_META.diseased.color },
  { label: "Needs a look", color: STATUS_META.unknown.color },
  { label: "No reading", color: STATUS_META.not_applicable.color },
];

/**
 * The field, laid out the way it grows: one grid row per crop row, one column
 * per plant index. Cell color mirrors the donut's status palette (and tempers
 * to amber on low-confidence reads). Missing plants render as faint dashed gaps
 * so a skipped cell reads as "not scouted" rather than a data point. The grid
 * scrolls horizontally on narrow screens so cells stay a comfortable tap size.
 */
export function FieldMapGrid({ records }: { records: ScoutRecord[] }) {
  const placed = records.filter(
    (r) => r.row_number != null && r.plant_index != null,
  );

  if (placed.length === 0) return null;

  const rows = [...new Set(placed.map((r) => r.row_number as number))].sort(
    (a, b) => a - b,
  );
  const cols = placed.map((r) => r.plant_index as number);
  const minCol = Math.min(...cols);
  const maxCol = Math.max(...cols);
  const colCount = maxCol - minCol + 1;

  const byCell = new Map<string, ScoutRecord>();
  for (const r of placed) byCell.set(`${r.row_number}:${r.plant_index}`, r);

  return (
    <div className="space-y-5">
      <div className="overflow-x-auto pb-2">
        <div className="inline-flex flex-col gap-2">
          {rows.map((row) => (
            <div key={row} className="flex items-center gap-2">
              <span className="w-16 shrink-0 pr-1 text-right text-base font-bold text-base-content/60">
                Row {row}
              </span>
              <div
                className="grid gap-2"
                style={{
                  gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: colCount }, (_, i) => {
                  const col = minCol + i;
                  const record = byCell.get(`${row}:${col}`);

                  if (!record) {
                    return (
                      <div
                        key={col}
                        aria-hidden="true"
                        className="h-14 w-14 rounded-lg border-2 border-dashed border-base-300 bg-base-100"
                      />
                    );
                  }

                  const color = cellColor(record.status, record.confidence);
                  const meta = STATUS_META[record.status];
                  return (
                    <Link
                      key={col}
                      href={`/dashboard/plant/${record.capture_id}`}
                      aria-label={`${locationLabel(row, col)}: ${meta.label}`}
                      title={`${locationLabel(row, col)} — ${meta.label}`}
                      className="flex h-14 w-14 items-center justify-center rounded-lg text-lg font-black text-white/90 shadow-sm outline-none transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      style={{ backgroundColor: color }}
                    >
                      <span aria-hidden="true">{meta.icon}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
        {LEGEND.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-4 w-4 rounded-[5px]"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-base font-semibold text-base-content/75">
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
