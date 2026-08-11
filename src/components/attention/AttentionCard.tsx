import Link from "next/link";
import type { ScoutRecord } from "@/lib/types";
import { locationLabel, timeAgo } from "@/lib/format";
import { ScoutImage } from "@/components/ui/ScoutImage";
import { ConfidenceBadge } from "@/components/ui/badges";

/**
 * One row in the attention list — thumbnail + crop + location + likely issue,
 * with the confidence badge tempering how loud the alarm reads. The whole card
 * is a large tap target routing to the shared detail view.
 */
export function AttentionCard({ record }: { record: ScoutRecord }) {
  return (
    <Link
      href={`/dashboard/plant/${record.capture_id}`}
      className="group flex items-stretch gap-4 rounded-2xl border border-base-300 bg-base-100 p-3 shadow-sm transition-colors hover:border-error/40 hover:bg-error/5 sm:p-4"
    >
      <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-base-200 sm:w-28">
        <ScoutImage
          src={record.image_url}
          alt={`${record.crop} at ${locationLabel(
            record.row_number,
            record.plant_index,
          )}`}
          status={record.status}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-xl font-extrabold capitalize text-base-content">
            {record.crop}
          </span>
          <span className="text-base font-semibold text-base-content/60">
            {locationLabel(record.row_number, record.plant_index)}
          </span>
        </div>

        {record.disease_guess && (
          <p className="text-lg font-semibold capitalize text-error">
            {record.disease_guess}
          </p>
        )}

        <div className="mt-1 flex flex-wrap items-center gap-2">
          <ConfidenceBadge confidence={record.confidence} size="sm" />
          <span className="text-sm font-medium text-base-content/55">
            {timeAgo(record.captured_at)}
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 24 24"
        className="my-auto h-6 w-6 shrink-0 text-base-content/30 transition-transform group-hover:translate-x-1 group-hover:text-error"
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
