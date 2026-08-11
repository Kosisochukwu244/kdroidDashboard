/**
 * Seed script — inserts demo data for Kdroid.
 *
 *   npm run seed
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in
 * `.env.local`. Uses the service-role key, which bypasses RLS, so it can write
 * scout data the frontend is not allowed to write.
 *
 * Safe to re-run: farm + robot are upserted, and scout_records for the demo
 * farm are cleared and re-inserted, so you always end up with exactly this set.
 *
 * The data models one pepper field laid out as a 3-row grid, with a small
 * spatial disease cluster in row 2 (diseases really do cluster) so the field
 * map has something to show. Captures are spread across several days.
 *
 * NOTE: image_url values use Lorem Picsum placeholder photos, seeded by
 * capture_id so each record has a stable image. Replace these with real
 * Supabase Storage URLs once the robot starts syncing actual photos.
 */
import { config } from "dotenv";
config({ path: ".env.local" });

import { createClient } from "@supabase/supabase-js";
import type {
  Confidence,
  Ripeness,
  ScoutStatus,
} from "../src/lib/types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey) {
  console.error(
    "\n✗ Missing env vars. Ensure NEXT_PUBLIC_SUPABASE_URL and " +
      "SUPABASE_SERVICE_ROLE_KEY are set in .env.local.\n",
  );
  process.exit(1);
}

const supabase = createClient(url, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const FARM_ID = "green-valley";
const ROBOT_ID = "kdroid-1";
const CROP = "pepper";

const HOUR = 60 * 60 * 1000;
const now = Date.now();

/** ISO timestamp `hoursAgo` before now, minus a per-plant traversal offset. */
function capturedAt(hoursAgo: number, plantIndex: number): string {
  return new Date(now - hoursAgo * HOUR - plantIndex * 3 * 60 * 1000).toISOString();
}

interface CellSpec {
  row: number;
  plant: number;
  hoursAgo: number;
  status: ScoutStatus;
  ripeness: Ripeness;
  confidence: Confidence;
  disease?: string;
  notes?: string;
  /** Set false to omit sensor readings (exercises the hide-if-null UI path). */
  sensors?: boolean;
}

// Row 1 — healthy row, scouted ~yesterday. One ambiguous read at plant 8.
// Row 2 — problem row, scouted most recently (~2h): an early-blight cluster
//         plus a bacterial-spot and an aphid hit. Plant 8 has no data (gap).
// Row 3 — scouted ~3 days ago: mostly healthy, one *low-confidence* diseased
//         call (tempered visually) and one ambiguous read. Plant 9 is a gap.
const CELLS: CellSpec[] = [
  // Row 1
  { row: 1, plant: 1, hoursAgo: 26, status: "healthy", ripeness: "ripe", confidence: "high" },
  { row: 1, plant: 2, hoursAgo: 26, status: "healthy", ripeness: "unripe", confidence: "high" },
  { row: 1, plant: 3, hoursAgo: 26, status: "healthy", ripeness: "ripe", confidence: "high" },
  { row: 1, plant: 4, hoursAgo: 26, status: "healthy", ripeness: "unripe", confidence: "high" },
  { row: 1, plant: 5, hoursAgo: 26, status: "healthy", ripeness: "ripe", confidence: "medium", notes: "Slight leaf curl, likely just heat stress." },
  { row: 1, plant: 6, hoursAgo: 26, status: "healthy", ripeness: "unripe", confidence: "high" },
  { row: 1, plant: 7, hoursAgo: 26, status: "healthy", ripeness: "ripe", confidence: "high" },
  { row: 1, plant: 8, hoursAgo: 26, status: "unknown", ripeness: "not_applicable", confidence: "low", notes: "Image partially obscured by a leaf — could not classify.", sensors: false },
  { row: 1, plant: 9, hoursAgo: 26, status: "healthy", ripeness: "ripe", confidence: "high" },

  // Row 2 — disease cluster
  { row: 2, plant: 1, hoursAgo: 2, status: "healthy", ripeness: "unripe", confidence: "high" },
  { row: 2, plant: 2, hoursAgo: 2, status: "diseased", ripeness: "unripe", confidence: "high", disease: "early blight", notes: "Concentric dark lesions on lower leaves. Spreading along the row." },
  { row: 2, plant: 3, hoursAgo: 2, status: "diseased", ripeness: "unripe", confidence: "medium", disease: "early blight", notes: "Early lesions forming, consistent with neighbour." },
  { row: 2, plant: 4, hoursAgo: 2, status: "diseased", ripeness: "ripe", confidence: "high", disease: "bacterial spot", notes: "Water-soaked spots with yellow halos on fruit and leaves." },
  { row: 2, plant: 5, hoursAgo: 2, status: "healthy", ripeness: "ripe", confidence: "medium" },
  { row: 2, plant: 6, hoursAgo: 2, status: "diseased", ripeness: "unripe", confidence: "medium", disease: "aphid infestation", notes: "Clusters of aphids on new growth; some leaf curl." },
  { row: 2, plant: 7, hoursAgo: 2, status: "healthy", ripeness: "unripe", confidence: "high" },
  // plant 8 — intentional gap (no scout record)
  { row: 2, plant: 9, hoursAgo: 2, status: "healthy", ripeness: "ripe", confidence: "high" },

  // Row 3
  { row: 3, plant: 1, hoursAgo: 74, status: "healthy", ripeness: "ripe", confidence: "high" },
  { row: 3, plant: 2, hoursAgo: 74, status: "healthy", ripeness: "unripe", confidence: "high" },
  { row: 3, plant: 3, hoursAgo: 74, status: "diseased", ripeness: "unripe", confidence: "low", disease: "powdery mildew", notes: "Possible faint white residue — low certainty, worth a manual look.", sensors: false },
  { row: 3, plant: 4, hoursAgo: 74, status: "healthy", ripeness: "ripe", confidence: "high" },
  { row: 3, plant: 5, hoursAgo: 74, status: "healthy", ripeness: "unripe", confidence: "medium" },
  { row: 3, plant: 6, hoursAgo: 74, status: "healthy", ripeness: "ripe", confidence: "high" },
  { row: 3, plant: 7, hoursAgo: 74, status: "unknown", ripeness: "not_applicable", confidence: "low", notes: "Motion blur — recapture recommended.", sensors: false },
  { row: 3, plant: 8, hoursAgo: 74, status: "healthy", ripeness: "unripe", confidence: "high" },
  // plant 9 — intentional gap
];

/** Deterministic, realistic-looking sensor values derived from grid position. */
function sensorsFor(cell: CellSpec) {
  if (cell.sensors === false) {
    return { soil_moisture_pct: null, temperature_c: null, humidity_pct: null };
  }
  const seed = cell.row * 7 + cell.plant;
  return {
    soil_moisture_pct: Math.round((38 + (seed % 9) * 2.4) * 10) / 10, // ~38–58%
    temperature_c: Math.round((21 + (seed % 6) * 1.3) * 10) / 10, // ~21–28°C
    humidity_pct: Math.round((52 + (seed % 7) * 2.1) * 10) / 10, // ~52–65%
  };
}

function buildRecords() {
  return CELLS.map((cell) => {
    const captureId = `gv-r${cell.row}-p${cell.plant}`;
    return {
      capture_id: captureId,
      robot_id: ROBOT_ID,
      farm_id: FARM_ID,
      captured_at: capturedAt(cell.hoursAgo, cell.plant),
      row_number: cell.row,
      plant_index: cell.plant,
      crop: CROP,
      status: cell.status,
      disease_guess: cell.disease ?? null,
      ripeness: cell.ripeness,
      confidence: cell.confidence,
      notes: cell.notes ?? null,
      ...sensorsFor(cell),
      // Placeholder photo — replace with a real Supabase Storage URL per capture.
      image_url: `https://picsum.photos/seed/${captureId}/800/600`,
    };
  });
}

async function main() {
  console.log("→ Seeding Kdroid demo data…");

  // 1. Farm
  const { error: farmErr } = await supabase.from("farms").upsert(
    {
      farm_id: FARM_ID,
      name: "Green Valley Farm",
      owner_name: "Green Valley Growers",
    },
    { onConflict: "farm_id" },
  );
  if (farmErr) throw farmErr;
  console.log("  ✓ farm: Green Valley Farm");

  // 2. Robot — online, last seen ~2h ago (matches the most recent scout run).
  const { error: robotErr } = await supabase.from("robots").upsert(
    {
      robot_id: ROBOT_ID,
      name: "Kdroid #1",
      farm_id: FARM_ID,
      status: "online",
      last_seen_at: new Date(now - 2 * HOUR).toISOString(),
    },
    { onConflict: "robot_id" },
  );
  if (robotErr) throw robotErr;
  console.log("  ✓ robot: Kdroid #1 (online)");

  // 3. Scout records — clear the demo farm's records, then insert fresh so a
  //    re-run always yields exactly this set.
  const { error: delErr } = await supabase
    .from("scout_records")
    .delete()
    .eq("farm_id", FARM_ID);
  if (delErr) throw delErr;

  const records = buildRecords();
  const { error: insErr } = await supabase.from("scout_records").insert(records);
  if (insErr) throw insErr;

  const diseased = records.filter((r) => r.status === "diseased").length;
  const healthy = records.filter((r) => r.status === "healthy").length;
  const unknown = records.filter((r) => r.status === "unknown").length;
  console.log(
    `  ✓ scout_records: ${records.length} total ` +
      `(${healthy} healthy, ${diseased} diseased, ${unknown} unknown)`,
  );
  console.log("\n✓ Done. Open /dashboard to see the data.\n");
}

main().catch((err) => {
  console.error("\n✗ Seed failed:", err.message ?? err);
  process.exit(1);
});
