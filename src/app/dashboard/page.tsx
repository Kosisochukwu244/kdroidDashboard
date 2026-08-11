import type { Metadata } from "next";
import {
  getDashboardData,
  statusBreakdown,
  attentionRecords,
} from "@/lib/data";
import { STATUS_COLORS, timeAgo } from "@/lib/format";
import { RobotStatusBar } from "@/components/overview/RobotStatusBar";
import { AttentionBanner } from "@/components/overview/AttentionBanner";
import { StatCard } from "@/components/overview/StatCard";
import { DonutChart, type DonutSegment } from "@/components/overview/DonutChart";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = {
  title: "Overview · Kdroid",
};

export default async function OverviewPage() {
  const { robot, latestPerPlant } = await getDashboardData();

  const breakdown = statusBreakdown(latestPerPlant);
  const attention = attentionRecords(latestPerPlant);
  const lastRun = latestPerPlant[0]?.captured_at ?? null;

  const segments: DonutSegment[] = [
    {
      key: "healthy",
      label: "Healthy",
      value: breakdown.healthy,
      color: STATUS_COLORS.healthy,
    },
    {
      key: "diseased",
      label: "Diseased",
      value: breakdown.diseased,
      color: STATUS_COLORS.diseased,
    },
    {
      key: "caution",
      label: "Needs a look",
      value: breakdown.caution,
      color: STATUS_COLORS.caution,
    },
    {
      key: "not_applicable",
      label: "No reading",
      value: breakdown.not_applicable,
      color: STATUS_COLORS.na,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-base-content sm:text-4xl">
          Farm overview
        </h1>
        <RobotStatusBar robot={robot} />
      </div>

      {breakdown.total === 0 ? (
        <EmptyState
          title="No scouting data yet"
          message="Once Kdroid completes its first scout run, your farm's plant health will show up here."
        />
      ) : (
        <>
          <AttentionBanner count={attention.length} />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              label="Plants scouted"
              value={breakdown.total}
              sublabel="in the latest run"
            />
            <StatCard
              label="Needs attention"
              value={attention.length}
              sublabel={
                attention.length === 0
                  ? "all clear right now"
                  : "diseased plants flagged"
              }
              accent={attention.length > 0 ? "danger" : "success"}
            />
            <StatCard
              label="Last scout run"
              value={lastRun ? timeAgo(lastRun) : "—"}
              sublabel="most recent capture"
            />
          </div>

          <section className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
            <h2 className="mb-5 text-2xl font-extrabold text-base-content">
              Plant health mix
            </h2>
            <DonutChart
              segments={segments}
              centerValue={breakdown.total}
              centerLabel="plants"
            />
          </section>
        </>
      )}
    </div>
  );
}
