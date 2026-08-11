import type { ScoutRecord } from "@/lib/types";
import {
  formatDateTime,
  locationLabel,
  RIPENESS_LABELS,
  timeAgo,
} from "@/lib/format";
import { ScoutImage } from "@/components/ui/ScoutImage";
import {
  ConfidenceBadge,
  RipenessBadge,
  StatusBadge,
} from "@/components/ui/badges";

/** A labelled value row in the detail sheet. */
function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1 border-b border-base-200 py-3 last:border-0">
      <dt className="text-sm font-semibold uppercase tracking-wide text-base-content/50">
        {label}
      </dt>
      <dd className="text-lg font-semibold text-base-content">{children}</dd>
    </div>
  );
}

/** A single sensor stat tile — only rendered when the reading is present. */
function SensorTile({
  label,
  value,
  unit,
}: {
  label: string;
  value: number;
  unit: string;
}) {
  return (
    <div className="rounded-xl bg-base-200/70 p-4">
      <p className="text-sm font-semibold uppercase tracking-wide text-base-content/50">
        {label}
      </p>
      <p className="mt-1 text-2xl font-extrabold tabular-nums text-base-content">
        {value}
        <span className="ml-0.5 text-lg font-bold text-base-content/60">
          {unit}
        </span>
      </p>
    </div>
  );
}

/**
 * Shared plant detail view — full photo + every field. Reused by the detail
 * route (and reachable from attention / map / gallery). Sensor readings are
 * hidden entirely when null rather than rendered as blanks.
 */
export function PlantDetail({ record }: { record: ScoutRecord }) {
  const hasSensors =
    record.soil_moisture_pct != null ||
    record.temperature_c != null ||
    record.humidity_pct != null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      {/* Photo */}
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-base-300 bg-base-200">
        <ScoutImage
          src={record.image_url}
          alt={`${record.crop} at ${locationLabel(
            record.row_number,
            record.plant_index,
          )}`}
          status={record.status}
          eager
        />
        <div className="absolute left-4 top-4">
          <StatusBadge status={record.status} size="lg" />
        </div>
      </div>

      {/* Fields */}
      <div className="flex flex-col">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <StatusBadge status={record.status} />
          <ConfidenceBadge confidence={record.confidence} />
          <RipenessBadge ripeness={record.ripeness} />
        </div>

        <dl className="rounded-2xl border border-base-300 bg-base-100 px-5 py-1">
          <Field label="Crop">
            <span className="capitalize">{record.crop}</span>
          </Field>
          <Field label="Location">
            {locationLabel(record.row_number, record.plant_index)}
          </Field>
          {record.disease_guess && (
            <Field label="Likely issue">
              <span className="capitalize">{record.disease_guess}</span>
            </Field>
          )}
          <Field label="Ripeness">
            {RIPENESS_LABELS[record.ripeness]}
          </Field>
          <Field label="Captured">
            {timeAgo(record.captured_at)}
            <span className="ml-2 text-base font-normal text-base-content/50">
              {formatDateTime(record.captured_at)}
            </span>
          </Field>
          {record.notes && <Field label="Notes">{record.notes}</Field>}
        </dl>

        {hasSensors && (
          <div className="mt-6">
            <h3 className="mb-3 text-lg font-extrabold text-base-content">
              Sensor readings
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {record.soil_moisture_pct != null && (
                <SensorTile
                  label="Soil moisture"
                  value={record.soil_moisture_pct}
                  unit="%"
                />
              )}
              {record.temperature_c != null && (
                <SensorTile
                  label="Temperature"
                  value={record.temperature_c}
                  unit="°C"
                />
              )}
              {record.humidity_pct != null && (
                <SensorTile
                  label="Humidity"
                  value={record.humidity_pct}
                  unit="%"
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
