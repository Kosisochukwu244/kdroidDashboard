import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";

export default function PlantNotFound() {
  return (
    <div className="space-y-5">
      <EmptyState
        title="Plant not found"
        message="We couldn't find that scout record. It may have been re-synced with a different id."
      />
      <div className="flex justify-center">
        <Link
          href="/dashboard/gallery"
          className="btn btn-primary btn-lg text-lg"
        >
          Back to gallery
        </Link>
      </div>
    </div>
  );
}
