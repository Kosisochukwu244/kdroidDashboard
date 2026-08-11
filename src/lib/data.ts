import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Farm, Robot, ScoutRecord, ScoutStatus } from "@/lib/types";

/**
 * Server-side data access for the dashboard. Every function degrades to empty
 * data when Supabase is unconfigured or a query fails, so the UI renders an
 * honest empty state instead of throwing.
 */

export interface DashboardData {
  farm: Farm | null;
  robot: Robot | null;
  /** All scout records, newest first. */
  records: ScoutRecord[];
  /** One record per plant cell (latest capture wins) — newest first. */
  latestPerPlant: ScoutRecord[];
}

/**
 * Collapse re-scouted plants to their most recent capture so counts, the donut
 * and the field map describe the *current* state of the field rather than
 * double-counting a plant that was visited twice. Records with no grid position
 * are each treated as their own cell (keyed by capture_id) so nothing is lost.
 */
export function latestRecordPerPlant(records: ScoutRecord[]): ScoutRecord[] {
  const byCell = new Map<string, ScoutRecord>();
  for (const r of records) {
    const key =
      r.row_number != null && r.plant_index != null
        ? `${r.row_number}:${r.plant_index}`
        : `capture:${r.capture_id}`;
    const existing = byCell.get(key);
    if (
      !existing ||
      new Date(r.captured_at).getTime() > new Date(existing.captured_at).getTime()
    ) {
      byCell.set(key, r);
    }
  }
  return [...byCell.values()].sort(
    (a, b) =>
      new Date(b.captured_at).getTime() - new Date(a.captured_at).getTime(),
  );
}

export async function getDashboardData(): Promise<DashboardData> {
  const empty: DashboardData = {
    farm: null,
    robot: null,
    records: [],
    latestPerPlant: [],
  };

  if (!isSupabaseConfigured) return empty;

  const supabase = await createClient();

  const [farmRes, robotRes, recordsRes] = await Promise.all([
    supabase.from("farms").select("*").limit(1).maybeSingle(),
    supabase
      .from("robots")
      .select("*")
      .order("last_seen_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase
      .from("scout_records")
      .select("*")
      .order("captured_at", { ascending: false }),
  ]);

  const records = (recordsRes.data as ScoutRecord[] | null) ?? [];

  return {
    farm: (farmRes.data as Farm | null) ?? null,
    robot: (robotRes.data as Robot | null) ?? null,
    records,
    latestPerPlant: latestRecordPerPlant(records),
  };
}

/** Fetch a single scout record by its capture_id (for the detail route). */
export async function getScoutRecord(
  captureId: string,
): Promise<ScoutRecord | null> {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data } = await supabase
    .from("scout_records")
    .select("*")
    .eq("capture_id", captureId)
    .maybeSingle();
  return (data as ScoutRecord | null) ?? null;
}

export interface StatusBreakdown {
  healthy: number;
  diseased: number;
  caution: number; // unknown + low-confidence, grouped for the donut
  not_applicable: number;
  total: number;
}

/**
 * Group records into the four donut buckets. "caution" folds together `unknown`
 * status and low-confidence reads — the same tempering the field map applies —
 * so the donut, cards and map never tell three different stories.
 */
export function statusBreakdown(records: ScoutRecord[]): StatusBreakdown {
  const b: StatusBreakdown = {
    healthy: 0,
    diseased: 0,
    caution: 0,
    not_applicable: 0,
    total: records.length,
  };
  for (const r of records) {
    if (r.status === "not_applicable") b.not_applicable += 1;
    else if (r.status === "unknown" || r.confidence === "low") b.caution += 1;
    else if (r.status === "diseased") b.diseased += 1;
    else if (r.status === "healthy") b.healthy += 1;
    else b.not_applicable += 1;
  }
  return b;
}

/** Records that need a farmer's attention, newest first. */
export function attentionRecords(records: ScoutRecord[]): ScoutRecord[] {
  return records
    .filter((r) => r.status === "diseased")
    .sort(
      (a, b) =>
        new Date(b.captured_at).getTime() - new Date(a.captured_at).getTime(),
    );
}

export function statusCount(
  records: ScoutRecord[],
  status: ScoutStatus,
): number {
  return records.filter((r) => r.status === status).length;
}
