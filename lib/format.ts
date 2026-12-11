/**
 * Reads a rupee amount the way people in Pakistan say it out loud:
 * 150000 -> "1.5 lakh", 25000000 -> "2.5 crore". Returns null for small
 * amounts where the digits are already easy to read.
 */
export function inLakhCrore(n: number): string | null {
  if (!Number.isFinite(n) || n < 1000) return null;
  const short = (x: number) => String(Math.round(x * 100) / 100);
  if (n >= 1e7) return `${short(n / 1e7)} crore`;
  if (n >= 1e5) return `${short(n / 1e5)} lakh`;
  return `${short(n / 1e3)} thousand`;
}
