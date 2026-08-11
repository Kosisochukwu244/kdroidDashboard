import Link from "next/link";
import type { ScoutRecord } from "@/lib/types";
import { locationLabel, timeAgo } from "@/lib/format";
import { ScoutImage } from "@/components/ui/ScoutImage";
import { StatusBadge } from "@/components/ui/badges";

/**
 * A single photo tile in the gallery grid. Square photo with a status badge
 * overlaid top-left, crop + location + capture time beneath. The whole tile
 * links to the shared detail view.
 */
export function GalleryCard({ record }: { record: ScoutRecord }) {
  return (
    <Link
      href={`/dashboard/plant/${record.capture_id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-base-200">
        <ScoutImage
          src={record.image_url}
          alt={`${record.crop} at ${locationLabel(
            record.row_number,
            record.plant_index,
          )}`}
          status={record.status}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-2.5 top-2.5">
          <StatusBadge status={record.status} size="sm" />
        </div>
      </div>
      <div className="flex flex-col gap-0.5 p-3">
        <span className="text-lg font-extrabold capitalize text-base-content">
          {record.crop}
        </span>
        <span className="text-base font-medium text-base-content/65">
          {locationLabel(record.row_number, record.plant_index)}
        </span>
        <span className="text-sm font-medium text-base-content/45">
          {timeAgo(record.captured_at)}
        </span>
      </div>
    </Link>
  );
}
