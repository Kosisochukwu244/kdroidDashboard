import type { Metadata } from "next";
import { getDashboardData } from "@/lib/data";
import { FieldMapGrid } from "@/components/map/FieldMapGrid";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = {
  title: "Field Map · Kdroid",
};

export default async function MapPage() {
  const { latestPerPlant } = await getDashboardData();
  const placed = latestPerPlant.filter(
    (r) => r.row_number != null && r.plant_index != null,
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-base-content sm:text-4xl">
          Field map
        </h1>
        <p className="text-lg text-base-content/70">
          Every plant in its place. Tap any cell to see that plant&apos;s photo
          and readings.
        </p>
      </div>

      {placed.length === 0 ? (
        <EmptyState
          title="No mapped plants yet"
          message="Once Kdroid scouts plants with a row and position, they'll appear here as a map of your field."
        />
      ) : (
        <section className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
          <FieldMapGrid records={latestPerPlant} />
        </section>
      )}
    </div>
  );
}
