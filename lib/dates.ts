const MONTHS = ["january","february","march","april","may","june","july","august","september","october","november","december"];

/** "18 September 2026" -> "2026-09-18". Falls back to the given ISO date when the text can't be read. */
export function isoDate(human: string, fallback = "2026-09-10"): string {
  const m = human.trim().match(/^(\d{1,2})\s+([a-z]+)\s+(\d{4})$/i);
  const month = m ? MONTHS.indexOf(m[2].toLowerCase()) : -1;
  if (!m || month < 0) return fallback;
  return `${m[3]}-${String(month + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}
