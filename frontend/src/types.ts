export interface Hass {
  callWS<T = unknown>(msg: Record<string, unknown>): Promise<T>;
  themes?: { darkMode?: boolean };
}
export interface Member { entity_id: string; name: string; picture: string | null; last_ts: number | null; fix_count: number }
export interface Group { id: string; name: string; source: "all" | "life360" | "custom"; entity_ids: string[] }
export interface Overview {
  members: Member[]; groups: Group[]; bounds: [number, number] | null; fix_count: number;
  time_zone: string; now: number; default_group: string; preferred_group: string | null;
  wheelz_available: boolean; wheelz_links: Record<string, string>;
}
/** [ts, lat, lon, speed km/h, accuracy m, battery %, driving 0|1, zone] */
export type Fix = [number, number, number, number | null, number | null, number | null, number, string | null];
export interface Stay { type: "stay"; start: number; end: number; lat: number; lon: number; label: string; fix_count: number; ongoing: boolean }
export interface WheelzTripStats {
  max_mph: number | null; avg_mph: number | null; distance_mi: number | null; duration_s: number | null;
  peak_combined_g: number | null; stop_count: number | null; idle_seconds: number | null;
  hard_braking_count: number | null; hard_accel_count: number | null; elevation_gain_m: number | null;
  vehicle: string | null; source: "own" | "friend" | null;
}
export interface Trip {
  type: "trip"; start: number; end: number; from: string | null; to: string | null; distance_m: number;
  max_kmh: number | null; avg_kmh: number; driving: boolean; sparse: boolean; ongoing: boolean;
  points: [number, number, number, number | null][];
  wheelz?: WheelzTripStats;
}
export interface WheelzFriend { username: string; display_name: string; is_driving: boolean }
export interface WheelzFriendsData { available: boolean; friends: WheelzFriend[] }
export interface WheelzLivePoint {
  lat: number; lon: number; username: string;
  speed_mph: number | null; heading: number | null;
  route: [number, number][];
}
export interface WheelzLiveData { live: Record<string, WheelzLivePoint> }
export type Segment = Stay | Trip;
export interface Meetup { members: string[]; start: number; end: number; lat: number; lon: number; label: string }
export interface FreqPlace { lat: number; lon: number; visits: number; total_s: number; members: string[]; label: string; named: boolean }
export interface DayData { start: number; end: number; meetups: Meetup[]; members: Record<string, { fixes: Fix[]; segments: Segment[] }> }
export interface DayStat { distance_m: number; trips: number; drive_s: number; home_s: number; away_s: number; max_kmh: number | null; places: Record<string, number> }
export interface MemberStats { daily: Record<string, DayStat>; places: { label: string; total_s: number; visits: number; last_end: number }[]; trip_count: number }
export interface StatsData { start: number; end: number; members: Record<string, MemberStats> }
