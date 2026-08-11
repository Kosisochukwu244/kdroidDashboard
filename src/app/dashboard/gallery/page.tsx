import type { Metadata } from "next";
import { getDashboardData } from "@/lib/data";
import { GalleryCard } from "@/components/gallery/GalleryCard";
import { GalleryPager } from "@/components/gallery/GalleryPager";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = {
  title: "Gallery · Kdroid",
};

const PAGE_SIZE = 12;

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { records } = await getDashboardData();
  const { page: pageParam } = await searchParams;

  const total = records.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const requested = Number.parseInt(pageParam ?? "1", 10);
  const page = Number.isFinite(requested)
    ? Math.min(Math.max(requested, 1), totalPages)
    : 1;

  const start = (page - 1) * PAGE_SIZE;
  const pageRecords = records.slice(start, start + PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-base-content sm:text-4xl">
          Gallery
        </h1>
        <p className="text-lg text-base-content/70">
          {total === 0
            ? "Photos from Kdroid's scout runs will appear here."
            : `${total} ${total === 1 ? "photo" : "photos"} from Kdroid's scout runs, newest first.`}
        </p>
      </div>

      {total === 0 ? (
        <EmptyState
          title="No photos yet"
          message="Once Kdroid completes a scout run, every plant it photographs will show up in this gallery."
        />
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {pageRecords.map((record) => (
              <GalleryCard key={record.capture_id} record={record} />
            ))}
          </div>
          <GalleryPager page={page} totalPages={totalPages} />
        </>
      )}
    </div>
  );
}
