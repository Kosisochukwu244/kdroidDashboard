/**
 * Types mirroring the Supabase Postgres schema (see supabase/migrations).
 * Kept hand-written (rather than generated) so the app has a single, readable
 * source of truth for the shapes it renders.
 */

export type ScoutStatus = "healthy" | "diseased" | "unknown" | "not_applicable";
export type Ripeness = "ripe" | "unripe" | "not_applicable";
export type Confidence = "high" | "medium" | "low";
export type RobotStatus = "online" | "offline" | "scouting";

export interface Farm {
  farm_id: string;
  name: string;
  owner_name: string | null;
  created_at: string;
}

export interface Robot {
  robot_id: string;
  name: string;
  farm_id: string;
  last_seen_at: string | null;
  status: RobotStatus | null;
}

export interface ScoutRecord {
  id: string;
  capture_id: string;
  robot_id: string;
  farm_id: string;
  captured_at: string;
  row_number: number | null;
  plant_index: number | null;
  crop: string;
  status: ScoutStatus;
  disease_guess: string | null;
  ripeness: Ripeness;
  confidence: Confidence;
  notes: string | null;
  soil_moisture_pct: number | null;
  temperature_c: number | null;
  humidity_pct: number | null;
  image_url: string | null;
  synced_at: string;
}
