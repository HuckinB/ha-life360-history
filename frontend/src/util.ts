import type { Fix } from "./types";

export const COLORS = ["#ef4444", "#3b82f6", "#22c55e", "#f59e0b", "#a855f7", "#14b8a6", "#ec4899", "#84cc16",
  "#06b6d4", "#f97316", "#8b5cf6", "#eab308", "#10b981", "#f43f5e", "#0ea5e9", "#d946ef", "#65a30d", "#fb7185", "#2dd4bf"];

export const colorFor = (i: number) => COLORS[i % COLORS.length];

export function isoDate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function addDays(iso: string, n: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return isoDate(new Date(y, m - 1, d + n));
}
export const fmtTime = (ts: number, tz: string) =>
  new Date(ts * 1000).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
export const fmtDateTime = (ts: number, tz: string) =>
  new Date(ts * 1000).toLocaleString("en-GB", { dateStyle: "short", timeStyle: "short", timeZone: tz });
export function fmtDur(s: number): string {
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  return h >= 24 ? `${Math.floor(h / 24)}d ${h % 24}h` : `${h}h ${String(m % 60).padStart(2, "0")}m`;
}
export const fmtKm = (m: number) => (m < 1000 ? `${Math.round(m)} m` : `${(m / 1000).toFixed(1)} km`);
export const fmtMiles = (m: number) => `${(m / 1609.344).toFixed(1)} mi`;

/** Position of a member at time t: interpolated between fixes, null before the first or if the gap is over 3 h. */
export function positionAt(fixes: Fix[], t: number): { lat: number; lon: number; fix: Fix } | null {
  if (!fixes.length || t < fixes[0][0]) return null;
  let lo = 0, hi = fixes.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (fixes[mid][0] <= t) lo = mid; else hi = mid - 1;
  }
  const a = fixes[lo], b = fixes[lo + 1];
  if (!b || b[0] - a[0] > 3 * 3600 || (a[6] === 0 && (a[3] ?? 0) < 7)) return { lat: a[1], lon: a[2], fix: a };
  const f = (t - a[0]) / (b[0] - a[0]);
  return { lat: a[1] + (b[1] - a[1]) * f, lon: a[2] + (b[2] - a[2]) * f, fix: a };
}
