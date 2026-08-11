import type { Robot } from "@/lib/types";
import { timeAgo } from "@/lib/format";
import { clsx } from "@/lib/clsx";

const DOT: Record<string, string> = {
  online: "bg-success",
  scouting: "bg-warning",
  offline: "bg-base-content/30",
};

/**
 * "Kdroid #1 — online, last synced 2h ago" strip. Reads the robot's status +
 * last_seen_at. Calm styling; the pulse only animates when actively online.
 */
export function RobotStatusBar({ robot }: { robot: Robot | null }) {
  const status = robot?.status ?? "offline";
  const name = robot?.name ?? "No robot connected";

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border border-base-300 bg-base-100 px-5 py-4">
      <span className="relative flex h-3.5 w-3.5">
        {status === "online" && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
        )}
        <span
          className={clsx(
            "relative inline-flex h-3.5 w-3.5 rounded-full",
            DOT[status] ?? DOT.offline,
          )}
        />
      </span>
      <span className="text-lg font-bold text-base-content">{name}</span>
      <span className="text-lg text-base-content/50">—</span>
      <span className="text-lg font-semibold capitalize text-base-content/80">
        {status}
      </span>
      {robot?.last_seen_at && (
        <span className="text-lg text-base-content/60">
          , last synced {timeAgo(robot.last_seen_at)}
        </span>
      )}
    </div>
  );
}
