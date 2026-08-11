import { clsx } from "@/lib/clsx";

/**
 * Big glanceable stat card — the number reads like a scoreboard stat from a
 * short distance (text-5xl). Optional accent tints the number for emphasis.
 */
export function StatCard({
  label,
  value,
  sublabel,
  accent = "default",
}: {
  label: string;
  value: string | number;
  sublabel?: string;
  accent?: "default" | "danger" | "success";
}) {
  return (
    <div className="rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm sm:p-6">
      <p className="text-base font-semibold uppercase tracking-wide text-base-content/55">
        {label}
      </p>
      <p
        className={clsx(
          "mt-2 text-4xl font-extrabold leading-none tabular-nums sm:text-5xl",
          accent === "default" && "text-base-content",
          accent === "danger" && "text-error",
          accent === "success" && "text-success",
        )}
      >
        {value}
      </p>
      {sublabel && (
        <p className="mt-2 text-base font-medium text-base-content/60">
          {sublabel}
        </p>
      )}
    </div>
  );
}
