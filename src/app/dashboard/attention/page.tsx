import type { Metadata } from "next";
import { getDashboardData, attentionRecords } from "@/lib/data";
import { AttentionCard } from "@/components/attention/AttentionCard";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = {
  title: "Needs Attention · Kdroid",
};

export default async function AttentionPage() {
  const { latestPerPlant } = await getDashboardData();
  const records = attentionRecords(latestPerPlant);
  const count = records.length;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-base-content sm:text-4xl">
          Needs attention
        </h1>
        <p className="text-lg text-base-content/70">
          {count === 0
            ? "Every scouted plant looks healthy right now."
            : `${count} ${
                count === 1 ? "plant" : "plants"
              } flagged as diseased in the latest scout, newest first.`}
        </p>
      </div>

      {count === 0 ? (
        <EmptyState
          title="Nothing needs attention"
          message="Kdroid hasn't flagged any diseased plants. Check back after the next scout run."
        />
      ) : (
        <div className="space-y-3">
          {records.map((record) => (
            <AttentionCard key={record.capture_id} record={record} />
          ))}
        </div>
      )}
    </div>
  );
}
